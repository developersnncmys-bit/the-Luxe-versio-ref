"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ASSOCIATIONS = [
  "Collector / Patron",
  "Architect / Interior Designer",
  "Artist / Creative Practitioner",
  "Art & Design Enthusiast",
  "Other"
];

const AFFINITIES = [
  "Conversations with the Founder",
  "Private Previews",
  "The Collector's Dialogue",
  "Artisanal Encounters",
  "Design Conversations",
  "Private Invitations",
  "Conversations with the House"
];

// Minimal subset — the house-side registration is UI-only for now. When the
// backend lands, extend as needed and swap the setTimeout for a POST.
const COUNTRIES = [
  "India",
  "United Kingdom",
  "United States",
  "France",
  "Italy",
  "United Arab Emirates",
  "Singapore",
  "Switzerland",
  "Hong Kong",
  "Other"
];

type FormState = {
  fullName: string;
  email: string;
  country: string;
  city: string;
  association: string;
  affinities: string[];
  bio: string;
  consent: boolean;
};

const INITIAL: FormState = {
  fullName: "",
  email: "",
  country: "",
  city: "",
  association: "",
  affinities: [],
  bio: "",
  consent: false
};

export function LeCercleForm() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [submitted, setSubmitted] = useState(false);

  const toggleAffinity = (value: string) => {
    setForm((prev) => ({
      ...prev,
      affinities: prev.affinities.includes(value)
        ? prev.affinities.filter((v) => v !== value)
        : [...prev.affinities, value]
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // UI-only submission — the house will wire a real endpoint later.
    setSubmitted(true);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <section
      id="form"
      className="relative bg-ink text-chalk scroll-mt-24"
      aria-labelledby="le-cercle-form-heading"
    >
      <div className="mx-auto max-w-[1400px] px-6 pt-16 pb-16 md:px-10 md:pt-28 md:pb-20">
        {/* Two-column layout mirroring Chanel's Contact Us page: the
            invitation text sits fixed on the left (pushed toward the page
            edge) while the form scrolls on the right. Collapses to a single
            stacked column below md. */}
        <div className="grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-12 lg:gap-20">
          {/* ── Left column — sticky registration note ───────────────
              Introduces the act of filling the form itself. The broader
              invitation ("Le Cercle · An invitation to belong") already
              lives in the hero; repeating it here would double up. This
              column instead holds a quiet promise about discretion so
              the form feels cared-for rather than transactional. */}
          <aside className="md:col-span-5 md:sticky md:top-32 md:self-start lg:col-span-4">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 text-[10px] uppercase tracking-[0.32em] text-chalk/60"
            >
              An Introduction
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 1.1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(2rem,3.75vw,3.25rem)] font-semibold uppercase leading-[1.05] tracking-[0.02em]"
            >
              Known to the House
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 font-display text-[clamp(1rem,1.25vw,1.2rem)] font-light italic leading-[1.6] text-chalk/85"
            >
              A few words, offered freely.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 text-[14px] leading-[1.85] text-chalk/70 md:text-[14.5px]"
            >
              That the House may recognise you in return. Each note is read
              by hand and held in confidence — nothing is shared, nothing is
              sold.
            </motion.p>
          </aside>

          {/* ── Right column — form (or acknowledgement) ─────────── */}
          <div className="md:col-span-7 lg:col-span-7 lg:col-start-6">
        <div className="mx-auto w-full max-w-xl md:mx-0">
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center text-center"
            >
              <p className="text-[10px] uppercase tracking-[0.32em] text-chalk/55">
                Welcome
              </p>
              <span
                aria-hidden
                className="my-8 block h-px w-14 bg-chalk/40 md:w-20"
              />
              <h2
                id="le-cercle-form-heading"
                className="font-display text-[clamp(1.5rem,2.75vw,2.25rem)] font-semibold uppercase leading-[1.15] tracking-[0.08em]"
              >
                Bienvenue au Cercle
              </h2>
              <p className="mt-10 text-[15px] leading-[1.9] text-chalk/80 md:text-[16px]">
                Welcome to the world of THE LUXE VERSION.
              </p>
              <p className="mt-6 text-[15px] leading-[1.9] text-chalk/80 md:text-[16px]">
                We look forward to sharing with you a world of artistic
                discoveries, intimate conversations and distinguished
                experiences.
              </p>
              <p className="mt-12 text-[11px] uppercase leading-[1.9] tracking-[0.28em] text-chalk md:text-[12px]">
                The House looks forward to knowing you.
              </p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-9"
            >
              <h2
                id="le-cercle-form-heading"
                className="sr-only"
              >
                Join Le Cercle
              </h2>

              {/* ── Identity ───────────────────────────────────────── */}
              <Field label="Full name" htmlFor="le-cercle-name">
                <TextInput
                  id="le-cercle-name"
                  value={form.fullName}
                  onChange={(v) => setForm((p) => ({ ...p, fullName: v }))}
                  placeholder="Your name"
                  required
                />
              </Field>

              <Field label="Email address" htmlFor="le-cercle-email">
                <TextInput
                  id="le-cercle-email"
                  type="email"
                  value={form.email}
                  onChange={(v) => setForm((p) => ({ ...p, email: v }))}
                  placeholder="Your email address"
                  required
                />
              </Field>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-5">
                <Field label="Country of residence" htmlFor="le-cercle-country">
                  <SelectInput
                    id="le-cercle-country"
                    value={form.country}
                    onChange={(v) => setForm((p) => ({ ...p, country: v }))}
                    options={COUNTRIES}
                    placeholder="Country"
                    required
                  />
                </Field>

                <Field label="City" htmlFor="le-cercle-city">
                  <TextInput
                    id="le-cercle-city"
                    value={form.city}
                    onChange={(v) => setForm((p) => ({ ...p, city: v }))}
                    placeholder="City"
                    required
                  />
                </Field>
              </div>

              {/* ── Association ────────────────────────────────────── */}
              <fieldset className="flex flex-col gap-5">
                <legend className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-chalk md:text-[11.5px]">
                  Your association with the world of design
                </legend>
                <div className="flex flex-col gap-3.5">
                  {ASSOCIATIONS.map((option) => (
                    <RadioRow
                      key={option}
                      name="le-cercle-association"
                      value={option}
                      checked={form.association === option}
                      onChange={() =>
                        setForm((p) => ({ ...p, association: option }))
                      }
                    />
                  ))}
                </div>
              </fieldset>

              {/* ── Affinities (multi-select) ──────────────────────── */}
              <fieldset className="flex flex-col gap-4 border-t border-chalk/15 pt-9">
                <div>
                  <legend className="text-[11px] font-semibold uppercase tracking-[0.24em] text-chalk md:text-[11.5px]">
                    Discover your affinities
                  </legend>
                  <p className="mt-2 text-[13px] leading-[1.7] text-chalk/65">
                    Select the experiences that resonate with you.
                  </p>
                </div>
                <div className="flex flex-col gap-3.5">
                  {AFFINITIES.map((option) => (
                    <CheckboxRow
                      key={option}
                      value={option}
                      checked={form.affinities.includes(option)}
                      onChange={() => toggleAffinity(option)}
                    />
                  ))}
                </div>
              </fieldset>

              {/* ── Bio ───────────────────────────────────────────── */}
              <Field label="A little about yourself (optional)" htmlFor="le-cercle-bio">
                <textarea
                  id="le-cercle-bio"
                  rows={4}
                  value={form.bio}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, bio: e.target.value }))
                  }
                  placeholder="We would be delighted to discover what draws you to the world of art and design."
                  className="w-full resize-none rounded-[6px] border border-chalk/25 bg-transparent px-5 py-4 text-[14px] leading-[1.7] text-chalk placeholder:text-chalk/40 outline-none transition-colors duration-500 focus:border-chalk/70"
                />
              </Field>

              {/* ── Consent ───────────────────────────────────────── */}
              <CheckboxRow
                value="I wish to receive communications and private invitations from THE LUXE VERSION."
                checked={form.consent}
                onChange={() =>
                  setForm((p) => ({ ...p, consent: !p.consent }))
                }
                emphasized
              />

              {/* ── Submit ────────────────────────────────────────── */}
              <div className="mt-2 flex flex-col items-center gap-5">
                <button
                  type="submit"
                  className="w-full border border-chalk px-10 py-5 text-[11px] font-semibold uppercase tracking-[0.32em] text-chalk transition-colors duration-500 ease-silk hover:bg-chalk hover:text-ink"
                >
                  Join Le Cercle
                </button>
                <p className="text-[11px] italic leading-[1.7] text-chalk/55">
                  Your privacy is respected by the House.
                </p>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
        </div>
          </div>
        </div>

        {/* Wordmark footer — always present under the split */}
        <div className="mt-14 flex flex-col items-center border-t border-chalk/15 pt-10 text-center md:mt-20 md:pt-12">
          <p className="font-display text-[clamp(1rem,1.5vw,1.25rem)] font-semibold uppercase tracking-[0.18em] text-chalk">
            The Luxe Version
          </p>
          <p className="mt-4 text-[10px] uppercase tracking-[0.32em] text-chalk/55 md:text-[11px]">
            Artistry · Intention · Legacy
          </p>
        </div>
      </div>
    </section>
  );
}

// ── Form primitives ────────────────────────────────────────────────────

function Field({
  label,
  htmlFor,
  children
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2.5">
      <label
        htmlFor={htmlFor}
        className="text-[11px] font-semibold uppercase tracking-[0.24em] text-chalk md:text-[11.5px]"
      >
        {label}
      </label>
      {children}
    </div>
  );
}

function TextInput({
  id,
  type = "text",
  value,
  onChange,
  placeholder,
  required
}: {
  id: string;
  type?: "text" | "email";
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <input
      id={id}
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      required={required}
      autoComplete="off"
      className="w-full rounded-full border border-chalk/25 bg-transparent px-6 py-4 text-[14px] text-chalk placeholder:text-chalk/40 outline-none transition-colors duration-500 focus:border-chalk/70"
    />
  );
}

function SelectInput({
  id,
  value,
  onChange,
  options,
  placeholder,
  required
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  placeholder: string;
  required?: boolean;
}) {
  return (
    <div className="relative">
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full appearance-none rounded-full border border-chalk/25 bg-transparent px-6 py-4 pr-12 text-[14px] text-chalk outline-none transition-colors duration-500 focus:border-chalk/70"
      >
        <option value="" disabled className="bg-ink text-chalk">
          {placeholder}
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt} className="bg-ink text-chalk">
            {opt}
          </option>
        ))}
      </select>
      <span
        aria-hidden
        className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 text-[10px] text-chalk/50"
      >
        ▾
      </span>
    </div>
  );
}

function RadioRow({
  name,
  value,
  checked,
  onChange
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="group flex cursor-pointer items-center gap-4 text-[14px] leading-[1.6] text-chalk/85 transition-colors duration-500 hover:text-chalk md:text-[15px]">
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      <span
        aria-hidden
        className={`relative flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border border-chalk/40 transition-colors duration-500 group-hover:border-chalk/70 ${
          checked ? "border-chalk" : ""
        }`}
      >
        {checked && (
          <span className="h-[8px] w-[8px] rounded-full bg-chalk" />
        )}
      </span>
      {value}
    </label>
  );
}

function CheckboxRow({
  value,
  checked,
  onChange,
  emphasized
}: {
  value: string;
  checked: boolean;
  onChange: () => void;
  emphasized?: boolean;
}) {
  return (
    <label
      className={`group flex cursor-pointer items-start gap-4 leading-[1.6] transition-colors duration-500 hover:text-chalk ${
        emphasized
          ? "text-[13px] uppercase tracking-[0.08em] text-chalk/75 md:text-[13.5px]"
          : "text-[14px] text-chalk/85 md:text-[15px]"
      }`}
    >
      <input
        type="checkbox"
        value={value}
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      <span
        aria-hidden
        className={`relative mt-[3px] flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border border-chalk/40 transition-colors duration-500 group-hover:border-chalk/70 ${
          checked ? "border-chalk" : ""
        }`}
      >
        {checked && (
          <span className="h-[8px] w-[8px] rounded-full bg-chalk" />
        )}
      </span>
      <span>{value}</span>
    </label>
  );
}
