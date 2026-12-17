"use client";

import Image from "next/image";
import clsx from "clsx";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";

// Altesse gallery — mirrors the product detail page's gallery strip.
// First entry is the hero shot; the rest come from the piece's folder.
const GALLERY = [
  "/Le-cercle/altesse1.png",
  "/Le-cercle/altesse2.png",
  "/Le-cercle/altesse3.png",
  "/Le-cercle/altesse4.png",
  "/Le-cercle/altesse5.png",
  "/Le-cercle/altesse6.png",
  "/Le-cercle/altesse7.png"
];

// Split hero — thumbnail strip on the left, main square image in the
// centre, invitation copy on the right. Mirrors the Chanel/Tridhavarnam
// product-detail gallery layout used across /collections/[category]/[slug].
export function LeCercleHero() {
  const ref = useRef<HTMLElement>(null);
  const thumbStripRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  const [activeIndex, setActiveIndex] = useState(0);

  const scrollThumbs = (dir: 1 | -1) => {
    const el = thumbStripRef.current;
    if (!el) return;
    const step = el.clientHeight * 0.35;
    el.scrollBy({ top: step * dir, behavior: "smooth" });
  };

  return (
    <section ref={ref} className="relative bg-ink text-chalk">
      {/* Top padding clears the fixed nav (h-20 main bar + sublink row).
          Without this, the top chevron on the thumb strip hides behind the
          nav and the main image sits too high on desktop. */}
      <div className="grid grid-cols-1 pt-24 md:grid-cols-12 md:pt-36">
        {/* ── DESKTOP THUMBNAIL COLUMN ───────────────────────────────────
            Narrow vertical strip with up/down chevrons. Fixed height so
            the chevrons stay anchored at top/bottom and the middle scroll
            area takes the remaining space. */}
        <div className="hidden md:col-span-1 md:flex md:h-[80svh] md:flex-col md:items-stretch md:py-2 md:pl-4 md:pr-2">
          <button
            type="button"
            onClick={() => scrollThumbs(-1)}
            aria-label="Scroll thumbnails up"
            className="mb-2 flex h-6 w-full items-center justify-center text-chalk/80 transition-colors hover:text-chalk"
          >
            <Chevron dir="up" />
          </button>

          <div
            ref={thumbStripRef}
            className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {GALLERY.map((src, i) => (
              <button
                key={`thumb-${src}-${i}`}
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-label={`View image ${i + 1} of ${GALLERY.length}`}
                aria-current={i === activeIndex}
                className={clsx(
                  "relative aspect-[4/5] w-full flex-shrink-0 overflow-hidden bg-onyx transition-all duration-500 ease-silk",
                  i === activeIndex
                    ? "opacity-100 ring-1 ring-chalk/40"
                    : "opacity-60 hover:opacity-100"
                )}
              >
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollThumbs(1)}
            aria-label="Scroll thumbnails down"
            className="mt-2 flex h-6 w-full items-center justify-center text-chalk/80 transition-colors hover:text-chalk"
          >
            <Chevron dir="down" />
          </button>
        </div>

        {/* ── MAIN IMAGE ─────────────────────────────────────────────────
            Capped at 644×644 on desktop. Crossfades on thumb click. The
            inner motion.div still rides the scroll-tied y + scale parallax
            from the top of the page. */}
        <div className="flex items-center justify-center px-6 py-6 md:col-span-6 md:h-[80svh] md:px-8 md:py-0">
          <div className="relative aspect-square w-full max-w-[644px] overflow-hidden">
            {GALLERY.map((src, i) => (
              <motion.div
                key={`main-${src}-${i}`}
                style={{ y, scale }}
                className={clsx(
                  "absolute inset-0 transition-opacity duration-700 ease-silk",
                  i === activeIndex ? "z-10 opacity-100" : "z-0 opacity-0"
                )}
              >
                <Image
                  src={src}
                  alt={
                    i === 0
                      ? "Altesse — a study in presence"
                      : `Altesse — view ${i + 1}`
                  }
                  fill
                  priority={i === 0}
                  sizes="(min-width: 768px) 644px, 100vw"
                  className="object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── MOBILE THUMBNAIL STRIP ─────────────────────────────────────
            Horizontal row below the main image. Hidden on md+ (desktop
            strip takes over on the left). */}
        <div className="flex gap-2 overflow-x-auto px-6 pb-4 md:hidden">
          {GALLERY.map((src, i) => (
            <button
              key={`thumb-mobile-${src}-${i}`}
              type="button"
              onClick={() => setActiveIndex(i)}
              aria-label={`View image ${i + 1} of ${GALLERY.length}`}
              aria-current={i === activeIndex}
              className={clsx(
                "relative aspect-[4/5] w-16 flex-shrink-0 overflow-hidden bg-onyx transition-all duration-500 ease-silk",
                i === activeIndex
                  ? "opacity-100 ring-1 ring-chalk/40"
                  : "opacity-60"
              )}
            >
              <img
                src={src}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </button>
          ))}
        </div>

        {/* ── TEXT COLUMN ────────────────────────────────────────────────
            Vertically centred in the 80svh row on desktop so it tracks
            with the main image card. */}
        <div className="flex items-center justify-start px-6 py-16 md:col-span-5 md:h-[80svh] md:px-14 md:py-0">
          <div className="max-w-lg">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 text-[9px] uppercase tracking-[0.28em] text-chalk/60"
            >
              Sculpture — Object D&rsquo;Exception
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 1.2, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-display-md font-semibold uppercase leading-[1.05] tracking-[0.005em]"
            >
              Altesse
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 font-display text-[clamp(1rem,1.3vw,1.25rem)] font-light italic leading-[1.6] text-chalk/85"
            >
              The regal presence of an eagle, in glass.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 text-[14px] leading-[1.8] text-chalk/75 md:text-[15px]"
            >
              Altesse captures the regal presence of an eagle in a magnificent
              study of scale and proportion. Free-flowing, seemingly unstoppable
              curves carry ivory, black, amber and touches of brown through the
              glass. The finesse lies in its watchful eye, defined beak and
              talons, and the changing light within the form.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Chevron({ dir }: { dir: "up" | "down" }) {
  return (
    <svg
      viewBox="0 0 20 20"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={dir === "down" ? "rotate-180" : undefined}
    >
      <path d="M5 12l5-5 5 5" />
    </svg>
  );
}
