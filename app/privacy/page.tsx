import type { Metadata } from "next";
import {
  LegalStatementLayout,
  type LegalSection
} from "@/components/legal/legal-statement-layout";
import { buildLegalSidebar } from "@/components/legal/legal-sidebar";

export const metadata: Metadata = {
  title: "Privacy Policy — The Luxe Version",
  description:
    "What data the house holds, why it is held, who it is shared with, and the choices you have over it."
};

const SIDEBAR = buildLegalSidebar("privacy-policy");

// Privacy Policy — single section with accordion items, matching the
// layout used across the other legal pages.
const SECTIONS: LegalSection[] = [
  {
    id: "privacy-policy",
    title: "Privacy Policy",
    items: [
      {
        id: "preface",
        title: "Preface",
        body: (
          <>
            <p className="mb-4 last:mb-0">
              The short version: we collect what a conversation with a
              buyer requires, and nothing beyond it. The long version
              follows.
            </p>
            <p>
              This policy sets out what personal data we hold, why we
              hold it, who we share it with, and the rights you have over
              it. It is written in plain English because privacy should
              not require a specialist to read.
            </p>
          </>
        )
      },
      {
        id: "what-we-collect",
        title: "1. What We Collect",
        body: (
          <>
            <p className="mb-4">
              When you buy a piece, visit the studio, or write to us, we
              hold the details needed to serve that interaction: your
              name, delivery address, email, telephone, and the record of
              pieces you have ordered or asked about.
            </p>
            <ul className="flex flex-col gap-3">
              {[
                "Account details — email, name, phone, saved addresses.",
                "Order history — pieces purchased, prices paid, dispatch and delivery records.",
                "Correspondence — notes you have sent to the studio and our responses.",
                "Technical signals — IP address, device and browser type, pages viewed on this site, used only in aggregate to understand how the site is read."
              ].map((b) => (
                <li key={b} className="flex gap-3">
                  <span
                    aria-hidden
                    className="mt-[0.7em] inline-block h-px w-4 shrink-0 bg-ink/50"
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </>
        )
      },
      {
        id: "why-we-hold-it",
        title: "2. Why We Hold It",
        body: (
          <p>
            To process the sale, deliver the piece, honour returns and
            restoration over the life of the object, and — only where you
            have asked us to — to write to you about new work from the
            house.
          </p>
        )
      },
      {
        id: "who-sees-it",
        title: "3. Who Sees It",
        body: (
          <>
            <p className="mb-4 last:mb-0">
              A small number of carefully chosen partners whose work is
              essential to the sale: the payment gateway, the shipping
              carrier, our tax accountants, and the makers themselves
              when a bespoke commission involves them.
            </p>
            <p>
              We never sell your details. We do not share them with
              advertisers. We do not pass them to any third party for
              marketing use.
            </p>
          </>
        )
      },
      {
        id: "how-long-we-keep-it",
        title: "4. How Long We Keep It",
        body: (
          <p>
            Order and tax records are kept for seven years as required
            by Indian financial law. Marketing consent is kept for as
            long as you wish it to be — withdraw it at any time, and we
            remove you from the list within three working days.
            Correspondence is retained for the active life of the pieces
            you have bought, so that restoration remains possible.
          </p>
        )
      },
      {
        id: "your-rights",
        title: "5. Your Rights",
        body: (
          <ul className="flex flex-col gap-3">
            {[
              "Ask us for a copy of everything we hold on you.",
              "Correct anything that is wrong.",
              "Ask us to delete your details — subject to the seven-year legal retention on tax records.",
              "Withdraw marketing consent at any time."
            ].map((b) => (
              <li key={b} className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-[0.7em] inline-block h-px w-4 shrink-0 bg-ink/50"
                />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        )
      },
      {
        id: "cookies",
        title: "6. Cookies",
        body: (
          <p>
            This site uses the minimum cookies required to run — a
            session cookie for the cart, and anonymous analytics to
            understand how the site is read. No advertising cookies. No
            cross-site tracking.
          </p>
        )
      },
      {
        id: "writing-to-us",
        title: "7. Writing to Us",
        body: (
          <p>
            For any request about the data we hold on you, write to{" "}
            <a
              href="mailto:privacy@theluxeversion.com"
              className="underline underline-offset-4 decoration-ink/40 hover:decoration-ink/80"
            >
              privacy@theluxeversion.com
            </a>
            . We respond within ten working days as required by law, and
            usually much sooner.
          </p>
        )
      }
    ]
  }
];

export default function PrivacyPage() {
  return (
    <LegalStatementLayout
      pageTitle="Privacy Policy"
      sidebar={SIDEBAR}
      sections={SECTIONS}
    />
  );
}
