import { NextResponse } from "next/server";
import { buildSystemPrompt, generateFallbackResponse } from "@/lib/chatbot/chatbotKnowledge";
import { resolveNavigationIntent, findRelevantRoutes } from "@/lib/chatbot/navigationHelper";
import { getRouteByPath } from "@/lib/chatbot/routeRegistry";

const MAX_MESSAGE_LENGTH = 1000;
const REQUEST_TIMEOUT_MS = 12000;

async function callGemini(apiKey, systemPrompt, history, message) {
  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  const contents = [
    ...history.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: String(m.content || "").slice(0, MAX_MESSAGE_LENGTH) }],
    })),
    { role: "user", parts: [{ text: message }] },
  ];

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 512,
        },
      }),
    });

    if (!res.ok) {
      throw new Error(`Gemini API status ${res.status}`);
    }

    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!text) throw new Error("Empty Gemini response");
    return text;
  } finally {
    clearTimeout(timer);
  }
}

async function callOpenAICompatible({ endpoint, apiKey, model, systemPrompt, history, message }) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      signal: controller.signal,
      body: JSON.stringify({
        model,
        temperature: 0.3,
        max_tokens: 512,
        messages: [
          { role: "system", content: systemPrompt },
          ...history.map((m) => ({
            role: m.role === "assistant" ? "assistant" : "user",
            content: String(m.content || "").slice(0, MAX_MESSAGE_LENGTH),
          })),
          { role: "user", content: message },
        ],
      }),
    });

    if (!res.ok) {
      throw new Error(`AI API status ${res.status}`);
    }

    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content?.trim();
    if (!text) throw new Error("Empty AI response");
    return text;
  } finally {
    clearTimeout(timer);
  }
}

function mergeVerifiedSuggestions(replyText, navIntent) {
  const fromQuery = navIntent.suggestedRoutes || [];
  const fromReply = findRelevantRoutes(replyText, 3);
  const combined = [...fromQuery, ...fromReply];

  const unique = [];
  const seen = new Set();
  for (const item of combined) {
    const verified = getRouteByPath(item.path);
    if (!verified || seen.has(verified.path)) continue;
    seen.add(verified.path);
    unique.push({
      title: verified.title,
      path: verified.path,
      category: verified.category,
    });
    if (unique.length >= 4) break;
  }
  return unique;
}

export async function POST(request) {
  try {
    const body = await request.json();
    const rawMessage = typeof body?.message === "string" ? body.message.trim() : "";
    const currentPath = typeof body?.currentPath === "string" ? body.currentPath : "/";
    const rawHistory = Array.isArray(body?.history) ? body.history : [];

    if (!rawMessage) {
      return NextResponse.json({ error: "Message is required." }, { status: 400 });
    }

    const message = rawMessage.slice(0, MAX_MESSAGE_LENGTH);
    const history = rawHistory
      .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .slice(-8);

    const navIntent = resolveNavigationIntent(message);

    // Non-existent route honesty check or instant route navigation
    if (navIntent.missingPageNotice || (navIntent.shouldNavigate && navIntent.targetRoute)) {
      const resolved = generateFallbackResponse(message);
      return NextResponse.json({
        reply: resolved.reply,
        navigationAction: resolved.navigationAction,
        suggestedRoutes: resolved.suggestedRoutes,
        mode: navIntent.missingPageNotice ? "not-found-guard" : "navigation",
      });
    }

    const geminiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_AI_API_KEY;
    const openaiKey = process.env.OPENAI_API_KEY;
    const groqKey = process.env.GROQ_API_KEY;

    if (geminiKey || openaiKey || groqKey) {
      const systemPrompt = buildSystemPrompt(currentPath);

      try {
        let aiReply = "";
        if (geminiKey) {
          aiReply = await callGemini(geminiKey, systemPrompt, history, message);
        } else if (openaiKey) {
          aiReply = await callOpenAICompatible({
            endpoint: "https://api.openai.com/v1/chat/completions",
            apiKey: openaiKey,
            model: process.env.OPENAI_MODEL || "gpt-4o-mini",
            systemPrompt,
            history,
            message,
          });
        } else if (groqKey) {
          aiReply = await callOpenAICompatible({
            endpoint: "https://api.groq.com/openai/v1/chat/completions",
            apiKey: groqKey,
            model: process.env.GROQ_MODEL || "llama-3.1-8b-instant",
            systemPrompt,
            history,
            message,
          });
        }

        if (aiReply) {
          const suggestedRoutes = mergeVerifiedSuggestions(aiReply, navIntent);
          return NextResponse.json({
            reply: aiReply,
            navigationAction: null,
            suggestedRoutes,
            mode: "ai",
          });
        }
      } catch (aiError) {
        console.warn("[Chatbot API] AI provider fallback triggered:", aiError?.message || aiError);
      }
    }

    const fallback = generateFallbackResponse(message);
    return NextResponse.json({
      ...fallback,
      mode: "knowledge-fallback",
    });
  } catch (err) {
    console.error("[Chatbot API] Error handling request:", err);
    return NextResponse.json(
      {
        reply:
          "I'm having trouble processing that right now, but you can explore our pages below or call our Admission Helpline at **+91-9575300122**.",
        navigationAction: null,
        suggestedRoutes: [
          { title: "Admission Process & Required Documents", path: "/admissions", category: "Admissions" },
          { title: "All Courses & Programmes", path: "/academics/courses", category: "Academics" },
          { title: "Contact Us & Campus Location", path: "/contact", category: "Contact" },
        ],
        mode: "error-fallback",
      },
      { status: 200 }
    );
  }
}
