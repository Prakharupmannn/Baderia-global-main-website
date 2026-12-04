import { routeRegistry, getRouteByPath } from "./routeRegistry";

const EXPLICIT_NAV_PATTERNS = [
  /^(?:please\s+)?(?:open|go\s+to|take\s+me\s+(?:to|back\s+to)|navigate\s+(?:to)?|visit|redirect\s+(?:me\s+)?to|launch|switch\s+to|move\s+to|bring\s+me\s+to)\b/i,
  /\b(?:open\s+(?:the\s+)?[\w\s&-]+?\s*(?:page|gallery|portal|section))\b/i,
  /\b(?:take\s+me\s+(?:back\s+)?to|go\s+back\s+to|go\s+to\s+the)\b/i,
  /^show\s+(?:me\s+)?(?:the\s+|all\s+|upcoming\s+)?(?:campus|departments|courses|programs|placements|admissions|about|contact|gallery|photo gallery|events|college events|hostel|library|transport|ncc|fees|faqs|downloads|notices|faculty|leadership)\b/i,
];

const LOCATION_QUERY_PATTERNS = [
  /\bwhere\s+(?:can\s+i\s+find|is)\s+(?:the\s+)?/i,
  /\bwhich\s+page\b/i,
  /\blink\s+(?:for|to)\b/i,
];

/**
 * Non-existent routes that users might ask for, mapped honestly to the closest actual verified pages.
 */
const NON_EXISTENT_PAGE_HINTS = [
  {
    pattern: /\b(student\s*(?:login\s*)?portal|erp\s*login|login\s*(?:page|portal)|sign\s*in|admin\s*panel|admin\s*page|dashboard)\b/i,
    requestedLabel: "a Student Login / Admin Portal page",
    closestPaths: ["/admissions/apply", "/contact"],
  },
  {
    pattern: /\b(results?\s*(?:page|portal)|exam\s*result|marksheet\s*portal)\b/i,
    requestedLabel: "an Online Exam Results page",
    closestPaths: ["/downloads", "/academics"],
  },
  {
    pattern: /\b(careers?\s*(?:page|portal)|faculty\s*recruitment|job\s*openings\s*at\s*college|hiring\s*at\s*bgiem)\b/i,
    requestedLabel: "a dedicated Careers / Recruitment page",
    closestPaths: ["/placements", "/contact"],
  },
  {
    pattern: /\b(alumni\s*(?:portal|network\s*page|registration))\b/i,
    requestedLabel: "a dedicated Alumni Portal page",
    closestPaths: ["/about/achievements", "/contact"],
  },
  {
    pattern: /\b(classrooms?\s*page)\b/i,
    requestedLabel: "a separate Classrooms-only page",
    closestPaths: ["/campus", "/campus/laboratories", "/gallery"],
  },
];

const DIRECT_PHRASE_ALIASES = [
  { phrases: ["homepage", "home page", "back to home", "go home", "main page", "landing page"], path: "/" },
  { phrases: ["about us", "about college", "college history", "about bgiem"], path: "/about" },
  { phrases: ["vision and mission", "vision & mission", "vision mission", "core values"], path: "/about/vision-mission" },
  { phrases: ["leadership", "chairman", "director message", "founder"], path: "/about/leadership" },
  { phrases: ["governing body", "trust", "gncsgi"], path: "/about/governing-body" },
  { phrases: ["affiliations", "approvals", "aicte approval", "rgpv", "rdvv"], path: "/about/affiliations" },
  { phrases: ["achievements", "awards", "recognitions"], path: "/about/achievements" },
  { phrases: ["all departments", "all courses", "all programs", "all programmes", "courses catalog", "departments list", "show departments", "show all departments"], path: "/academics/courses" },
  { phrases: ["academics", "academic overview", "curriculum"], path: "/academics" },
  { phrases: ["computer science", "cse department", "btech cse", "b.tech cse"], path: "/departments/computer-science" },
  { phrases: ["ai & ml", "aiml", "ai and ml", "artificial intelligence", "machine learning"], path: "/departments/aiml" },
  { phrases: ["cyber security", "cybersecurity", "iot", "blockchain"], path: "/departments/cyber-security" },
  { phrases: ["data science", "big data"], path: "/departments/data-science" },
  { phrases: ["civil engineering", "civil department", "structural engineering"], path: "/departments/civil-engineering" },
  { phrases: ["mechanical engineering", "mechanical department", "mech department"], path: "/departments/mechanical-engineering" },
  { phrases: ["electronics", "ece", "electronics and communication", "embedded systems"], path: "/departments/electronics-communication" },
  { phrases: ["hospital administration", "mba hospital", "healthcare management"], path: "/departments/mba-hospital-admin" },
  { phrases: ["mba", "management studies", "business administration"], path: "/departments/mba" },
  { phrases: ["polytechnic", "diploma"], path: "/departments/polytechnic" },
  { phrases: ["applied science", "humanities", "first year department"], path: "/departments/applied-science" },
  { phrases: ["faculty", "professors", "teachers", "hods"], path: "/faculty" },
  { phrases: ["apply online", "admission form", "admission enquiry", "apply now", "online apply"], path: "/admissions/apply" },
  { phrases: ["fee structure", "tuition fees", "fees", "scholarship", "scholarships", "mptaas", "afrc"], path: "/admissions/fees" },
  { phrases: ["education loan", "bank loan", "vidya lakshmi"], path: "/admissions/education-loan" },
  { phrases: ["eligibility", "eligibility criteria", "cutoff"], path: "/admissions/eligibility" },
  { phrases: ["admission faq", "admission faqs", "faqs"], path: "/admissions/faqs" },
  { phrases: ["admission page", "admissions page", "admissions", "admission", "admission process", "admission procedure", "required documents", "dte counseling", "dte mp"], path: "/admissions" },
  { phrases: ["placement statistics", "placement records", "highest package", "salary stats"], path: "/placements/statistics" },
  { phrases: ["recruiters", "top recruiters", "companies", "hiring partners"], path: "/placements/recruiters" },
  { phrases: ["placement team", "tpo contact", "placement officer"], path: "/placements/team" },
  { phrases: ["placement training", "training and placement", "crt", "campus recruitment training", "skill development"], path: "/placements/training" },
  { phrases: ["placements", "placement", "placement overview", "placement page", "placement cell", "tpo"], path: "/placements" },
  { phrases: ["library", "library information", "central library", "books"], path: "/campus/library" },
  { phrases: ["laboratories", "labs", "workshops"], path: "/campus/laboratories" },
  { phrases: ["ncc", "armored squadron", "cadet"], path: "/campus/ncc" },
  { phrases: ["sports", "gym", "gymnasium", "cricket"], path: "/campus/sports" },
  { phrases: ["cafeteria", "canteen", "food court"], path: "/campus/cafeteria" },
  { phrases: ["transport", "transportation", "bus", "bus routes"], path: "/campus/transport" },
  { phrases: ["hostel", "pg", "accommodation", "lodging"], path: "/campus/hostel" },
  { phrases: ["campus", "the campus", "campus overview", "campus life", "infrastructure", "facilities"], path: "/campus" },
  { phrases: ["global garba", "garba", "navratri"], path: "/events/global-garba" },
  { phrases: ["umang", "umang fest", "annual fest"], path: "/events/umang-fest" },
  { phrases: ["college events", "upcoming college events", "upcoming events", "events", "fests", "technova"], path: "/events" },
  { phrases: ["photo gallery", "video gallery", "campus gallery", "gallery", "photos", "videos"], path: "/gallery" },
  { phrases: ["mandatory disclosures", "disclosures", "eoa"], path: "/mandatory-disclosures" },
  { phrases: ["grievance", "anti ragging", "anti-ragging", "student support", "complaint"], path: "/student-support/grievance" },
  { phrases: ["downloads", "notices", "announcements", "brochure", "syllabus", "calendar", "documents"], path: "/downloads" },
  { phrases: ["contact", "contact us", "contact page", "address", "location", "google map", "directions"], path: "/contact" },
];

function normalizeText(text = "") {
  return text
    .toLowerCase()
    .replace(/[^\w\s&/-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function scoreRouteMatch(normalizedQuery, route) {
  let score = 0;
  const titleNorm = normalizeText(route.title);
  const pathClean = normalizeText(route.path.replace(/\//g, " "));

  if (normalizedQuery === titleNorm || normalizedQuery === pathClean) {
    score += 100;
  }
  if (titleNorm && normalizedQuery.includes(titleNorm)) {
    score += 65;
  }

  for (const kw of route.keywords || []) {
    const kwNorm = normalizeText(kw);
    if (!kwNorm) continue;
    const escaped = kwNorm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (normalizedQuery === kwNorm) {
      score += 80;
    } else if (new RegExp(`\\b${escaped}\\b`, "i").test(normalizedQuery)) {
      score += kwNorm.includes(" ") ? 45 : 28;
    } else if (kwNorm.length >= 4 && normalizedQuery.includes(kwNorm)) {
      score += 15;
    }
  }

  const descNorm = normalizeText(route.description);
  const queryWords = normalizedQuery.split(" ").filter((w) => w.length >= 4);
  for (const word of queryWords) {
    if (titleNorm.includes(word)) score += 12;
    else if (descNorm.includes(word)) score += 5;
  }

  return score;
}

export function findRelevantRoutes(query, limit = 4) {
  const normalized = normalizeText(query);
  if (!normalized) return [];

  const aliasBoosts = new Map();
  for (const entry of DIRECT_PHRASE_ALIASES) {
    for (const phrase of entry.phrases) {
      const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      if (new RegExp(`\\b${escaped}\\b`, "i").test(normalized)) {
        const prev = aliasBoosts.get(entry.path) || 0;
        aliasBoosts.set(entry.path, prev + 70 + phrase.length);
      }
    }
  }

  const scored = routeRegistry
    .map((route) => {
      const baseScore = scoreRouteMatch(normalized, route);
      const boost = aliasBoosts.get(route.path) || 0;
      return { route, score: baseScore + boost };
    })
    .filter((item) => item.score >= 20)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((item) => ({
    title: item.route.title,
    path: item.route.path,
    category: item.route.category,
    description: item.route.description,
    score: item.score,
  }));
}

export function searchRoutes(searchTerm = "", category = "All") {
  const normalized = normalizeText(searchTerm);
  const pool =
    !category || category === "All"
      ? routeRegistry
      : routeRegistry.filter((r) => r.category === category);

  if (!normalized) return pool;

  return pool
    .map((route) => {
      const haystack = normalizeText(
        `${route.title} ${route.path} ${route.category} ${route.description} ${(route.keywords || []).join(" ")}`
      );
      if (!haystack.includes(normalized)) {
        const words = normalized.split(" ").filter(Boolean);
        const allMatch = words.every((w) => haystack.includes(w));
        if (!allMatch) return null;
      }
      return { route, score: scoreRouteMatch(normalized, route) + 10 };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.route);
}

export function resolveNavigationIntent(query) {
  const raw = (query || "").trim();
  const normalized = normalizeText(raw);
  if (!normalized) {
    return {
      shouldNavigate: false,
      targetRoute: null,
      suggestedRoutes: [],
      isDepartmentsOverview: false,
      missingPageNotice: null,
    };
  }

  const isExplicitCommand = EXPLICIT_NAV_PATTERNS.some((pattern) => pattern.test(raw));
  const isLocationQuery = LOCATION_QUERY_PATTERNS.some((pattern) => pattern.test(raw));

  // Detect explicit requests for non-existent pages so we never invent URLs
  if (isExplicitCommand || isLocationQuery) {
    const missing = NON_EXISTENT_PAGE_HINTS.find((h) => h.pattern.test(raw));
    if (missing) {
      const closestRoutes = missing.closestPaths
        .map((p) => getRouteByPath(p))
        .filter(Boolean)
        .map((r) => ({
          title: r.title,
          path: r.path,
          category: r.category,
          description: r.description,
        }));

      return {
        shouldNavigate: false,
        targetRoute: null,
        suggestedRoutes: closestRoutes,
        isDepartmentsOverview: false,
        missingPageNotice: `There is no dedicated standalone page for ${missing.requestedLabel} on this website.`,
      };
    }
  }

  const isDepartmentsOverview =
    /\b(all\s+departments|show\s+(?:me\s+)?departments|list\s+(?:of\s+)?departments|branches\s+available|what\s+departments)\b/i.test(
      raw
    );

  if (isDepartmentsOverview) {
    const coursesRoute = getRouteByPath("/academics/courses");
    const deptHighlights = [
      getRouteByPath("/departments/computer-science"),
      getRouteByPath("/departments/aiml"),
      getRouteByPath("/departments/civil-engineering"),
      getRouteByPath("/departments/mechanical-engineering"),
      getRouteByPath("/departments/electronics-communication"),
      getRouteByPath("/departments/mba"),
    ]
      .filter(Boolean)
      .map((r) => ({
        title: r.title,
        path: r.path,
        category: r.category,
        description: r.description,
      }));

    return {
      shouldNavigate: isExplicitCommand,
      targetRoute: coursesRoute
        ? {
            title: coursesRoute.title,
            path: coursesRoute.path,
            category: coursesRoute.category,
            description: coursesRoute.description,
          }
        : null,
      suggestedRoutes: [
        ...(coursesRoute
          ? [
              {
                title: coursesRoute.title,
                path: coursesRoute.path,
                category: coursesRoute.category,
                description: coursesRoute.description,
              },
            ]
          : []),
        ...deptHighlights.slice(0, 3),
      ],
      isDepartmentsOverview: true,
      missingPageNotice: null,
    };
  }

  const matches = findRelevantRoutes(raw, 4);
  const topMatch = matches[0] || null;

  const shouldNavigate = Boolean(
    topMatch &&
      ((isExplicitCommand && topMatch.score >= 30) ||
        (isLocationQuery && topMatch.score >= 70) ||
        (normalized.split(" ").length <= 3 && topMatch.score >= 95))
  );

  // If the user explicitly asked to open/navigate to a page and nothing matched reliably
  const unmatchedExplicitNav = isExplicitCommand && !shouldNavigate;

  return {
    shouldNavigate,
    targetRoute: shouldNavigate ? topMatch : null,
    suggestedRoutes: matches.map(({ title, path, category, description }) => ({
      title,
      path,
      category,
      description,
    })),
    isDepartmentsOverview: false,
    missingPageNotice: unmatchedExplicitNav
      ? "I could not find a dedicated page matching that request on our website."
      : null,
  };
}
