"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

// Chapter-opening hero for /the-signature. The banner is PINNED to the
// viewport while the reader scrolls through a short runway; during that
// pin, a cursive "Legacy" writes itself in at the bottom-centre of the
// frame via a scroll-driven clip-path.
//
// Scroll choreography (fractions of scrollYProgress 0 → 1):
//   0.00 – 0.20   HOLD. Banner + heading visible; cursive hidden.
//   0.20 – 0.70   REVEAL. Cursive Legacy draws in left→right via
//                  clip-path; opacity ramps 0→1 in the first third
//                  so the stroke appears to land on the frame.
//   0.70 – 1.00   HOLD + RELEASE. Composition stays complete; sticky
//                  releases when section bottom meets viewport bottom.
//
// Layout: the sticky container is exactly 100 svh tall and sits
// pinned at top-0. Inside it, a CSS grid with three rows lays out
// [nav-spacer | banner | zero]. The banner fills the middle row and
// is where the Image, heading, and cursive live. Pushing nav clearance
// into a dedicated grid row (rather than margin on the banner frame)
// keeps the sticky element's layout clean — margin inside a sticky
// child can sometimes shift the perceived pin position.
export function SignatureOpening() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  });

  const legacyClip = useTransform(
    scrollYProgress,
    [0.2, 0.7],
    ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]
  );
  const legacyOpacity = useTransform(scrollYProgress, [0.18, 0.32], [0, 1]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[220svh] bg-ink text-chalk"
      aria-label="The Signature — opening"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* Banner frame — pushed below the nav with pt matched to the
            actual nav height (not 9rem, which overshot and created a
            dark gap). On a dark nav + dark page bg, the padding strip
            reads as part of the nav bar rather than a visible seam. */}
        <div className="relative h-full w-full pt-20 md:pt-28">
          {/* Image wrapper sits inside the padded container so the
              image only fills the area below the nav — nothing is
              eclipsed by the navbar. */}
          <div className="relative h-full w-full overflow-hidden">
            <Image
              src="/The-signature/hero-banner.png"
              alt="The Signature — the distinctive mark of the House"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />

            {/* HEADING — sits near the top of the (post-nav) banner
                area with a small breathing offset. */}
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-0 z-10 px-6 pt-20 text-center font-display text-[clamp(1.5rem,3vw,2.75rem)] font-light uppercase leading-[1.2] tracking-[0.04em] text-chalk md:pt-24"
            >
              The Signature
            </motion.h1>

            {/* CURSIVE FRENCH PHRASE — bottom-centre, scroll-driven reveal.
                `leading-[1.4]` + `bottom-16/20` give the descenders (M, q)
                room so they aren't clipped by the viewport bottom. */}
            <motion.span
              aria-hidden
              style={{
                clipPath: legacyClip,
                opacity: legacyOpacity,
                fontFamily: "var(--font-script)"
              }}
              className="pointer-events-none absolute inset-x-0 bottom-16 z-10 select-none text-center text-[clamp(1.25rem,3vw,2.5rem)] font-normal leading-[1.4] text-chalk md:bottom-20"
            >
              La marque de la Maison.
            </motion.span>
          </div>
        </div>
      </div>
    </section>
  );
}
