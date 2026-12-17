"use client";

import { motion } from "framer-motion";

// Sign-off — WHITE background. The final editorial line, letter-tracked,
// floating in generous negative space beneath the wordmark. The end.
export function SignatureSignoff() {
  return (
    <section className="relative bg-ink pb-16 pt-4 text-center text-chalk md:pb-20 md:pt-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-15% 0px" }}
        transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto flex max-w-xl flex-col items-center gap-8 md:gap-10"
      >
        <span aria-hidden className="block h-px w-14 bg-chalk/35 md:w-24" />
        <p className="text-[11px] uppercase tracking-[0.5em] text-chalk md:text-[13px]">
          Artistry · Intention · Legacy
        </p>
        <p className="font-display text-[11px] font-semibold uppercase tracking-[0.3em] text-chalk/60 md:text-[12px]">
          The Luxe Version
        </p>
      </motion.div>
    </section>
  );
}
