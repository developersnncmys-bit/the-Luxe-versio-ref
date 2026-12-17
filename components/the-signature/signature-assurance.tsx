"use client";

import { motion } from "framer-motion";

// Chapter Three — THE ASSURANCE OF THE HOUSE. WHITE background.
// Reworked layout: tight chapter mark + title, hairline, then the three
// paragraphs sit in a centred 3-column editorial grid rather than a long
// vertical stack. Each column carries a small numeral above the body —
// quiet marker that frames the three reassurances as "01 / 02 / 03".
// Reads as a magazine spread instead of a monolith of text.
export function SignatureAssurance() {
  const paragraphs = [
    "Each signature piece is accompanied by a Certificate of Authenticity issued by the House, documenting its provenance and individual character and affirming its association with THE LUXE VERSION.",
    "Conceived to transcend the passage of time, these creations are not merely objects of admiration, but expressions of an artistic identity intended to endure across generations.",
    "More than a mark of distinction, the emblem represents the artistic heritage of the House and its enduring commitment to excellence."
  ];

  return (
    <section
      className="relative bg-white py-20 text-ink md:py-28"
      aria-labelledby="signature-assurance-heading"
    >
      <div className="mx-auto max-w-editorial px-6 md:px-14">
        {/* Chapter mark */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 text-center text-[10px] uppercase tracking-[0.42em] text-ink/55 md:mb-6 md:text-[11px]"
        >
          Chapter Three
        </motion.p>

        {/* Title — sized down from the prior 4.5vw/3.75rem so it sits on
            one or two lines instead of wrapping into a four-line block. */}
        <motion.h2
          id="signature-assurance-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 1.2, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center font-display text-[clamp(1.5rem,3vw,2.5rem)] font-light uppercase leading-[1.1] tracking-[0.03em] text-ink [text-wrap:balance]"
        >
          The Assurance of the House.
        </motion.h2>

        {/* Hairline — tighter margins so the title and body don't feel
            disconnected by a huge vertical gap. */}
        <motion.span
          aria-hidden
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto my-8 block h-px w-14 origin-center bg-ink/40 md:my-10 md:w-20"
        />

        {/* Three-column editorial grid — each paragraph gets a small
            numeral marker above it. Stacks vertically on mobile with
            tighter rhythm; spreads into 3 even columns on md+. */}
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 md:grid-cols-3 md:gap-12 lg:gap-16">
          {paragraphs.map((body, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{
                duration: 1.1,
                delay: 0.4 + i * 0.12,
                ease: [0.22, 1, 0.36, 1]
              }}
              className="flex flex-col items-center text-center md:items-start md:text-left"
            >
              <span
                aria-hidden
                className="mb-4 font-display text-[11px] uppercase tracking-[0.42em] text-ink/40 md:mb-5"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                aria-hidden
                className="mb-5 block h-px w-8 bg-ink/25 md:mb-6 md:w-12"
              />
              <p className="text-[13.5px] leading-[1.85] text-ink/80 [text-wrap:pretty] md:text-[14px]">
                {body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
