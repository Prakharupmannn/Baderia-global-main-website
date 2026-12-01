"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * Sticky "on this page" bar. Highlights the section currently in view.
 * If your global header is also sticky, change `top-0` to match its height
 * (for example `top-16`).
 */
export default function SectionNav({ items, ctaHref, ctaLabel }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);
    if (!els.length || !("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav
      aria-label="On this page"
      className="sticky top-0 z-30 border-b border-gray-200 bg-white/90 backdrop-blur"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <ul className="-mb-px flex overflow-x-auto [scrollbar-width:none]">
          {items.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id} className="shrink-0">
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`block border-b-2 px-4 py-3.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#A30D2D] ${
                    isActive
                      ? "border-[#C5A15B] text-[#A30D2D]"
                      : "border-transparent text-[#5f5a62] hover:text-[#A30D2D]"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {ctaHref && (
          <Link
            href={ctaHref}
            className="hidden shrink-0 rounded-full bg-[#A30D2D] px-4 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#720D27] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A30D2D] md:inline-block"
          >
            {ctaLabel}
          </Link>
        )}
      </div>
    </nav>
  );
}