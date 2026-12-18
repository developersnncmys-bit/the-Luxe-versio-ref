"use client";

import Image from "next/image";
import clsx from "clsx";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// Le Cercle hero — 7-beat auto slideshow. Each beat pairs one of the
// seven Altesse shots with a content block (eyebrow + title ± italic
// lede ± body). Image crossfades on the left, text crossfades on the
// right; both are driven by the same activeIndex. After beat 7 it wraps
// back to beat 1.

type Beat = {
  kicker: string;
  title: string;
  lede?: string;
  body?: string;
  image: string;
  alt: string;
};

const BEATS: Beat[] = [
  {
    kicker: "The House",
    title: "Le Cercle",
    lede: "An invitation to belong.",
    body: "A meeting of minds drawn together by a shared appreciation of artistry, exceptional craftsmanship and the enduring beauty of objects.",
    image: "/Le-cercle/altesse1.png",
    alt: "Altesse — a study in presence"
  },
  {
    kicker: "I · Chapter",
    title: "The Art of Belonging",
    body: "Certain affinities transcend geography, culture and language. An appreciation of the exceptional, a curiosity for the unfamiliar and an instinctive understanding of beauty bring individuals together in ways that extend beyond the objects themselves.",
    lede: "Le Cercle celebrates these affinities.",
    image: "/Le-cercle/altesse2.png",
    alt: "Altesse — view 2"
  },
  {
    kicker: "II · Chapter",
    title: "In Dialogue with the House",
    body: "An ongoing exchange of ideas, perspectives and artistic discoveries. A space to explore the inspirations, philosophies and creative expressions that shape the world of THE LUXE VERSION.",
    image: "/Le-cercle/altesse3.png",
    alt: "Altesse — view 3"
  },
  {
    kicker: "III · Chapter",
    title: "A Question of Artistry",
    body: "An invitation to engage with the House through questions, curiosities and conversations surrounding materials, craftsmanship and the art of creation.",
    image: "/Le-cercle/altesse4.png",
    alt: "Altesse — view 4"
  },
  {
    kicker: "IV · Chapter",
    title: "Beyond Ownership. A Sense of Belonging.",
    body: "The relationship between the House and its patrons extends beyond the acquisition of an object. It is an enduring dialogue shaped by shared sensibilities, artistic curiosity and a mutual appreciation of the exceptional.",
    image: "/Le-cercle/altesse5.png",
    alt: "Altesse — view 5"
  },
  {
    kicker: "V · Reflection",
    title: "Some connections begin with an object.",
    lede: "Others begin with a conversation.",
    image: "/Le-cercle/altesse6.png",
    alt: "Altesse — view 6"
  },
  {
    kicker: "VI · Invitation",
    title: "Join Le Cercle",
    lede: "The House looks forward to knowing you.",
    image: "/Le-cercle/altesse7.png",
    alt: "Altesse — view 7"
  }
];

const SLIDE_INTERVAL_MS = 9000;

export function LeCercleHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  const [activeIndex, setActiveIndex] = useState(0);
  const total = BEATS.length;

  useEffect(() => {
    if (total <= 1) return;
    const t = window.setTimeout(() => {
      setActiveIndex((i) => (i + 1) % total);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearTimeout(t);
  }, [activeIndex, total]);

  const beat = BEATS[activeIndex];

  return (
    <section ref={ref} className="relative bg-ink text-chalk">
      <div className="grid grid-cols-1 pt-24 md:grid-cols-12 md:pt-36">
        {/* ── MAIN IMAGE CARD — auto-cycling slideshow ───────────────── */}
        <div className="flex items-center justify-start py-6 pr-6 md:col-span-7 md:h-[80svh] md:pr-14 md:py-0">
          <div className="relative aspect-[820/720] w-full max-w-[820px] overflow-hidden">
            {BEATS.map((b, i) => (
              <motion.div
                key={`main-${b.image}-${i}`}
                style={{ y, scale }}
                className={clsx(
                  "absolute inset-0 transition-opacity duration-700 ease-silk",
                  i === activeIndex ? "z-10 opacity-100" : "z-0 opacity-0"
                )}
              >
                <Image
                  src={b.image}
                  alt={b.alt}
                  fill
                  priority={i === 0}
                  sizes="(min-width: 768px) 820px, 100vw"
                  className="object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── TEXT COLUMN — crossfades per beat ──────────────────────── */}
        <div className="flex items-center justify-center px-6 py-16 md:col-span-5 md:h-[720px] md:max-h-[80svh] md:px-14 md:py-0">
          <div className="relative w-full max-w-md text-left md:-translate-x-10 md:-translate-y-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="mb-5 text-[10px] uppercase tracking-[0.42em] text-chalk/55 md:text-[11px]">
                  {beat.kicker}
                </p>
                <h1 className="font-display text-display-md font-semibold uppercase leading-[1.05] tracking-[0.005em] [text-wrap:balance]">
                  {beat.title}
                </h1>

                {/* Hairline separator ties title to the subtitle beneath so
                    the lede reads as an editorial pull-quote rather than a
                    detached line floating under the title. */}
                <span
                  aria-hidden
                  className="my-7 block h-px w-14 bg-chalk/40 md:my-8 md:w-20"
                />

                {beat.lede && (
                  <p
                    className={clsx(
                      "font-display font-light italic text-chalk/90 [text-wrap:balance]",
                      // Beat 1 (opening) gets a larger lede — it carries the
                      // invitation. Scaled back from the previous size so it
                      // no longer visually overshoots the title.
                      activeIndex === 0
                        ? "text-[clamp(1.25rem,1.8vw,1.75rem)] leading-[1.3]"
                        : "text-[clamp(1rem,1.3vw,1.25rem)] leading-[1.55]"
                    )}
                  >
                    {beat.lede}
                  </p>
                )}
                {beat.body && (
                  <p
                    className={clsx(
                      "text-[14px] leading-[1.85] text-chalk/75 [text-wrap:pretty] md:text-[15px]",
                      beat.lede ? "mt-7" : ""
                    )}
                  >
                    {beat.body}
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Dot nav — anchored to the bottom-right of the hero section so
          it reads as a slideshow control for the whole stage rather than
          a footer under the text column. */}
      <div
        role="tablist"
        aria-label="Le Cercle beats"
        className="absolute bottom-6 right-6 flex items-center gap-3 md:bottom-10 md:right-14"
      >
        {BEATS.map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-label={`Go to beat ${i + 1}`}
            aria-selected={i === activeIndex}
            onClick={() => setActiveIndex(i)}
            className={clsx(
              "h-[5px] w-[5px] rounded-full transition-all duration-500",
              i === activeIndex
                ? "bg-chalk"
                : "bg-chalk/25 hover:bg-chalk/50"
            )}
          />
        ))}
      </div>
    </section>
  );
}
