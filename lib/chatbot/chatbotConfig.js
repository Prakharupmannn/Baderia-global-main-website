/**
 * Central configuration for the BGIEM AI College Assistant.
 */

export const chatbotConfig = {
  assistantName: "Global AI Assistant",
  assistantTagline: "BGIEM Smart Campus & Route Navigator",
  launcherLabel: "Ask Global AI",
  launcherTooltip: "AI Campus Assistant & Route Guide",
  storageKey: "bgiem_ai_assistant_v2",
  maxPersistedMessages: 45,
  maxApiHistory: 10,

  // Keep future admin/auth routes completely untouched
  excludedPrefixes: ["/admin", "/auth", "/login"],

  welcomeMessage: {
    id: "welcome-msg",
    role: "assistant",
    content:
      "Namaste! I'm the **Global AI Assistant** for **Baderia Global Institute of Engineering & Management (BGIEM), Jabalpur**.\n\nAsk me about **admissions (DTE Code 0188), courses, AFRC fees, MP scholarships, placements (₹46.71 LPA highest), campus life**, or switch to **Explore Website** to browse all 48 verified pages.",
    suggestedRoutes: [
      { title: "Admission Process & Required Documents", path: "/admissions", category: "Admissions" },
      { title: "All Courses & Programmes", path: "/academics/courses", category: "Academics" },
      { title: "Fee Structure, Tuition & Scholarships", path: "/admissions/fees", category: "Fees" },
      { title: "Placement Overview (Corporate Resource Centre)", path: "/placements", category: "Placements" },
    ],
  },

  suggestedQuestions: [
    "Show me the campus",
    "Open the admission page",
    "What is the fee structure?",
    "Show upcoming college events",
    "Take me to placements",
    "Show all departments",
    "Where can I find the library information?",
    "Open the photo gallery",
  ],

  quickActions: [
    { label: "Home", path: "/", category: "Main" },
    { label: "Campus", path: "/campus", category: "Campus" },
    { label: "Courses", path: "/academics/courses", category: "Academics" },
    { label: "Admissions", path: "/admissions", category: "Admissions" },
    { label: "Fees", path: "/admissions/fees", category: "Fees" },
    { label: "Events", path: "/events", category: "Events" },
    { label: "Placements", path: "/placements", category: "Placements" },
    { label: "Gallery", path: "/gallery", category: "Gallery" },
    { label: "Contact", path: "/contact", category: "Contact" },
  ],
};
