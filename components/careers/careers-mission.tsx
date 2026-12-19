"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

// Split mission block — Chanel's "working at..." vocabulary. Left-side
// uppercase statement (display face, letter-spaced, several lines) with
// a SEE JOBS pill and a supporting paragraph beneath. Right-side full-
// bleed image bleeds to the right edge.
export function CareersMission() {
  return (
    <section
      className="relative bg-white text-ink"
      aria-labelledby="careers-mission-heading"
    >
      <div className="grid grid-cols-1 md:min-h-[88svh] md:grid-cols-12">
        {/* ── Left — statement + CTA ──────────────────────────── */}
        <div className="flex flex-col justify-center px-6 py-24 md:col-span-6 md:px-14 md:py-28 lg:px-20">
          <div className="mx-auto flex max-w-xl flex-col items-center text-center md:mx-0 md:items-start md:text-left">
            <motion.h2
              id="careers-mission-heading"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(1.5rem,2.4vw,2.25rem)] font-light uppercase leading-[1.25] tracking-[0.03em] text-ink [text-wrap:balance]"
            >
              The Luxe Version is an independent house that believes in
              quiet mastery, the dignity of slow craft, and pieces that
              outlive the rooms they are made for.
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{
                duration: 1,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1]
              }}
              className="mt-12 md:mt-14"
            >
              <Link
                href="#open-positions"
                className="inline-flex items-center justify-center bg-ink px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.36em] text-chalk transition-colors duration-500 ease-silk hover:bg-champagne hover:text-ink"
              >
                See Jobs
              </Link>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{
                duration: 1.1,
                delay: 0.35,
                ease: [0.22, 1, 0.36, 1]
              }}
              className="mt-12 max-w-md text-[13.5px] leading-[1.95] text-ink/70 md:mt-14 md:text-[14px]"
            >
              We hire for curiosity, patience, and a point of view. The
              craft can be learned if the sensibility is right. We grow
              by one or two people a year — and only when the work
              genuinely requires it.
            </motion.p>
          </div>
        </div>

        {/* ── Right — full-bleed image ────────────────────────── */}
        <motion.figure
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[60svh] w-full md:col-span-6 md:h-auto md:min-h-[88svh]"
        >
          <Image
            src="/images/banners/decorative-object.png"
            alt="The studio — a small working atelier."
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </motion.figure>
      </div>
    </section>
  );
}
