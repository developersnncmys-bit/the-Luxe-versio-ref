"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Transition section between Chapter One and Chapter Two.
// BLACK (bg-ink) background. Whole stage is pinned to the viewport.
//
// Deck: Chanel Gabrielle-style — the centre card dominates, prev/next
// cards sit tight behind its left/right edges and bleed off the viewport
// so only their inner halves peek in. Chevron arrows sit at the centre
// card's L/R edges. Auto-advances every AUTO_ADVANCE_MS.

const AUTO_ADVANCE_MS = 4500;

export function SignatureEtchedTransition() {
  const triptych = [
    {
      src: "/The-signature/ivory.mp4",
      alt: "The emblem engraved — a detail of the hand of the artisan"
    },
    {
      src: "/The-signature/combination.mp4",
      alt: "The emblem etched into marble — the central signature"
    },
    {
      src: "/The-signature/chocolate-color.mp4",
      alt: "The marble piece in its final form — the emblem integrated"
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = triptych.length;

  useEffect(() => {
    if (total <= 1 || paused) return;
    const t = window.setTimeout(() => {
      setActiveIndex((i) => (i + 1) % total);
    }, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(t);
  }, [activeIndex, total, paused]);

  const goTo = (next: number) => {
    const clamped = ((next % total) + total) % total;
    setActiveIndex(clamped);
  };

  // Signed relative position — -1 (left of centre), 0 (centre), +1 (right).
  const getRelativePosition = (i: number) => {
    let diff = i - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -(total / 2)) diff += total;
    return diff;
  };

  return (
    <section className="relative bg-ink text-chalk">
      <div className="relative h-[160vh]">
        <div className="sticky top-0 flex h-svh w-full flex-col items-center justify-center overflow-hidden py-10 md:py-14">
          {/* Eyebrow + title — constrained width */}
          <div className="mx-auto flex w-full max-w-editorial flex-col items-center px-6 md:px-14">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 text-center text-[10px] uppercase tracking-[0.42em] text-chalk/55 md:mb-5 md:text-[11px]"
            >
              Chapter Two
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 1.2, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto max-w-3xl text-center font-display text-[clamp(1.375rem,3vw,2.5rem)] font-light uppercase leading-[1.1] tracking-[0.03em] text-chalk [text-wrap:balance]"
            >
              Etched in Stone.
              <br />
              Rooted in Artistry.
            </motion.h2>
          </div>

          {/* Deck — full viewport width so side cards clip against the edges */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="relative mt-10 h-[44svh] w-full md:mt-14 md:h-[58svh]"
          >
            {triptych.map((img, i) => {
              const pos = getRelativePosition(i);
              const isCenter = pos === 0;
              return (
                <motion.figure
                  key={i}
                  initial={false}
                  animate={{
                    // Side cards sit well clear of the centre card with a
                    // clean gap between them, then bleed partially off the
                    // viewport edges. 115% offset leaves ~15% of card-width
                    // of breathing room between the centre and side cards.
                    x: `${-50 + pos * 115}%`,
                    y: "-50%",
                    scale: isCenter ? 1 : 0.9,
                    zIndex: isCenter ? 30 : 10,
                    opacity: isCenter ? 1 : 0.55
                  }}
                  transition={{
                    duration: 1.1,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  onClick={() => setActiveIndex(i)}
                  className="absolute left-1/2 top-1/2 aspect-[3/2] h-full cursor-pointer overflow-hidden bg-neutral-900 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)]"
                >
                  <video
                    src={img.src}
                    aria-label={img.alt}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  {!isCenter && (
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-0 bg-ink/40"
                    />
                  )}
                </motion.figure>
              );
            })}

            {/* Arrows — the overlay matches the centre card's bounds (so
                justify-between puts each button at the centre card's L/R
                edge), then each button is translated outward by its own
                width + a gap so the arrows sit in the black negative
                space between the centre and side cards. */}
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-1/2 z-40 flex aspect-[3/2] h-full -translate-x-1/2 -translate-y-1/2 items-center justify-between"
            >
              <button
                type="button"
                onClick={() => goTo(activeIndex - 1)}
                aria-label="Previous beat"
                className="pointer-events-auto flex h-12 w-12 -translate-x-16 items-center justify-center rounded-full bg-ink/60 text-chalk transition-colors hover:bg-ink/80 md:-translate-x-20 md:h-14 md:w-14"
              >
                <Chevron dir="left" />
              </button>
              <button
                type="button"
                onClick={() => goTo(activeIndex + 1)}
                aria-label="Next beat"
                className="pointer-events-auto flex h-12 w-12 translate-x-16 items-center justify-center rounded-full bg-ink/60 text-chalk transition-colors hover:bg-ink/80 md:translate-x-20 md:h-14 md:w-14"
              >
                <Chevron dir="right" />
              </button>
            </div>
          </motion.div>

          {/* Dot nav */}
          <div
            role="tablist"
            aria-label="Chapter two beats"
            className="mt-6 flex justify-center gap-3 md:mt-8"
          >
            {triptych.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-label={`Go to beat ${i + 1}`}
                aria-selected={i === activeIndex}
                onClick={() => setActiveIndex(i)}
                className={
                  i === activeIndex
                    ? "h-[6px] w-[6px] rounded-full bg-chalk transition-all duration-500"
                    : "h-[6px] w-[6px] rounded-full bg-chalk/25 transition-all duration-500 hover:bg-chalk/50"
                }
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 32 32"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={dir === "right" ? "rotate-180" : undefined}
    >
      <path d="M20 6L10 16l10 10" />
    </svg>
  );
}
