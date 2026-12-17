"use client";

import { motion } from "framer-motion";

// The quiet punchline. WHITE background. Nothing but the italic serif
// line centred in generous negative space. The silence between chapters
// in the Chanel manner.
export function SignaturePunchline() {
  return (
    <section className="relative flex w-full items-center justify-center bg-white px-6 py-24 text-center text-ink md:py-32">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-20% 0px" }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-4xl font-display text-[clamp(1.75rem,4.5vw,3.75rem)] font-light leading-[1.15] tracking-[-0.01em] text-ink [text-wrap:balance]"
      >
        Discovered rather than announced.
      </motion.p>
    </section>
  );
}
