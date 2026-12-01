"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Counts up to `end` once the element scrolls into view.
 * - Renders the final value on the server (no-JS and SEO safe).
 * - Skips the animation entirely when the user prefers reduced motion.
 * - Screen readers get the final value only, never the in-between numbers.
 */
export default function CountUp({
  end,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1600,
}) {
  const ref = useRef(null);
  const [value, setValue] = useState(end);
  const finalText = `${prefix}${end.toFixed(decimals)}${suffix}`;

  useEffect(() => {
    const node = ref.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !node || !("IntersectionObserver" in window)) return;

    let raf;
    setValue(0);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setValue(end * eased);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    io.observe(node);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [end, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      <span className="sr-only">{finalText}</span>
      <span aria-hidden="true">
        {prefix}
        {value.toFixed(decimals)}
        {suffix}
      </span>
    </span>
  );
}