"use client";

import { motion } from "framer-motion";

// The section that follows the pinned hero image. Carries the pull quote
// ("THE DISTINCTIVE MARK OF THE HOUSE.") plus its sub-line, and the
// manifesto paragraph. Lives on its own black ground so it reads as a
// deliberate second beat, not an extension of the hero.
export function SignatureIntro() {
  return (
    <section
      className="relative bg-ink text-chalk"
      aria-labelledby="signature-intro-heading"
    >
      {/* ── Pull quote ─────────────────────────────────────────────── */}
      <div className="mx-auto max-w-4xl px-6 pt-24 pb-10 text-center md:px-14 md:pt-36 md:pb-14">
        <motion.p
          id="signature-intro-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[clamp(1.25rem,2.6vw,2.25rem)] font-light uppercase leading-[1.2] tracking-[0.03em] text-chalk [text-wrap:balance]"
        >
          &ldquo;The distinctive mark of the House.&rdquo;
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 font-display text-[clamp(0.9375rem,1.1vw,1.0625rem)] font-light leading-[1.6] text-chalk/65 md:mt-14"
        >
          An expression of identity, artistic integrity and the savoir-faire
          of THE LUXE VERSION.
        </motion.p>
      </div>

      {/* ── Manifesto paragraph ────────────────────────────────────── */}
      <div className="mx-auto max-w-2xl px-6 pt-4 pb-24 text-center md:px-14 md:pt-6 md:pb-36">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          className="text-[14px] leading-[1.95] text-chalk/80 [text-wrap:pretty] md:text-[15px]"
        >
          Bearing the distinctive emblem of the House, our signature creations
          embody a philosophy in which authenticity, artisanal mastery and an
          uncompromising attention to detail are inseparable.
        </motion.p>
      </div>
    </section>
  );
}
