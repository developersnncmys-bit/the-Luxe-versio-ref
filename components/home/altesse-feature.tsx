"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const CARDS = [
  "/images/sculptures/Altesse/Altesse1.webp",
  "/images/sculptures/Altesse/Altesse2.webp",
  "/images/sculptures/Altesse/Altesse3.webp",
  "/images/sculptures/Altesse/Altesse4.webp",
  "/images/sculptures/Altesse/Altesse5.webp",
  "/images/sculptures/Altesse/Altesse6.webp",
  "/images/sculptures/Altesse/Altesse7.webp"
];

export function AltesseFeature() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "end start"]
  });
  const yHero = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const scaleHero = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  return (
    <section
      aria-labelledby="altesse-feature-heading"
      className="relative bg-ink text-chalk"
    >
      {/* Full-bleed hero image — the "wide card" at the top of the Chanel
          reference. Slow parallax drift + gentle scale while scrolling. */}
      <div
        ref={heroRef}
        className="relative h-[70svh] w-full overflow-hidden md:h-[88svh]"
      >
        <motion.div style={{ y: yHero, scale: scaleHero }} className="absolute inset-0">
          <Image
            src="/images/sculptures/Altesse/Altesse-presence.webp"
            alt="Altesse — a study in presence"
            fill
            priority={false}
            sizes="100vw"
            className="object-cover"
          />
          {/* Soft bottom wash so the carousel below reads as a continuation,
              not a hard seam against black. */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-ink" />
        </motion.div>
      </div>

      {/* Auto-scroll carousel — 7 unique cards, duplicated once so the
          translateX loop reads as a seamless infinite marquee. Speed is
          slow (~34s per full pass) so pieces breathe as they pass. */}
      <div className="relative py-12 md:py-20">
        <div className="overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 34,
              repeat: Infinity,
              ease: "linear"
            }}
            className="flex w-max gap-4 md:gap-6"
          >
            {[...CARDS, ...CARDS].map((src, i) => (
              <figure
                key={`altesse-card-${i}`}
                className="relative aspect-[3/4] w-[70vw] shrink-0 overflow-hidden bg-onyx md:w-[22vw]"
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="(min-width:768px) 22vw, 70vw"
                  className="object-cover"
                />
              </figure>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Caption block — Chanel "HOLIDAY 2026 COLLECTION / LIMITED EDITION"
          pattern: centred display title stacked on two lines, narrow body
          column underneath, thin outlined CTA to the product page. */}
      <div className="mx-auto max-w-2xl px-6 pb-24 pt-4 text-center md:pb-36 md:px-14">
        <motion.h2
          id="altesse-feature-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 1.1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[clamp(1.5rem,2.75vw,2.25rem)] font-semibold uppercase leading-[1.15] tracking-[0.08em] text-chalk"
        >
          Altesse
          <br />
          Limited Edition
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-10 max-w-xl text-[14px] leading-[1.9] text-chalk/75 md:mt-14 md:text-[15px]"
        >
          Altesse captures the regal presence of an eagle in a magnificent study of
          scale and proportion. Free-flowing, seemingly unstoppable curves carry
          ivory, black, amber and touches of brown through the glass. The finesse
          lies in its watchful eye, defined beak and talons, and the changing light
          within the form.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 md:mt-16"
        >
          <Link
            href="/collections/sculptures/sculpture-altesse"
            className="cta-outline"
          >
            Discover
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
