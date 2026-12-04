"use client";

import { useState, useMemo } from "react";
import {
  Building2,
  Calendar,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Compass,
  CreditCard,
  FileText,
  GraduationCap,
  Home,
  Images,
  Briefcase,
  MapPin,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { ROUTE_CATEGORIES, routeRegistry } from "@/lib/chatbot/routeRegistry";
import { searchRoutes } from "@/lib/chatbot/navigationHelper";
import NavigationCard from "./NavigationCard";

const CATEGORY_ICON_MAP = {
  Home,
  Building2,
  GraduationCap,
  ClipboardCheck,
  CreditCard,
  Calendar,
  Sparkles,
  Briefcase,
  Images,
  FileText,
  MapPin,
};

export default function NavigationPanel({ currentPath = "/", onNavigate }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [expandedCategories, setExpandedCategories] = useState(() => ({
    Main: true,
    Admissions: true,
    Academics: false,
    Campus: false,
    Fees: false,
    Events: false,
    "Student Life": false,
    Placements: false,
    Gallery: false,
    Information: false,
    Contact: false,
  }));

  const filteredRoutes = useMemo(
    () => searchRoutes(searchQuery, selectedCategory),
    [searchQuery, selectedCategory]
  );

  const groupedByCategory = useMemo(() => {
    const groups = [];
    for (const cat of ROUTE_CATEGORIES) {
      const items = filteredRoutes.filter((r) => r.category === cat.id);
      if (items.length > 0) {
        groups.push({ ...cat, items });
      }
    }
    return groups;
  }, [filteredRoutes]);

  const toggleCategory = (catId) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [catId]: !prev[catId],
    }));
  };

  const isSearchingOrFiltered =
    searchQuery.trim().length > 0 || selectedCategory !== "All";

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      {/* Search & Category Filter Header */}
      <div className="shrink-0 space-y-2.5 border-b border-white/10 bg-[#050D1E]/85 px-3.5 py-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
            <Compass className="h-3.5 w-3.5" />
            <span>Explore Website Directory</span>
          </div>
          <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2 py-0.5 text-[10px] font-bold text-cyan-200">
            {filteredRoutes.length} / {routeRegistry.length} Pages
          </span>
        </div>

        {/* Search Input */}
        <div className="flex items-center gap-2 rounded-xl border border-cyan-400/25 bg-white/[0.06] px-2.5 py-1.5 focus-within:border-cyan-300/70 focus-within:bg-white/[0.09] transition-all">
          <Search className="h-3.5 w-3.5 shrink-0 text-cyan-300/80" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search pages (e.g., library, CSE, fees, garba)..."
            aria-label="Search website pages"
            className="w-full bg-transparent text-xs text-white placeholder:text-white/45 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="text-white/60 hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className={`shrink-0 rounded-full px-2.5 py-1 text-[10.5px] font-bold transition-all cursor-pointer border ${
              selectedCategory === "All"
                ? "border-cyan-300 bg-gradient-to-r from-cyan-400 to-blue-500 text-[#040B1A] shadow-[0_0_12px_rgba(34,211,238,0.35)]"
                : "border-white/12 bg-white/[0.05] text-white/75 hover:border-cyan-400/45 hover:text-white"
            }`}
          >
            All Pages
          </button>

          {ROUTE_CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICON_MAP[cat.icon] || Compass;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`shrink-0 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10.5px] font-semibold transition-all cursor-pointer border ${
                  active
                    ? "border-[#E7C987] bg-gradient-to-r from-[#E7C987] to-[#C5A15B] text-[#1B0A10] shadow-sm"
                    : "border-white/12 bg-white/[0.05] text-white/75 hover:border-cyan-400/45 hover:text-white"
                }`}
              >
                <Icon className="h-3 w-3" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Accordions / Results */}
      <div className="flex-1 overflow-y-auto px-3.5 py-3 space-y-2.5 [scrollbar-width:thin] [scrollbar-color:rgba(34,211,238,0.4)_transparent]">
        {groupedByCategory.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-center space-y-2">
            <p className="text-xs font-bold text-white">
              No matching pages found
            </p>
            <p className="text-[11px] text-white/60">
              No verified route matched &ldquo;{searchQuery}&rdquo;. Try another keyword or clear your filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="mt-1 inline-flex items-center gap-1 rounded-full border border-cyan-400/40 bg-cyan-500/15 px-3 py-1 text-[11px] font-semibold text-cyan-200 hover:bg-cyan-500/25 cursor-pointer"
            >
              Reset Directory Filter
            </button>
          </div>
        ) : (
          groupedByCategory.map((group) => {
            const Icon = CATEGORY_ICON_MAP[group.icon] || Compass;
            const isExpanded =
              isSearchingOrFiltered || Boolean(expandedCategories[group.id]);

            return (
              <div
                key={group.id}
                className="overflow-hidden rounded-2xl border border-white/12 bg-white/[0.03] backdrop-blur-md"
              >
                <button
                  type="button"
                  onClick={() => toggleCategory(group.id)}
                  aria-expanded={isExpanded}
                  className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left transition-colors hover:bg-white/[0.05] cursor-pointer"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border border-cyan-400/35 bg-gradient-to-br from-cyan-500/20 to-[#A30D2D]/30 text-cyan-300">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <span className="truncate font-serif text-xs font-extrabold text-white">
                      {group.label}
                    </span>
                    <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold text-[#E7C987]">
                      {group.items.length}
                    </span>
                  </div>
                  {isExpanded ? (
                    <ChevronDown className="h-4 w-4 shrink-0 text-cyan-300" />
                  ) : (
                    <ChevronRight className="h-4 w-4 shrink-0 text-white/55" />
                  )}
                </button>

                {isExpanded && (
                  <div className="space-y-2 border-t border-white/10 p-2.5">
                    {group.items.map((route) => (
                      <NavigationCard
                        key={route.path}
                        route={route}
                        currentPath={currentPath}
                        onNavigate={onNavigate}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
