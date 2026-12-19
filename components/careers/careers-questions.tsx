"use client";

import Link from "next/link";
import { motion } from "framer-motion";

type Q = {
  question: string;
  answer: React.ReactNode;
};

// Four questions, laid out in a 2×2 editorial grid. Order matters —
// the first two set up the process, the second two set the sensibility.
const QUESTIONS_TOP: Q[] = [
  {
    question: "What is the application process?",
    answer: (
      <>
        <p className="mb-4">
          Browse the open positions below, read the brief, and write to{" "}
          <a
            href="mailto:careers@theluxeversion.com"
            className="underline underline-offset-[5px] decoration-chalk/35 transition-colors hover:text-chalk hover:decoration-chalk/80"
          >
            careers@theluxeversion.com
          </a>{" "}
          with a short note on who you are, what you make, and why this
          house.
        </p>
        <p>
          Nothing jumping out today? Write anyway. We keep notes on file
          and return to them when a role opens that matches.
        </p>
      </>
    )
  },
  {
    question: "What happens next?",
    answer: (
      <>
        <p className="mb-4">
          Someone from the house reads every note within two working
          days. If what you wrote resonates, we write back to schedule
          a first conversation — not a formal interview, a long cup of
          coffee at the studio or on video.
        </p>
        <p>
          A second round follows only if both sides want it. Decisions
          are made by the two founding members of the house, together,
          and we write back with the outcome within a week.
        </p>
      </>
    )
  }
];

const QUESTIONS_BOTTOM: Q[] = [
  {
    question: "What is the house looking for throughout the recruitment process?",
    answer: (
      <>
        <p className="mb-4">
          Taste, patience, a point of view, and the willingness to let
          the work set its own pace. Specific skills can be taught; a
          sensibility can only be shown.
        </p>
        <p>
          We care less about the roles on your CV and more about the
          attention you have paid to the things you have cared about.
          Bring us one project you are proud of — we will talk about
          that.
        </p>
      </>
    )
  },
  {
    question: "Where can I learn more about the house?",
    answer: (
      <>
        <p className="mb-4">
          Start with{" "}
          <Link
            href="/house"
            className="underline underline-offset-[5px] decoration-chalk/35 transition-colors hover:text-chalk hover:decoration-chalk/80"
          >
            The House
          </Link>{" "}
          — the short origin story and the pillars we work by. Then{" "}
          <Link
            href="/the-studio"
            className="underline underline-offset-[5px] decoration-chalk/35 transition-colors hover:text-chalk hover:decoration-chalk/80"
          >
            The Studio
          </Link>{" "}
          for the rooms and the rhythm of a working day.
        </p>
        <p>
          The best introduction is a piece: spend a quiet moment with{" "}
          <Link
            href="/the-signature"
            className="underline underline-offset-[5px] decoration-chalk/35 transition-colors hover:text-chalk hover:decoration-chalk/80"
          >
            The Signature
          </Link>{" "}
          — the X emblem, the mark that threads through everything the
          house makes.
        </p>
      </>
    )
  }
];

// Chanel "COMMON QUESTIONS" vocabulary — big centred display title,
// hairline underline, then a 2×2 editorial grid of question / answer
// pairs with a centred SEE JOBS pill between the two rows.
export function CareersQuestions() {
  return (
    <section
      id="open-positions"
      className="relative bg-ink py-28 text-chalk md:py-36"
      aria-labelledby="careers-questions-heading"
    >
      <div className="mx-auto max-w-editorial px-6 md:px-14 lg:px-20">
        {/* ── Title ─────────────────────────────────────────── */}
        <motion.h2
          id="careers-questions-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center font-display text-[clamp(1.75rem,4vw,3.25rem)] font-light uppercase leading-[1.05] tracking-[0.04em] text-chalk"
        >
          Common Questions
        </motion.h2>
        <motion.span
          aria-hidden
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto my-10 block h-px w-16 bg-champagne md:my-14 md:w-24"
        />

        {/* ── Top row (2 Qs) ────────────────────────────────── */}
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-14 lg:gap-24">
          {QUESTIONS_TOP.map((q, i) => (
            <QuestionBlock key={q.question} q={q} delay={i * 0.12} />
          ))}
        </div>

        {/* ── Centred CTA ──────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="my-20 flex justify-center md:my-28"
        >
          <Link
            href="mailto:careers@theluxeversion.com"
            className="inline-flex items-center justify-center bg-chalk px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.36em] text-ink transition-colors duration-500 ease-silk hover:bg-champagne"
          >
            See Jobs
          </Link>
        </motion.div>

        {/* ── Bottom row (2 Qs) ────────────────────────────── */}
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-14 lg:gap-24">
          {QUESTIONS_BOTTOM.map((q, i) => (
            <QuestionBlock key={q.question} q={q} delay={i * 0.12} />
          ))}
        </div>
      </div>
    </section>
  );
}

function QuestionBlock({ q, delay }: { q: Q; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{
        duration: 1.1,
        delay,
        ease: [0.22, 1, 0.36, 1]
      }}
    >
      <h3 className="font-display text-[clamp(1rem,1.5vw,1.3rem)] font-semibold uppercase leading-[1.25] tracking-[0.03em] text-chalk [text-wrap:balance]">
        {q.question}
      </h3>
      <div className="mt-6 text-[13.5px] leading-[1.9] text-chalk/75 md:text-[14px]">
        {q.answer}
      </div>
    </motion.div>
  );
}
