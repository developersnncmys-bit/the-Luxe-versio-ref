"use client";

import Link from "next/link";
import { useState } from "react";
import clsx from "clsx";
import { motion, AnimatePresence } from "framer-motion";

export type AccordionItem = {
  id: string;
  title: string; // e.g. "1. PRIVACY" or "PREFACE"
  body: React.ReactNode;
};

export type LegalSection = {
  id: string; // anchor id, used by sidebar link
  title: string; // e.g. "LEGAL STATEMENT"
  items: AccordionItem[];
};

export type SidebarLink = {
  id: string; // matches a section id if internal, or a route
  label: string;
  href?: string; // optional: use for external routes (e.g. /privacy); otherwise scroll to #id
  active?: boolean; // marks the current page for emphasis in the sidebar
};

// Chanel Legal Statement-style layout:
//   Left:  sticky sidebar with chevron links (sections + related policy pages)
//   Right: big uppercase section titles with thick underline, each followed by
//          an accordion of expandable items (chevron down/up; thin hairline
//          between rows). Clicking a sidebar link scroll-jumps to its anchor
//          or navigates to a related policy page.
//
// Light theme — white background with ink-coloured text — matching Chanel's
// legal pages. Shared across /terms, /privacy, /cancellation so the five
// policy pages feel like chapters of one legal volume.
export function LegalStatementLayout({
  pageTitle,
  sidebar,
  sections
}: {
  pageTitle: string;
  sidebar: SidebarLink[];
  sections: LegalSection[];
}) {
  return (
    <>
    <section className="relative bg-white pb-32 pt-40 text-ink md:pb-40 md:pt-52">
      <div className="mx-auto max-w-editorial px-6 md:px-14 lg:px-20">
        {/* ── Page title ─────────────────────────────────────────── */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 font-display text-[clamp(1.5rem,3.5vw,3rem)] font-light uppercase leading-[1.05] tracking-[0.03em] text-ink md:mb-20"
        >
          {pageTitle}
        </motion.h1>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
          {/* ── Sidebar ────────────────────────────────────────── */}
          <aside className="md:col-span-3 md:col-start-1">
            <nav
              aria-label="Legal sections"
              className="md:sticky md:top-28 flex flex-col gap-5"
            >
              {sidebar.map((link) => {
                const linkClass = clsx(
                  "group flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] transition-colors md:text-[12px]",
                  link.active
                    ? "text-ink"
                    : "text-ink/75 hover:text-ink"
                );
                return link.href ? (
                  <Link
                    key={link.id}
                    href={link.href}
                    aria-current={link.active ? "page" : undefined}
                    className={linkClass}
                  >
                    <ChevronRight className="shrink-0 text-ink/70 transition-transform duration-500 group-hover:translate-x-0.5" />
                    <span>{link.label}</span>
                  </Link>
                ) : (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    aria-current={link.active ? "page" : undefined}
                    className={linkClass}
                  >
                    <ChevronRight className="shrink-0 text-ink/70 transition-transform duration-500 group-hover:translate-x-0.5" />
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </nav>
          </aside>

          {/* ── Right-hand sections ─────────────────────────────── */}
          <div className="md:col-span-9 md:col-start-4 space-y-24 md:space-y-28">
            {sections.map((section) => (
              <SectionBlock key={section.id} section={section} />
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Transition strip to the dark footer. The site's footer has a
        ~pt-16/pt-24 of bg-ink above the parallax CLIENT CARE strip —
        which reads as a hard "black peak" when the page above is white.
        This gradient smoothly fades white → ink so the hand-off between
        the legal content and the footer looks intentional, not jarring. */}
    <div
      aria-hidden
      className="h-20 w-full bg-gradient-to-b from-white to-ink md:h-28"
    />
    </>
  );
}

// ── Section block ──────────────────────────────────────────────────────
// Big uppercase section title with thick bottom rule, followed by an
// accordion list of expandable items.
function SectionBlock({ section }: { section: LegalSection }) {
  return (
    <div id={section.id} className="scroll-mt-28">
      <h2 className="font-display text-[clamp(1.25rem,2.4vw,1.875rem)] font-light uppercase leading-[1.15] tracking-[0.03em] text-ink">
        {section.title}
      </h2>
      <div
        aria-hidden
        className="mt-5 h-[2px] w-full bg-ink md:mt-6"
      />
      <ul className="mt-4 divide-y divide-ink/15">
        {section.items.map((item) => (
          <AccordionRow key={item.id} item={item} />
        ))}
      </ul>
    </div>
  );
}

// ── Accordion row ─────────────────────────────────────────────────────
function AccordionRow({ item }: { item: AccordionItem }) {
  const [open, setOpen] = useState(false);
  const panelId = `panel-${item.id}`;
  const buttonId = `btn-${item.id}`;

  return (
    <li>
      <button
        id={buttonId}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-controls={panelId}
        aria-expanded={open}
        className="group flex w-full items-center justify-between gap-6 py-5 text-left text-[12px] uppercase tracking-[0.18em] text-ink transition-colors hover:text-ink md:py-6 md:text-[13px]"
      >
        <span className="font-display font-light">{item.title}</span>
        <ChevronDown
          className={clsx(
            "shrink-0 text-ink/80 transition-transform duration-500 ease-silk",
            open ? "rotate-180" : "rotate-0"
          )}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="panel"
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              height: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
            }}
            className="overflow-hidden"
          >
            <div className="pb-8 pr-4 text-[14px] leading-[1.9] text-ink/75 md:pb-10 md:text-[15px]">
              {item.body}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

// Icons ─────────────────────────────────────────────────────────────────
function ChevronRight({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      width="10"
      height="10"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="M7 4l6 6-6 6" />
    </svg>
  );
}

function ChevronDown({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      width="12"
      height="12"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="M4 7l6 6 6-6" />
    </svg>
  );
}
