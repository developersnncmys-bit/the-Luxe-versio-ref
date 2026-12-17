"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { SafeImage } from "@/components/ui/safe-image";

// Chapter-opening hero for /the-signature. Chanel Gabrielle-style
// FIVE-beat scroll reveal:
//
//   Beat 1 (0.00 – 0.10)  INITIAL. The Signature heading is centred at the
//                          top; the portrait is pushed DOWN (only its top
//                          half is in frame). Nothing moves yet — the
//                          reader lands here on first visit.
//
//   Beat 2 (0.10 – 0.26)  RISE. The portrait slides UP into its centred
//                          position; the heading fades out in parallel.
//
//   Beat 3 (0.30 – 0.50)  ARTISTRY. Cursive "Artistry" is drawn in from
//                          left-to-right on the LEFT side of the portrait
//                          via clip-path.
//
//   Beat 4 (0.55 – 0.75)  LEGACY. Cursive "Legacy" is drawn in from
//                          left-to-right on the RIGHT side of the
//                          portrait.
//
//   Beat 5 (0.75 – 1.00)  HOLD + RELEASE. Composition holds while the
//                          sticky container's bottom reaches the viewport
//                          bottom — the next section (SignatureIntro)
//                          flows up into place.
//
// Runway is 500svh on desktop so each beat gets roughly one viewport of
// comfortable scroll; 320svh on mobile where the smaller image doesn't
// need as much room to breathe.
export function SignatureOpening() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  });

  // Beat 1 → Beat 2 — portrait rises from pushed-down to centred.
  // Starts 140px below its flex-centred position, holds through the first
  // 10% of scroll, then eases up to 0 by 26%.
  const imageY = useTransform(scrollYProgress, [0, 0.1, 0.26], [160, 160, 0]);

  // The Signature chapter heading — stays fully visible while the reader
  // orients, then fades out as the portrait begins rising so the two
  // never compete for attention.
  const headingOpacity = useTransform(scrollYProgress, [0, 0.08, 0.2], [1, 1, 0]);

  // Beat 3 — "Artistry" draws in on the LEFT.
  const artistryClip = useTransform(
    scrollYProgress,
    [0.3, 0.5],
    ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]
  );
  const artistryOpacity = useTransform(scrollYProgress, [0.28, 0.36], [0, 1]);

  // Beat 4 — "Legacy" draws in on the RIGHT.
  const legacyClip = useTransform(
    scrollYProgress,
    [0.55, 0.75],
    ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]
  );
  const legacyOpacity = useTransform(scrollYProgress, [0.53, 0.61], [0, 1]);

  return (
    <section
      ref={sectionRef}
      // Five-beat runway: 320svh on mobile, 500svh on md+.
      className="relative min-h-[320svh] bg-ink text-chalk md:min-h-[500svh]"
      aria-label="The Signature — opening"
    >
      {/* Pinned stage — portrait in the centre, cursive flourishes to
          either side, and the chapter heading floating independently
          above (absolute so it doesn't eat into the image's vertical
          slot). */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* HEADING — absolute, positioned ~32–38% down the viewport.
            Sits well above the image centre without occupying any flex
            space, so moving it never shifts the portrait. */}
        <motion.h1
          style={{ opacity: headingOpacity }}
          className="pointer-events-none absolute left-1/2 top-[calc(22svh+10px)] z-20 -translate-x-1/2 text-center font-display text-[clamp(1.25rem,2.6vw,2.25rem)] font-light uppercase leading-[1.2] tracking-[0.04em] text-chalk md:top-[calc(28svh+10px)]"
        >
          The Signature
        </motion.h1>

        {/* CENTRE — portrait + cursive flourishes. Full viewport slot. */}
        <div className="relative flex h-full items-center justify-center px-6 md:px-14">
          {/* Portrait — rides the scroll-driven y transform. */}
          <motion.figure
            style={{ y: imageY }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 aspect-[4/5] w-full max-w-[300px] shrink-0 overflow-hidden bg-onyx md:max-w-[360px]"
          >
            <SafeImage
              src="/The-signature/hero1.png"
              alt="The X emblem — engraved into marble"
              fallbackSeed="signature-hero-portrait"
              fill
              priority
              sizes="(min-width: 768px) 360px, 300px"
              className="object-cover"
            />
          </motion.figure>

          {/* "Artistry" — cursive, left of the portrait, writes in on
              Beat 3. */}
          <motion.span
            aria-hidden
            style={{
              clipPath: artistryClip,
              opacity: artistryOpacity,
              fontFamily: "var(--font-script)"
            }}
            className="pointer-events-none absolute right-[calc(50%+220px)] top-1/2 hidden translate-y-6 select-none whitespace-nowrap text-[clamp(2.5rem,6vw,5rem)] font-normal leading-[1.3] text-chalk md:block"
          >
            Artistry
          </motion.span>

          {/* "Legacy" — cursive, right of the portrait, writes in on
              Beat 4. */}
          <motion.span
            aria-hidden
            style={{
              clipPath: legacyClip,
              opacity: legacyOpacity,
              fontFamily: "var(--font-script)"
            }}
            className="pointer-events-none absolute left-[calc(50%+220px)] top-1/2 hidden translate-y-6 select-none whitespace-nowrap text-[clamp(2.5rem,6vw,5rem)] font-normal leading-[1.3] text-chalk md:block"
          >
            Legacy
          </motion.span>

          {/* MOBILE fallback — one cursive caption below the image,
              collapsing both side words into a single legible beat. */}
          <motion.span
            aria-hidden
            style={{
              clipPath: artistryClip,
              opacity: artistryOpacity,
              fontFamily: "var(--font-script)"
            }}
            className="pointer-events-none absolute -bottom-12 left-1/2 block -translate-x-1/2 select-none whitespace-nowrap text-[clamp(2.5rem,12vw,4rem)] font-normal leading-[1.3] text-chalk md:hidden"
          >
            Artistry · Legacy
          </motion.span>
        </div>
      </div>
    </section>
  );
}
