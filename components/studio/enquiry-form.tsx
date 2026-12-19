"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { motion, AnimatePresence } from "framer-motion";

type Variant = "dark" | "light";

type Props = {
  eyebrow?: string;
  title: string;
  intro?: string;
  submitLabel?: string;
  source?: string;
  subjectOptions?: string[];
  variant?: Variant;
};

// Enquiry form — used by Bespoke Commissions + Contact.
//
// Layout mirrors the Le Cercle form: a left-column introduction (heading,
// eyebrow, short invitation) and a right-column stacked form with plain
// labels sitting above each field. No framed card, no corner ornaments,
// no Roman-numeral chapter markers — the sheet reads clean and quiet.
export function EnquiryForm({
  eyebrow = "Write to the Studio",
  title,
  intro,
  submitLabel = "Send enquiry",
  source = "enquiry",
  subjectOptions,
  variant = "dark"
}: Props) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  const isLight = variant === "light";

  return (
    <section
      className={clsx(
        "relative",
        isLight ? "bg-white text-ink" : "bg-ink text-chalk"
      )}
      aria-labelledby="enquiry-form-heading"
    >
      <div className="mx-auto max-w-[1400px] px-6 pt-20 pb-20 md:px-10 md:pt-[8rem] md:pb-28">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-12 lg:gap-20">
          {/* ── Left column — invitation ─────────────────────────── */}
          <aside className="md:col-span-5 md:sticky md:top-32 md:self-start lg:col-span-4">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className={clsx(
                "mb-6 text-[10px] uppercase tracking-[0.32em]",
                isLight ? "text-ink/55" : "text-chalk/60"
              )}
            >
              {eyebrow}
            </motion.p>
            <motion.h2
              id="enquiry-form-heading"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 1.1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(2rem,3.75vw,3.25rem)] font-semibold uppercase leading-[1.05] tracking-[0.02em]"
            >
              {title}
            </motion.h2>
            {intro && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-15% 0px" }}
                transition={{ duration: 1.2, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className={clsx(
                  "mt-8 text-[14px] leading-[1.85] md:text-[14.5px]",
                  isLight ? "text-ink/65" : "text-chalk/70"
                )}
              >
                {intro}
              </motion.p>
            )}
          </aside>

          {/* ── Right column — form (or acknowledgement) ─────────── */}
          <div className="md:col-span-7 lg:col-span-7 lg:col-start-6">
            <div className="mx-auto w-full max-w-xl md:mx-0">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="thanks"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-center text-center"
                  >
                    <p
                      className={clsx(
                        "text-[10px] uppercase tracking-[0.32em]",
                        isLight ? "text-ink/55" : "text-chalk/55"
                      )}
                    >
                      Received
                    </p>
                    <span
                      aria-hidden
                      className={clsx(
                        "my-8 block h-px w-14 md:w-20",
                        isLight ? "bg-ink/35" : "bg-chalk/40"
                      )}
                    />
                    <p
                      className={clsx(
                        "max-w-md font-display text-[clamp(1.25rem,1.8vw,1.75rem)] font-light italic leading-[1.4]",
                        isLight ? "text-ink" : "text-chalk"
                      )}
                    >
                      Thank you. The studio will write back within two working days.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className={clsx(
                        "mt-10 text-[10px] uppercase tracking-[0.32em] underline underline-offset-[6px] transition-colors",
                        isLight
                          ? "text-ink/60 decoration-ink/30 hover:text-ink hover:decoration-ink/60"
                          : "text-chalk/60 decoration-chalk/30 hover:text-chalk hover:decoration-chalk/60"
                      )}
                    >
                      Send another note
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col gap-10"
                  >
                    <input type="hidden" name="source" value={source} />

                    <Field label="Full name" htmlFor="enquiry-name" isLight={isLight}>
                      <TextInput
                        id="enquiry-name"
                        name="name"
                        placeholder="Your name"
                        required
                        isLight={isLight}
                      />
                    </Field>

                    <Field label="Email address" htmlFor="enquiry-email" isLight={isLight}>
                      <TextInput
                        id="enquiry-email"
                        name="email"
                        type="email"
                        placeholder="Your email address"
                        required
                        isLight={isLight}
                      />
                    </Field>

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-6">
                      <Field
                        label="Telephone (optional)"
                        htmlFor="enquiry-phone"
                        isLight={isLight}
                      >
                        <TextInput
                          id="enquiry-phone"
                          name="phone"
                          type="tel"
                          placeholder="With country code"
                          isLight={isLight}
                        />
                      </Field>

                      <Field label="Subject" htmlFor="enquiry-subject" isLight={isLight}>
                        {subjectOptions ? (
                          <SelectInput
                            id="enquiry-subject"
                            name="subject"
                            options={subjectOptions}
                            placeholder="Select a subject"
                            required
                            isLight={isLight}
                          />
                        ) : (
                          <TextInput
                            id="enquiry-subject"
                            name="subject"
                            placeholder="What may we help with"
                            required
                            isLight={isLight}
                          />
                        )}
                      </Field>
                    </div>

                    <Field
                      label="Write a few lines"
                      htmlFor="enquiry-message"
                      isLight={isLight}
                    >
                      <textarea
                        id="enquiry-message"
                        name="message"
                        rows={6}
                        required
                        placeholder="Tell the studio what brings you here."
                        className={clsx(
                          "w-full resize-none rounded-[6px] border bg-transparent px-5 py-4 text-[14px] leading-[1.7] outline-none transition-colors duration-500",
                          isLight
                            ? "border-ink/25 text-ink placeholder:text-ink/40 focus:border-ink/70"
                            : "border-chalk/25 text-chalk placeholder:text-chalk/40 focus:border-chalk/70"
                        )}
                      />
                    </Field>

                    <div className="mt-4 flex flex-col items-center gap-6">
                      <button
                        type="submit"
                        className={clsx(
                          "w-full border px-10 py-5 text-[11px] font-semibold uppercase tracking-[0.32em] transition-colors duration-500 ease-silk",
                          isLight
                            ? "border-ink text-ink hover:bg-ink hover:text-chalk"
                            : "border-chalk text-chalk hover:bg-chalk hover:text-ink"
                        )}
                      >
                        {submitLabel}
                      </button>
                      <p
                        className={clsx(
                          "text-[11px] italic leading-[1.7]",
                          isLight ? "text-ink/55" : "text-chalk/55"
                        )}
                      >
                        The studio replies within two working days.
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Form primitives ────────────────────────────────────────────────────

function Field({
  label,
  htmlFor,
  isLight,
  children
}: {
  label: string;
  htmlFor: string;
  isLight: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4">
      <label
        htmlFor={htmlFor}
        className={clsx(
          "text-[13px] font-medium tracking-[0.02em] md:text-[14px]",
          isLight ? "text-ink" : "text-chalk"
        )}
      >
        {label}
      </label>
      {children}
    </div>
  );
}

function TextInput({
  id,
  name,
  type = "text",
  placeholder,
  required = false,
  isLight
}: {
  id: string;
  name: string;
  type?: string;
  placeholder: string;
  required?: boolean;
  isLight: boolean;
}) {
  return (
    <input
      id={id}
      name={name}
      type={type}
      required={required}
      placeholder={placeholder}
      autoComplete="off"
      className={clsx(
        "w-full rounded-[6px] border bg-transparent px-5 py-4 text-[14px] tracking-[0.015em] outline-none transition-colors duration-500",
        isLight
          ? "border-ink/25 text-ink placeholder:text-ink/40 focus:border-ink/70"
          : "border-chalk/25 text-chalk placeholder:text-chalk/40 focus:border-chalk/70"
      )}
    />
  );
}

// Custom dropdown — replaces the native <select> which can't be styled on
// Windows/Chrome to match the brand (default is flat dark grey with blue
// focus). We render a hidden native input so the form submission still
// carries the selected value, and the visible trigger + panel are
// fully styled.
function SelectInput({
  id,
  name,
  options,
  placeholder,
  required = false,
  isLight
}: {
  id: string;
  name: string;
  options: string[];
  placeholder: string;
  required?: boolean;
  isLight: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close the panel on outside click
  useEffect(() => {
    if (!open) return;
    function onDocClick(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [open]);

  function pick(opt: string) {
    setValue(opt);
    setOpen(false);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLButtonElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        return;
      }
      setActiveIndex((i) => (i + 1) % options.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        return;
      }
      setActiveIndex((i) => (i - 1 + options.length) % options.length);
    } else if (e.key === "Enter" || e.key === " ") {
      if (open) {
        e.preventDefault();
        pick(options[activeIndex]);
      }
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  return (
    <div ref={containerRef} className="relative">
      {/* Hidden native input so the form submits the selected value */}
      <input type="hidden" name={name} value={value} required={required} />

      <button
        id={id}
        type="button"
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={clsx(
          "flex w-full items-center justify-between rounded-[6px] border bg-transparent px-5 py-4 text-left text-[14px] tracking-[0.015em] outline-none transition-colors duration-500",
          isLight
            ? "border-ink/25 text-ink focus:border-ink/70"
            : "border-chalk/25 text-chalk focus:border-chalk/70",
          !value &&
            (isLight ? "text-ink/40" : "text-chalk/40")
        )}
      >
        <span className="truncate">{value || placeholder}</span>
        <motion.svg
          viewBox="0 0 20 20"
          width="12"
          height="12"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className={clsx(
            "ml-3 shrink-0",
            isLight ? "text-ink/55" : "text-chalk/55"
          )}
        >
          <path d="M5 7l5 5 5-5" />
        </motion.svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className={clsx(
              "absolute left-0 right-0 top-full z-40 mt-2 overflow-hidden rounded-[6px] border shadow-[0_18px_48px_-20px_rgba(0,0,0,0.5)]",
              isLight
                ? "border-ink/15 bg-white"
                : "border-chalk/20 bg-ink"
            )}
          >
            {options.map((opt, i) => {
              const isActive = i === activeIndex;
              const isSelected = opt === value;
              return (
                <li key={opt} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(i)}
                    onClick={() => pick(opt)}
                    className={clsx(
                      "block w-full px-5 py-3 text-left text-[13.5px] tracking-[0.015em] transition-colors",
                      isLight
                        ? isActive
                          ? "bg-ink/5 text-ink"
                          : "text-ink/80"
                        : isActive
                          ? "bg-chalk/10 text-chalk"
                          : "text-chalk/80",
                      isSelected &&
                        (isLight ? "font-medium text-ink" : "font-medium text-chalk")
                    )}
                  >
                    {opt}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
