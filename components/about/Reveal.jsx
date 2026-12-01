"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Fades and lifts its children into view when they scroll on screen.
 * Content is fully visible without JavaScript and when the visitor
 * prefers reduced motion.
 */
export default function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [state, setState] = useState("idle"); // idle | hidden | shown

  useEffect(() => {
    const el = ref.current;
    if (
      !el ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    setState("hidden");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("shown");
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const stateClass =
    state === "hidden"
      ? "opacity-0 translate-y-8"
      : state === "shown"
      ? "opacity-100 translate-y-0"
      : "";

  return (
    <div
      ref={ref}
      style={{ transitionDelay: state === "shown" ? `${delay}ms` : "0ms" }}
      className={`transition-all duration-700 ease-out ${stateClass} ${className}`}
    >
      {children}
    </div>
  );
}