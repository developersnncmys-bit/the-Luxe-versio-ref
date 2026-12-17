import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Signature — The Luxe Version",
  description: "The Signature — coming soon."
};

// Placeholder page for The Signature — design + content to be defined later.
// Keep this file in place so the /the-signature route resolves and the nav
// link doesn't 404. Replace the inner content once the client brief lands.
export default function TheSignaturePage() {
  return (
    <section className="relative flex min-h-[100svh] w-full items-center justify-center bg-ink px-6 py-24 text-chalk md:px-14 md:py-32">
      <div className="mx-auto flex max-w-xl flex-col items-center text-center">
        <p className="text-[10px] uppercase tracking-[0.32em] text-chalk/55 md:text-[11px]">
          The Luxe Version
        </p>
        <span
          aria-hidden
          className="my-6 block h-px w-14 bg-chalk/40 md:my-8 md:w-20"
        />
        <h1 className="font-display text-[clamp(2rem,4.5vw,4rem)] font-light italic leading-[1.05] tracking-[-0.02em] text-chalk">
          The Signature
        </h1>
        <p className="mt-6 font-display text-[clamp(0.9375rem,1.1vw,1.0625rem)] font-light leading-[1.75] text-chalk/70 md:mt-8">
          A new chapter — coming soon.
        </p>
      </div>
    </section>
  );
}
