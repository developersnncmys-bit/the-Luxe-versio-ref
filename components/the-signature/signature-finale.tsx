"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

// Finale — BLACK background, pinned section.
//
// Layout
// ──────
// A CSS grid with three rows — `1fr | auto | 1fr` — fills the sticky
// 100svh frame. The X emblem lives in the middle (auto) row so it's
// mathematically pinned to the viewport's vertical centre. The top and
// bottom 1fr rows hold the two text clusters (above and below the X).
// `place-items-center` centres each row's content on both axes, which
// side-steps the absolute-positioning drift the previous iteration was
// suffering from.
//
// Scroll choreography (section is min-h-[240svh] md:min-h-[280svh] so the
// pin has ~1.4 viewports of runway after its initial read):
//
//   Beat 1 (0   → 0.30) un-scrolled state. Top text visible. X at 1.0×.
//                        Bottom text hidden.
//   Beat 2 (0.30 → 0.55) transition. Top text fades + lifts out. X scales
//                        up to ~1.35. Bottom text begins fading in.
//   Beat 3 (0.55 → 0.90) HOLD. Enlarged X + bottom text sits still. The
//                        pin refuses to release until the user has
//                        scrolled through this stretch.
//   Beat 4 (0.90 → 1)   section bottom reaches viewport bottom → sticky
//                        unpins → SignatureSignoff scrolls up.
export function SignatureFinale() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  });

  const topOpacity = useTransform(scrollYProgress, [0.3, 0.55], [1, 0]);
  const topY = useTransform(scrollYProgress, [0.3, 0.55], [0, -30]);

  // X no longer scales on scroll — the emblem is rendered at its final
  // "large" size from the start so the un-scrolled and scrolled frames
  // present it at identical scale. Only its y position shifts (see yUp).
  // Scroll-linked upward shift applied to BOTH the X and the signoff
  // cluster during the transition beat, so the whole pair rides up
  // together and sits in the upper third of the viewport in the held
  // frame rather than drifting below centre.
  const yUp = useTransform(scrollYProgress, [0.3, 0.6], [0, -180]);

  const bottomOpacity = useTransform(scrollYProgress, [0.4, 0.65], [0, 1]);
  // Signoff cluster slides from +24 (below its row) to -180 (above its
  // baseline), tracking the X's upward shift so the gap between them
  // stays constant as the pair climbs into the upper half of the viewport.
  const bottomY = useTransform(scrollYProgress, [0.4, 0.65], [24, -180]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[240svh] bg-ink text-chalk md:min-h-[280svh]"
      aria-label="A mark of authenticity. An expression of legacy."
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        <div className="grid h-full w-full grid-rows-[1.35fr_auto_0.65fr] justify-items-center px-6">
          {/* ── Row 1 — top cluster (un-scrolled state only) ─────────
              `self-end` pulls the cluster to the BOTTOM of the top row —
              sits just above the X instead of floating near the top of
              the viewport. */}
          <motion.div
            style={{ opacity: topOpacity, y: topY }}
            className="flex w-full max-w-3xl flex-col items-center self-end pb-10 text-center md:pb-14"
          >
            <p className="mb-8 text-[10px] uppercase tracking-[0.45em] text-chalk/50 md:mb-12 md:text-[11px]">
              The Signature
            </p>
            <p className="font-display text-[clamp(1.5rem,3.2vw,2.75rem)] font-light uppercase leading-[1.2] tracking-[0.05em] text-chalk [text-wrap:balance]">
              A mark of authenticity.
            </p>
            <p className="mt-5 font-display text-[clamp(1.5rem,3.2vw,2.75rem)] font-light uppercase leading-[1.2] tracking-[0.05em] text-chalk [text-wrap:balance] md:mt-7">
              An expression of legacy.
            </p>
          </motion.div>

          {/* ── Row 2 — X emblem (always centred) ───────────────────── */}
          <motion.div
            style={{ y: yUp }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="origin-center self-center"
          >
            <Image
              src="/icon.png"
              alt="The signature emblem of The Luxe Version"
              width={160}
              height={160}
              className="h-[clamp(76px,8.75vw,120px)] w-auto shrink-0 object-contain opacity-90"
            />
          </motion.div>

          {/* ── Row 3 — signoff cluster (fades in during Beat 2 → 3) ──
              `self-start` pulls the cluster to the TOP of the bottom row
              — sits just below the X. Content is the same wordmark pair
              that lives in SignatureSignoff ("Artistry · Intention ·
              Legacy" + "The Luxe Version") so the pinned finale lands on
              the house's wordmark rather than repeating the display
              lines from above. */}
          <motion.div
            style={{ opacity: bottomOpacity, y: bottomY }}
            className="flex w-full max-w-xl flex-col items-center gap-7 self-start pt-10 text-center md:gap-10 md:pt-14"
          >
            <span aria-hidden className="block h-px w-14 bg-chalk/35 md:w-24" />
            <p className="text-[11px] uppercase tracking-[0.5em] text-chalk md:text-[13px]">
              Artistry · Intention · Legacy
            </p>
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.3em] text-chalk/60 md:text-[12px]">
              The Luxe Version
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
