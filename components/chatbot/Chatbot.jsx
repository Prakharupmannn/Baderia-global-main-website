"use client";

import { useState, useEffect, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { chatbotConfig } from "@/lib/chatbot/chatbotConfig";
import { getRouteByPath } from "@/lib/chatbot/routeRegistry";
import { resolveNavigationIntent } from "@/lib/chatbot/navigationHelper";
import { generateFallbackResponse } from "@/lib/chatbot/chatbotKnowledge";
import ChatLauncher from "./ChatLauncher";
import ChatWindow from "./ChatWindow";

function createWelcomeMessages() {
  return [
    {
      ...chatbotConfig.welcomeMessage,
      id: `welcome-${Date.now()}`,
      createdAt: Date.now(),
    },
  ];
}

export default function Chatbot() {
  const router = useRouter();
  const pathname = usePathname() || "/";

  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [activeTab, setActiveTab] = useState("chat");
  const [messages, setMessages] = useState(createWelcomeMessages);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Restore conversation state across route navigation & soft refreshes
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const saved = sessionStorage.getItem(chatbotConfig.storageKey);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed.messages) && parsed.messages.length > 0) {
            setMessages(parsed.messages);
          }
          if (typeof parsed.isOpen === "boolean") {
            setIsOpen(parsed.isOpen);
          }
          if (typeof parsed.isMinimized === "boolean") {
            setIsMinimized(parsed.isMinimized);
          }
          if (parsed.activeTab === "chat" || parsed.activeTab === "directory") {
            setActiveTab(parsed.activeTab);
          }
        }
      } catch {
        // Ignore storage parsing errors
      } finally {
        setHydrated(true);
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Persist conversation state
  useEffect(() => {
    if (!hydrated) return;
    try {
      sessionStorage.setItem(
        chatbotConfig.storageKey,
        JSON.stringify({
          messages: messages.slice(-chatbotConfig.maxPersistedMessages),
          isOpen,
          isMinimized,
          activeTab,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [messages, isOpen, isMinimized, activeTab, hydrated]);

  // Escape minimizes open chat window
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen && !isMinimized) {
        setIsMinimized(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isMinimized]);

  const isExcludedRoute = chatbotConfig.excludedPrefixes.some((prefix) =>
    pathname.startsWith(prefix)
  );

  const navigateToRoute = useCallback(
    (route, { addFeedbackMessage = false } = {}) => {
      if (!route?.path) return;
      const targetPath = route.path;

      if (pathname !== targetPath) {
        router.push(targetPath);
      }

      if (typeof window !== "undefined" && window.innerWidth < 640) {
        setIsMinimized(true);
      }

      if (addFeedbackMessage) {
        const verified = getRouteByPath(targetPath);
        const title = verified?.title || route.title || targetPath;
        setActiveTab("chat");
        setMessages((prev) => [
          ...prev,
          {
            id: `nav-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            role: "assistant",
            content:
              pathname === targetPath
                ? `You are already viewing **${title}** (${targetPath}).`
                : `Navigated to **${title}** (${targetPath}).${verified?.description ? `\n\n${verified.description}` : ""}`,
            navigatedTo: { title, path: targetPath },
            suggestedRoutes: [],
            createdAt: Date.now(),
          },
        ]);
      }
    },
    [pathname, router]
  );

  const submitQuery = useCallback(
    async (rawText) => {
      const text = (rawText || "").trim();
      if (!text || isLoading) return;

      const userMessage = {
        id: `user-${Date.now()}`,
        role: "user",
        content: text,
        createdAt: Date.now(),
      };

      const historySnapshot = messages
        .slice(-chatbotConfig.maxApiHistory)
        .map((m) => ({ role: m.role, content: m.content }));

      setActiveTab("chat");
      setMessages((prev) => [...prev, userMessage]);
      setInputValue("");
      setIsLoading(true);

      try {
        const localNav = resolveNavigationIntent(text);

        const response = await fetch("/api/chatbot", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: text,
            currentPath: pathname,
            history: historySnapshot,
          }),
        });

        let data;
        if (response.ok) {
          data = await response.json();
        } else {
          data = generateFallbackResponse(text);
        }

        const navTarget =
          data?.navigationAction ||
          (localNav.shouldNavigate ? localNav.targetRoute : null);

        const assistantMessage = {
          id: `bot-${Date.now()}`,
          role: "assistant",
          content: data?.reply || "Here are the relevant details from BGIEM.",
          suggestedRoutes: Array.isArray(data?.suggestedRoutes)
            ? data.suggestedRoutes
            : [],
          navigatedTo: navTarget
            ? { title: navTarget.title, path: navTarget.path }
            : null,
          createdAt: Date.now(),
        };

        setMessages((prev) => [...prev, assistantMessage]);

        if (navTarget?.path) {
          navigateToRoute(navTarget, { addFeedbackMessage: false });
        }
      } catch {
        const fallback = generateFallbackResponse(text);
        setMessages((prev) => [
          ...prev,
          {
            id: `bot-${Date.now()}`,
            role: "assistant",
            content: fallback.reply,
            suggestedRoutes: fallback.suggestedRoutes || [],
            navigatedTo: fallback.navigationAction || null,
            createdAt: Date.now(),
          },
        ]);
        if (fallback.navigationAction?.path) {
          navigateToRoute(fallback.navigationAction, {
            addFeedbackMessage: false,
          });
        }
      } finally {
        setIsLoading(false);
      }
    },
    [isLoading, messages, pathname, navigateToRoute]
  );

  const handleFormSubmit = (e) => {
    e.preventDefault();
    submitQuery(inputValue);
  };

  const handleResetChat = () => {
    const initial = createWelcomeMessages();
    setMessages(initial);
    setActiveTab("chat");
    try {
      sessionStorage.setItem(
        chatbotConfig.storageKey,
        JSON.stringify({
          messages: initial,
          isOpen,
          isMinimized,
          activeTab: "chat",
        })
      );
    } catch {
      // Ignore
    }
  };

  if (isExcludedRoute) return null;

  const currentRoute = getRouteByPath(pathname);

  return (
    <div id="bgiem-ai-chatbot-root" className="print:hidden">
      <AnimatePresence mode="wait">
        {isOpen ? (
          <ChatWindow
            key="chat-window"
            config={chatbotConfig}
            messages={messages}
            inputValue={inputValue}
            isLoading={isLoading}
            isMinimized={isMinimized}
            activeTab={activeTab}
            currentPath={pathname}
            currentRouteTitle={currentRoute?.title}
            onTabChange={setActiveTab}
            onInputChange={setInputValue}
            onSendMessage={handleFormSubmit}
            onNavigate={(route) =>
              navigateToRoute(route, { addFeedbackMessage: true })
            }
            onSelectQuestion={(q) => submitQuery(q)}
            onMinimize={() => setIsMinimized(true)}
            onRestore={() => setIsMinimized(false)}
            onClose={() => {
              setIsOpen(false);
              setIsMinimized(false);
            }}
            onReset={handleResetChat}
          />
        ) : (
          <ChatLauncher
            key="chat-launcher"
            config={chatbotConfig}
            onOpen={() => {
              setIsOpen(true);
              setIsMinimized(false);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
