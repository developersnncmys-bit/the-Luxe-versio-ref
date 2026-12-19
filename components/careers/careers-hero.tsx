"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

// Full-bleed cinematic hero — Chanel Careers vocabulary. Grainy B&W
// archival-feel backdrop, massive centred title in the display face,
// SEE JOBS pill button, and a small scroll-indicator at the bottom.
export function CareersHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  return (
    <section
      ref={ref}
      className="relative h-[100svh] w-full overflow-hidden bg-ink text-chalk"
      aria-labelledby="careers-hero-heading"
    >
      {/* ── Parallax backdrop ─────────────────────────────────── */}
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <Image
          src="/images/banners/sculpture.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover grayscale"
        />
        {/* Light darkening wash so the title carries over any crop */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/30 to-ink/60" />
      </motion.div>

      {/* ── Centred title + CTA ───────────────────────────────── */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.h1
          id="careers-hero-heading"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[clamp(2.75rem,8vw,7rem)] font-light uppercase leading-[0.95] tracking-[0.03em] text-chalk [text-wrap:balance] md:max-w-5xl"
        >
          Working at
          <br />
          the House
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            delay: 0.3,
            ease: [0.22, 1, 0.36, 1]
          }}
          className="mt-16 md:mt-20"
        >
          <Link
            href="#open-positions"
            className="inline-flex items-center justify-center bg-chalk px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.36em] text-ink transition-colors duration-500 ease-silk hover:bg-champagne"
          >
            See Jobs
          </Link>
        </motion.div>
      </div>

      {/* ── Scroll indicator ──────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute inset-x-0 bottom-10 z-10 flex justify-center md:bottom-14"
      >
        <svg
          viewBox="0 0 20 20"
          width="22"
          height="22"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.4}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
          className="text-chalk/80 animate-[bob_2.4s_ease-in-out_infinite]"
        >
          <path d="M6 8l4 4 4-4" />
        </svg>
      </motion.div>

      {/* Local keyframe — tiny vertical bob on the scroll chevron */}
      <style>{`
        @keyframes bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(6px); }
        }
      `}</style>
    </section>
  );
}
