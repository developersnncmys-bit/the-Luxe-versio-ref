"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { SafeImage } from "@/components/ui/safe-image";

// Pinned auto-slideshow — one viewport tall.
//
// Layout:
//   TOP CENTRE    — Chapter heading (static)
//   WITH IMAGE    — image left (fixed), body right (cycles)
//   NO IMAGE      — body centred (cycles)
//   FAR L / FAR R — Arrow buttons at viewport edges
//   BOTTOM        — Dot nav
//
// Variants:
//   "light" — WHITE bg + ink text (Chapter One)
//   "dark"  — INK bg + chalk text (Chapter Two)

export type SlideshowBeat = {
  body: string;
  image: string; // Only the FIRST beat's image is used (if showImage=true)
  imageSeed: string;
  imageAlt: string;
};

const SLIDE_DURATION_MS = 5500;

export function SignatureSlideshow({
  kicker,
  beats,
  variant = "light",
  showImage = true
}: {
  kicker: string;
  beats: SlideshowBeat[];
  variant?: "light" | "dark";
  showImage?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const total = beats.length;

  useEffect(() => {
    if (total <= 1) return;
    const t = window.setTimeout(() => {
      setIndex((i) => (i + 1) % total);
    }, SLIDE_DURATION_MS);
    return () => window.clearTimeout(t);
  }, [index, total]);

  const goTo = (next: number) => {
    const clamped = ((next % total) + total) % total;
    setIndex(clamped);
  };

  const beat = beats[index];
  const sharedImage = beats[0];
  const isDark = variant === "dark";

  return (
    <section
      className={clsx(
        "relative flex h-svh w-full flex-col overflow-hidden",
        isDark ? "bg-ink text-chalk" : "bg-white text-ink"
      )}
    >
      {/* ── TOP CENTRE — chapter heading ──────────────────────────── */}
      <header className="flex-shrink-0 px-6 pt-20 pb-6 text-center md:px-20 md:pt-28 md:pb-10">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className={clsx(
            "mx-auto max-w-5xl font-display text-[clamp(1.5rem,3.2vw,2.75rem)] font-light uppercase leading-[1.15] tracking-[0.04em] [text-wrap:balance]",
            isDark ? "text-chalk" : "text-ink"
          )}
        >
          {kicker}
        </motion.h2>
      </header>

      {/* ── BODY — image left + description right, OR centred body ── */}
      {showImage ? (
        <div className="grid flex-1 grid-cols-1 items-center gap-10 px-16 pb-20 md:grid-cols-12 md:gap-14 md:px-24 md:pb-28 lg:px-32 xl:gap-10 xl:px-16 2xl:gap-14 2xl:px-24">
          <figure
            className={clsx(
              "relative mx-auto aspect-[4/5] w-full max-w-[380px] overflow-hidden md:col-span-5",
              isDark ? "bg-onyx" : "bg-neutral-100"
            )}
          >
            <SafeImage
              src={sharedImage.image}
              alt={sharedImage.imageAlt}
              fallbackSeed={sharedImage.imageSeed}
              fill
              sizes="(min-width: 768px) 380px, 80vw"
              className="object-cover"
            />
          </figure>

          <div className="relative md:col-span-7">
            <AnimatePresence mode="wait">
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className={clsx(
                  "max-w-xl text-[14px] leading-[2] [text-wrap:pretty] md:text-[15px]",
                  isDark ? "text-chalk/80" : "text-ink/80"
                )}
              >
                {beat.body}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      ) : (
        <div className="flex flex-1 items-center justify-center px-16 pb-20 md:px-24 md:pb-28 lg:px-32">
          <div className="relative mx-auto w-full max-w-3xl text-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className={clsx(
                  "font-display text-[clamp(1rem,1.5vw,1.25rem)] font-light leading-[1.85] [text-wrap:pretty]",
                  isDark ? "text-chalk/85" : "text-ink/85"
                )}
              >
                {beat.body}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* ── Arrows — far left + far right, vertically centred ─────── */}
      <button
        type="button"
        onClick={() => goTo(index - 1)}
        aria-label="Previous beat"
        className={clsx(
          "absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center transition-colors md:left-6 md:h-12 md:w-12",
          isDark
            ? "text-chalk/70 hover:text-chalk"
            : "text-ink/70 hover:text-ink"
        )}
      >
        <Chevron dir="left" />
      </button>
      <button
        type="button"
        onClick={() => goTo(index + 1)}
        aria-label="Next beat"
        className={clsx(
          "absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center transition-colors md:right-6 md:h-12 md:w-12",
          isDark
            ? "text-chalk/70 hover:text-chalk"
            : "text-ink/70 hover:text-ink"
        )}
      >
        <Chevron dir="right" />
      </button>

      {/* ── Dot nav — bottom centre ────────────────────────────────── */}
      <div
        role="tablist"
        aria-label="Beats"
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-3 md:bottom-10"
      >
        {beats.map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-label={`Go to beat ${i + 1}`}
            aria-selected={i === index}
            onClick={() => goTo(i)}
            className={clsx(
              "h-[6px] w-[6px] rounded-full transition-all duration-500",
              i === index
                ? isDark
                  ? "bg-chalk"
                  : "bg-ink"
                : isDark
                  ? "bg-chalk/25 hover:bg-chalk/50"
                  : "bg-ink/25 hover:bg-ink/50"
            )}
          />
        ))}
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
