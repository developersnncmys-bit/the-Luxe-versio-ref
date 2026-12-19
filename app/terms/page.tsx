import type { Metadata } from "next";
import {
  LegalStatementLayout,
  type LegalSection
} from "@/components/legal/legal-statement-layout";
import { buildLegalSidebar } from "@/components/legal/legal-sidebar";

export const metadata: Metadata = {
  title: "Legal Statement — The Luxe Version",
  description:
    "The legal statement governing the use of this website and the purchase of pieces from The Luxe Version."
};

const SIDEBAR = buildLegalSidebar("legal-statement");

// Each legal subject becomes a <SectionBlock>: a big uppercase title + an
// accordion list of expandable items. The content is unchanged from the
// prior Terms & Conditions page — only the presentation has been reworked
// to match the Chanel accordion layout the client asked for.
const SECTIONS: LegalSection[] = [
  {
    id: "legal-statement",
    title: "Legal Statement",
    items: [
      {
        id: "preface",
        title: "Preface",
        body: (
          <>
            <p className="mb-4 last:mb-0">
              This legal statement sets out the terms under which The Luxe
              Version Private Limited makes this website available and sells
              pieces through it. By accessing the site or placing an order
              you agree to be bound by it; if any part is unacceptable to
              you, please do not use the site or place an order.
            </p>
            <p>
              It sits alongside the Privacy Policy, Shipping Policy,
              Payment Policy, Return, Refund &amp; Replacement Policy, and
              Cancellation Policy — each linked in the footer and
              incorporated here by reference.
            </p>
          </>
        )
      },
      {
        id: "privacy",
        title: "1. Privacy",
        body: (
          <p>
            Please read our{" "}
            <a
              href="/privacy"
              className="underline underline-offset-4 decoration-chalk/40 hover:decoration-chalk/80"
            >
              Privacy Policy
            </a>
            , which governs the manner in which we will handle any personal
            information that you provide to us.
          </p>
        )
      },
      {
        id: "ownership-rights",
        title: "2. Ownership Rights / Use of Site Materials",
        body: (
          <>
            <p className="mb-4 last:mb-0">
              Every photograph, drawing, piece of writing, and the designs
              of the pieces themselves are the property of The Luxe Version
              Private Limited or the maker commissioned to create them.
            </p>
            <p>
              You may share the house's editorial writing and photography
              with a credit and a link to the source. Reproduction for
              commercial use, resale, catalogues, or training generative
              models requires a written licence from the house.
            </p>
          </>
        )
      },
      {
        id: "disclaimer",
        title: "3. Disclaimer / Limitation on Liability",
        body: (
          <>
            <p className="mb-4 last:mb-0">
              The house's liability for any single order is limited to the
              amount paid for that order. The house is not liable for
              indirect, incidental, or consequential loss — including loss
              of profit, data, or goodwill — arising from the use of this
              site or the pieces sold through it.
            </p>
            <p>
              Nothing in these terms excludes liability for death or
              personal injury caused by negligence, or any other liability
              that cannot be excluded under applicable law.
            </p>
          </>
        )
      },
      {
        id: "price-information",
        title: "4. Price Information",
        body: (
          <>
            <p className="mb-4 last:mb-0">
              Prices are quoted in Indian Rupees and United States Dollars.
              The price displayed at the moment you confirm the order is
              the price that applies to that order, inclusive of GST.
              Shipping, duties, and taxes outside India are charged
              separately.
            </p>
            <p>
              Where a piece is sold out between the moment you place an
              order and the moment the studio reads it, we write to you
              within a working day with a lead time, an alternative, or a
              refund — your choice.
            </p>
          </>
        )
      },
      {
        id: "links",
        title: "5. Links",
        body: (
          <p>
            The site may contain links to third-party websites. The house
            does not endorse and is not responsible for the content,
            practices or privacy policies of any linked site. Following any
            such link is at your own discretion.
          </p>
        )
      },
      {
        id: "accuracy",
        title: "6. Accuracy of Information",
        body: (
          <p>
            Every piece is photographed, described, and dimensioned as
            accurately as possible. Handmade pieces vary slightly from the
            photograph; this is noted on the piece page and is a feature
            of the work, not a defect. Where typographical or pricing
            errors are discovered, the house reserves the right to correct
            them and to decline or cancel any order placed on the
            incorrect basis.
          </p>
        )
      },
      {
        id: "no-waiver",
        title: "7. No Waiver",
        body: (
          <p>
            Failure of the house to enforce any right under this statement
            at any time does not operate as a waiver of that right or any
            other right. A waiver is effective only if given in writing by
            an authorised representative of the house.
          </p>
        )
      },
      {
        id: "jurisdiction",
        title: "8. Jurisdiction",
        body: (
          <p>
            This legal statement and any order placed through this site
            are governed by the laws of India. Disputes are subject to the
            exclusive jurisdiction of the courts of Bengaluru.
          </p>
        )
      },
      {
        id: "miscellaneous",
        title: "9. Miscellaneous",
        body: (
          <>
            <p className="mb-4 last:mb-0">
              If any provision of this statement is found to be invalid or
              unenforceable, the remaining provisions remain in full force
              and effect. The house may revise this statement from time to
              time; the current version is always the one published at
              this URL.
            </p>
            <p>
              Continued use of the site after a change constitutes
              acceptance of the revised statement.
            </p>
          </>
        )
      },
      {
        id: "company-details",
        title: "10. The Luxe Version — Company Details",
        body: (
          <p>
            This site is operated by The Luxe Version Private Limited,
            incorporated in India with its registered office at 5th Floor,
            Unit N° 505, UB City, 24 Vittal Mallya Road, Bengaluru
            560001. GSTIN and CIN appear on every tax invoice we issue.
            Communication regarding this statement should be directed to
            legal@theluxeversion.com or in writing to the registered
            office.
          </p>
        )
      }
    ]
  },
  {
    id: "online-boutique-tandc",
    title: "Online Boutique Terms and Conditions",
    items: [
      {
        id: "about-us",
        title: "1. About Us and the Online Boutique",
        body: (
          <p>
            The Online Boutique is operated by The Luxe Version Private
            Limited. Orders placed through it are fulfilled from the
            studio in Bengaluru unless noted otherwise on the piece page.
          </p>
        )
      },
      {
        id: "about-terms",
        title: "2. About These Terms and Conditions",
        body: (
          <p>
            These conditions apply to every order placed through the
            Online Boutique and are read together with the Legal Statement
            above and with the Privacy Policy, Shipping Policy, Payment
            Policy, Return, Refund &amp; Replacement Policy, and
            Cancellation Policy.
          </p>
        )
      },
      {
        id: "eligibility",
        title: "3. Eligibility & Account",
        body: (
          <>
            <p className="mb-4 last:mb-0">
              You must be at least 18 years of age and capable of entering
              into a legally binding contract under the laws of your
              jurisdiction to place an order through this site. If you are
              placing an order on behalf of a company or firm, you confirm
              that you are authorised to bind that entity.
            </p>
            <p>
              If you create an account, you are responsible for keeping
              your sign-in details confidential and for any activity under
              your account. Orders delayed or returned due to incorrect
              details are not the house's responsibility.
            </p>
          </>
        )
      },
      {
        id: "order-confirmation",
        title: "4. Order Confirmation",
        body: (
          <>
            <p className="mb-4 last:mb-0">
              Submitting a checkout constitutes an offer to purchase, not
              a confirmed contract. The contract is formed only when the
              studio issues an order confirmation by email — within one
              working day.
            </p>
            <p>
              The house reserves the right to decline or cancel an order
              where the piece is sold out, mispriced due to an evident
              error, or where fulfilment is not possible. In every such
              case, any amount paid is refunded in full within ten working
              days.
            </p>
          </>
        )
      },
      {
        id: "permitted-use",
        title: "5. Permitted Use of the Site",
        body: (
          <>
            <p className="mb-4">
              The site may be used for personal, non-commercial browsing
              and ordering only. You agree not to:
            </p>
            <ul className="flex flex-col gap-3">
              {[
                "scrape, mirror, disassemble, or reverse-engineer any part of the site;",
                "upload malicious code, attempt to disrupt the site, or circumvent its security measures;",
                "use automated access, aggregate listings, or republish pricing data without written consent."
              ].map((b) => (
                <li key={b} className="flex gap-3">
                  <span
                    aria-hidden
                    className="mt-[0.7em] inline-block h-px w-4 shrink-0 bg-chalk/50"
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </>
        )
      },
      {
        id: "indemnity",
        title: "6. Indemnity & Force Majeure",
        body: (
          <>
            <p className="mb-4 last:mb-0">
              You agree to indemnify The Luxe Version Private Limited
              against any third-party claim arising from your breach of
              these terms or your misuse of the site.
            </p>
            <p>
              Neither party is liable for delay or non-performance caused
              by an event beyond its reasonable control — including
              natural disaster, war, civil unrest, strike, government
              action, or any failure of common carriers or utilities.
            </p>
          </>
        )
      }
    ]
  }
];

export default function LegalStatementPage() {
  return (
    <LegalStatementLayout
      pageTitle="Legal Statement"
      sidebar={SIDEBAR}
      sections={SECTIONS}
    />
  );
}
