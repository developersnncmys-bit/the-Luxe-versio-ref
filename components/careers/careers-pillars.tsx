"use client";

import Link from "next/link";
import { motion } from "framer-motion";

type Pillar = {
  title: string;
  body: React.ReactNode;
};

const PILLARS: Pillar[] = [
  {
    title: "A House of Two Rooms",
    body: (
      <>
        <p className="mb-4">
          Two rooms above a bookshop in Bengaluru. One for the pieces as
          they come in from makers, one for writing, photography, and
          the small operations work that keeps the house running.
        </p>
        <ul className="flex flex-col gap-2 pl-5 [list-style-type:'·__']">
          <li>
            Protecting the first ninety days for new hires to understand
            the house before they are asked to build for it.
          </li>
          <li>
            Flexibility to shape the role around the métier, not the
            other way around.
          </li>
        </ul>
      </>
    )
  },
  {
    title: "A Share in Every Piece",
    body: (
      <>
        <p className="mb-4">
          Every member of the house holds a share in every piece sold
          during their tenure. The arithmetic is simple, the
          accounting transparent, the quarterly distribution a
          celebration rather than a line in a spreadsheet.
        </p>
        <p>
          Beyond the share: health cover for you and your immediate
          family, four weeks of annual leave, and studio closures
          around major festivals. Compensation is reviewed yearly
          against the market and against the growth the house has
          seen with your hand in it.
        </p>
      </>
    )
  },
  {
    title: "The Work That Informs the Work",
    body: (
      <>
        <p className="mb-4">
          An annual budget for the writing, the exhibitions, and the
          residencies that inform your work. A trip to a glass-blowing
          atelier in Prague. A ten-day residency with a ceramicist in
          Kyoto. A quiet week at a library reading nothing but
          catalogues of a maker you admire.
        </p>
        <p>
          The house believes that pieces come from attention, and
          attention needs feeding. We expect the rest of your work to
          be stronger for the time you take away from it.
        </p>
      </>
    )
  }
];

// Three-column pillars — Chanel Careers vocabulary. Each column leads
// with an uppercase display-face title, a body paragraph, and the shared
// SEE JOBS CTA sits beneath the trio.
export function CareersPillars() {
  return (
    <section className="relative bg-white py-28 text-ink md:py-36">
      <div className="mx-auto max-w-editorial px-6 md:px-14 lg:px-20">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-3 md:gap-12 lg:gap-16">
          {PILLARS.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{
                duration: 1.1,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1]
              }}
              className="flex flex-col"
            >
              <h3 className="font-display text-[clamp(1.1rem,1.6vw,1.375rem)] font-semibold uppercase leading-[1.2] tracking-[0.03em] text-ink">
                {pillar.title}
              </h3>
              <span
                aria-hidden
                className="my-7 block h-px w-12 bg-ink/40 md:my-9 md:w-16"
              />
              <div className="text-[13.5px] leading-[1.85] text-ink/75 md:text-[14px]">
                {pillar.body}
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Centred CTA under the trio ──────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 flex justify-center md:mt-28"
        >
          <Link
            href="#open-positions"
            className="inline-flex items-center justify-center bg-ink px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.36em] text-chalk transition-colors duration-500 ease-silk hover:bg-champagne hover:text-ink"
          >
            See Jobs
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
