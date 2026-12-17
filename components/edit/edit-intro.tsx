"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function EditIntro() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  // Shared parallax field — same site pattern as collection-interlude /
  // chapter-object. Each tier (heading, body, video) drifts at a different
  // rate so content reads as a layered composition rather than a flat block.
  const yHeading = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);
  const yBody = useTransform(scrollYProgress, [0, 1], ["-2%", "6%"]);
  const yFigure = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);
  const scaleFigure = useTransform(scrollYProgress, [0, 1], [1.02, 0.98]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden pt-8 pb-16 text-chalk md:pt-14 md:pb-24"
      aria-labelledby="edit-intro-heading"
    >
      {/* Background panel — slides in from the left to "curtain" the
          section into place before the content plays. */}
      <motion.div
        aria-hidden
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        whileInView={{ clipPath: "inset(0 0 0 0)" }}
        viewport={{ once: true, margin: "-15% 0px" }}
        transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-0 bg-ink"
      />

      <div className="relative z-10 mx-auto max-w-editorial px-6 md:px-14">
        {/* Above-video text — mirrors the House page point-of-view block
            (big light uppercase display heading + small subline at /75). */}
        <motion.div
          style={{ y: yHeading }}
          className="mx-auto flex max-w-[1200px] flex-col items-center text-center"
        >
          <motion.h2
            id="edit-intro-heading"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 1.1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(1.75rem,3.25vw,2.875rem)] font-light uppercase leading-[1.2] tracking-[0.02em] text-chalk"
          >
            An invitation to discover the extraordinary through a different lens.
          </motion.h2>
        </motion.div>

        <motion.div
          style={{ y: yBody }}
          className="mx-auto mt-16 max-w-2xl text-center md:mt-24"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1.2, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="text-[15px] leading-[1.85] text-chalk/75 md:text-[16px]"
          >
            A more personal expression of artistry, where individual sensibilities find form through private commissions.
          </motion.p>
        </motion.div>

        {/* Film card — matches the House page video card width: own
            max-w-3xl, centered inside the wider editorial container so
            the surrounding padding doesn't eat into its width. */}
        <motion.figure
          style={{ y: yFigure, scale: scaleFigure }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-16 max-w-3xl md:mt-24"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-onyx">
            <video
              className="absolute inset-0 h-full w-full object-cover"
              src="/images/new-banner/edit.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster="/images/new-banner/edit1.webp"
              aria-label="Inside the studio — the house at work"
            />
          </div>
        </motion.figure>
      </div>
    </section>
  );
}
