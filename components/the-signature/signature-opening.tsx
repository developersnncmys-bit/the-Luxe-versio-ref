"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { useEffect, useRef } from "react";

// How long to hold the finished frame before auto-scrolling past it.
// The animation itself finishes around t ≈ 5.3 s; a short hold after
// lets the viewer take it in before the next section slides up.
const AUTO_RELEASE_DELAY_MS = 6500;
const AUTO_RELEASE_DURATION_S = 1.8;

// Chapter-opening hero for /the-signature.
//
// PINNED CINEMATIC OPENING. The hero is sticky-pinned to the viewport
// while the opening animation plays ONCE (no loop):
//
//   t=0 → 4.5 s   ZOOM OUT. Scale 1.8 → 1. Holds at 1 after.
//   t=2 → 3.4 s   HEADING fades in with upward drift. Stays.
//   t=3.5 → ~5.3s CURSIVE letters stagger in. Stay.
//
// Once the animation settles, the composition holds. The pin releases
// naturally as the viewer scrolls — the section is 2× viewport tall, so
// after one viewport of scroll past the opening frame, the sticky
// un-pins and the NEXT section slides up over the hero.
const CURSIVE_TEXT = "La marque de la Maison.";
const LETTER_STAGGER = 0.08;

export function SignatureOpening() {
  const letters = Array.from(CURSIVE_TEXT);
  const sectionRef = useRef<HTMLElement>(null);
  const lenis = useLenis();

  // Auto-release the pin: once the opening animation has finished
  // (zoom + heading + cursive all settled), smooth-scroll past the hero
  // so the next section slides up over it. If the viewer has already
  // scrolled on their own we don't yank the page — their intent wins.
  useEffect(() => {
    let userScrolled = false;
    const handleScroll = () => {
      userScrolled = true;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    const timer = window.setTimeout(() => {
      if (userScrolled || !sectionRef.current) return;
      // Target = where the NEXT section begins, i.e. past the entire
      // hero section. Scrolling to this point drags the viewport
      // through the sticky release, so the hero slides up out of frame
      // and the next section fills the viewport.
      const target =
        sectionRef.current.offsetTop + sectionRef.current.offsetHeight;
      if (lenis) {
        lenis.scrollTo(target, { duration: AUTO_RELEASE_DURATION_S });
      } else {
        window.scrollTo({ top: target, behavior: "smooth" });
      }
    }, AUTO_RELEASE_DELAY_MS);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.clearTimeout(timer);
    };
  }, [lenis]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[200svh] bg-ink text-chalk"
      aria-label="The Signature — opening"
    >
      {/* Sticky stage — pinned for one viewport of scroll, then releases
          so the next section can slide up over the hero. */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* Banner frame — pt matches nav height so the image sits right
            beneath the navbar without a visible dark gap. */}
        <div className="relative h-full w-full pt-20 md:pt-28">
          <div className="relative h-full w-full overflow-hidden">
            {/* Scaled wrapper — zoom plays ONCE on mount. Holds at scale
                1 once the pull-back completes. */}
            <motion.div
              initial={{ scale: 1.8 }}
              animate={{ scale: 1 }}
              transition={{
                duration: 4.5,
                ease: [0.22, 1, 0.36, 1]
              }}
              className="absolute inset-0 origin-center"
            >
              <Image
                src="/The-signature/hero-banner.png"
                alt="The Signature — the distinctive mark of the House"
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>

            {/* Subtle vignette hides edge artefacts during the zoom. */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/30 via-transparent to-ink/40"
            />

            {/* HEADING — single mount animation; stays visible after. */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1.4,
                delay: 2,
                ease: [0.22, 1, 0.36, 1]
              }}
              className="absolute inset-x-0 top-0 z-10 px-6 pt-12 text-center font-display text-[clamp(2rem,4.5vw,4rem)] font-light uppercase leading-[1.1] tracking-[0.03em] text-chalk md:pt-16"
            >
              The Signature
            </motion.h1>

            {/* CURSIVE — each letter plays a single fade-up animation
                with its own index-based delay for the stagger. No loop. */}
            <p
              aria-label={CURSIVE_TEXT}
              style={{ fontFamily: "var(--font-script)" }}
              className="pointer-events-none absolute inset-x-0 bottom-16 z-10 select-none text-center text-[clamp(1.25rem,3vw,2.5rem)] font-normal leading-[1.4] text-chalk md:bottom-20"
            >
              {letters.map((char, i) => {
                const isSpace = char === " ";

                return (
                  <motion.span
                    key={i}
                    aria-hidden
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: 3.5 + i * LETTER_STAGGER,
                      ease: [0.22, 1, 0.36, 1]
                    }}
                    // For space characters, give the span an explicit
                    // width (~0.35em) since Pinyon Script's space glyph
                    // can render narrow or zero inside an inline-block.
                    style={{
                      display: "inline-block",
                      ...(isSpace ? { width: "0.35em" } : {})
                    }}
                  >
                    {isSpace ? "" : char}
                  </motion.span>
                );
              })}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
