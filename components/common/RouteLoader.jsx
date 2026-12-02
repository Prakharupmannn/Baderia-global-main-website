"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import LoaderScreen from "@/components/common/LoaderScreen";

const MIN_VISIBLE_MS = 600; // loader stays at least this long so it never just flashes
const MAX_VISIBLE_MS = 10000; // safety: hide automatically if something goes wrong

export default function RouteLoader() {
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);
  const startedAt = useRef(0);
  const hideTimer = useRef(null);
  const safetyTimer = useRef(null);

  // New route has arrived: hide the loader (after the minimum time)
  useEffect(() => {
    if (!startedAt.current) return;
    const elapsed = Date.now() - startedAt.current;
    const wait = Math.max(MIN_VISIBLE_MS - elapsed, 0);

    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => {
      setLoading(false);
      startedAt.current = 0;
      clearTimeout(safetyTimer.current);
    }, wait);

    return () => clearTimeout(hideTimer.current);
  }, [pathname]);

  // Link clicked: show the loader
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const a = e.target.closest?.("a");
      if (!a || !a.href) return;
      if (a.target && a.target !== "_self") return;
      if (a.hasAttribute("download")) return;

      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return; // external link
      if (url.pathname === window.location.pathname) return; // same page / hash / query only

      startedAt.current = Date.now();
      setLoading(true);

      clearTimeout(safetyTimer.current);
      safetyTimer.current = setTimeout(() => {
        setLoading(false);
        startedAt.current = 0;
      }, MAX_VISIBLE_MS);
    };

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      clearTimeout(safetyTimer.current);
    };
  }, []);

  return loading ? <LoaderScreen /> : null;
}