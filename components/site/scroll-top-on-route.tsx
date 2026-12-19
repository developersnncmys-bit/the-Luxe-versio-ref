"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";

/**
 * Force scroll-to-top on every route change. Next's built-in scroll restore
 * doesn't reach Lenis's internal offset, so long pages could open at the
 * middle or bottom depending on where the previous page was scrolled.
 *
 * If the URL carries a hash (e.g. `/le-cercle#form`), scroll to that element
 * instead so in-page anchors from off-page links land on the right section
 * rather than getting yanked back to the top.
 */
export function ScrollTopOnRoute() {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    const hash = typeof window !== "undefined" ? window.location.hash : "";

    if (hash) {
      // Wait a frame so the target element is mounted before we try to
      // measure its position. Lenis handles the smooth scroll; falls back
      // to the DOM scrollIntoView if Lenis isn't ready yet.
      const id = hash.slice(1);
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (!el) return;
        if (lenis) {
          lenis.scrollTo(el, { immediate: true, offset: 0 });
        } else {
          el.scrollIntoView({ block: "start" });
        }
      });
      return;
    }

    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, lenis]);

  return null;
}
