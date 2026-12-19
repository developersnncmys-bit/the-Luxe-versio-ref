import type { Metadata } from "next";
import {
  LegalStatementLayout,
  type LegalSection
} from "@/components/legal/legal-statement-layout";
import { buildLegalSidebar } from "@/components/legal/legal-sidebar";

export const metadata: Metadata = {
  title: "Return, Refund & Replacement Policy — The Luxe Version",
  description:
    "How to return a piece, the window and conditions that apply, how refunds are issued, and when a replacement is offered in place of a refund."
};

const SIDEBAR = buildLegalSidebar("returns-policy");

const SECTIONS: LegalSection[] = [
  {
    id: "returns-policy",
    title: "Return, Refund & Replacement Policy",
    items: [
      {
        id: "return-window",
        title: "1. The Return Window",
        body: (
          <>
            <p className="mb-4">
              You have thirty days from the day the piece arrives at
              your address to tell us it isn't right. Write within that
              window and the return is accepted; after thirty days, the
              piece is yours.
            </p>
            <p>
              Made-to-order, bespoke commissions, and Luxe Atelier
              pieces are not returnable — they are conceived for a
              specific room and cannot be remade for another.
            </p>
          </>
        )
      },
      {
        id: "condition-for-return",
        title: "2. Condition for Return",
        body: (
          <>
            <p className="mb-4">
              The piece must be returned in the same condition it
              arrived in, with its original packaging and documents. We
              photograph every piece before dispatch; small variations
              from that record are expected, visible wear is not.
            </p>
            <ul className="flex flex-col gap-3">
              {[
                "Original wrapping, crate, and documentation must accompany the return.",
                "The piece must not have been installed with permanent fixtures (e.g. drilled anchors, hard-wiring).",
                "The piece must not show evidence of use beyond initial placement and inspection.",
                "Luxe Atelier, bespoke, and made-to-order pieces are final sale."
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
        id: "how-to-initiate",
        title: "3. How to Initiate a Return",
        body: (
          <ul className="flex flex-col gap-6">
            {[
              {
                label: "01 · Write",
                body:
                  "Send a note through the Contact page or to clientcare@theluxeversion.com with your reference number and a photograph of the piece in your room. We respond within two working days."
              },
              {
                label: "02 · Collection",
                body:
                  "The studio arranges white-glove collection at a time that suits you — anywhere in India within seven working days, international within fourteen."
              },
              {
                label: "03 · Inspection",
                body:
                  "On arrival at the studio, the piece is inspected against the pre-dispatch record within three working days. A note on the outcome is sent the same day."
              },
              {
                label: "04 · Refund",
                body:
                  "Once inspection is cleared, the full purchase price is returned to the original payment method within seven to ten working days. The original shipping charge, where separately itemised, is non-refundable."
              }
            ].map((b) => (
              <li key={b.label}>
                <p className="text-[10px] uppercase tracking-[0.28em] text-ink/55">
                  {b.label}
                </p>
                <p className="mt-2">{b.body}</p>
              </li>
            ))}
          </ul>
        )
      },
      {
        id: "refunds",
        title: "4. Refunds",
        body: (
          <>
            <p className="mb-4">
              Approved refunds are returned to the original payment
              method within seven to ten working days of inspection
              clearance. For bank transfers, the refund is wired to the
              account from which the original payment was received.
            </p>
            <p className="mb-4">
              You will receive a refund confirmation email the moment
              the refund is initiated. Depending on your bank, the
              amount may take an additional three to five working days
              to reflect on your statement.
            </p>
            <p>
              Gateway charges levied by the payment processor on
              cross-border or non-standard transactions are not
              refundable.
            </p>
          </>
        )
      },
      {
        id: "replacements",
        title: "5. Replacements",
        body: (
          <>
            <p className="mb-4">
              A replacement is offered — in place of a refund — where a
              piece arrives damaged, has a verifiable manufacturing
              defect, or does not match the dispatched specification.
              Replacements are issued at no additional cost to the
              customer.
            </p>
            <p className="mb-4">
              Where the edition permits, the exact piece is replaced
              from the next available production run. Where it does not
              — for one-of-a-kind pieces — the studio proposes an
              equivalent from the current collection or arranges
              restoration by the original maker, at the customer's
              preference.
            </p>
            <p>
              Replacement lead times depend on the piece and are
              communicated at the point of approval. Where the lead
              time is not acceptable, a full refund is offered as an
              alternative.
            </p>
          </>
        )
      },
      {
        id: "damage-in-transit",
        title: "6. Damage in Transit",
        body: (
          <>
            <p className="mb-4">
              Report any damage within forty-eight hours of delivery
              with photographs of the piece and the outer crate, sent to
              clientcare@theluxeversion.com with your reference number.
            </p>
            <p>
              The studio arranges collection within seven working days
              (fourteen for international) and dispatches a replacement
              where the edition allows, or arranges restoration by the
              original maker where it does not. All in-transit damage is
              covered by insurance — no cost is passed to the customer.
            </p>
          </>
        )
      },
      {
        id: "manufacturing-defects",
        title: "7. Manufacturing Defects",
        body: (
          <>
            <p className="mb-4">
              Pieces are inspected before dispatch and documented
              photographically. If a defect becomes apparent within the
              first thirty days of ownership, write with photographs and
              the reference number. Verified defects are addressed by
              replacement or by restoration at the house's choice; the
              customer bears no cost.
            </p>
            <p>
              Normal handmade variation — small asymmetries, patina,
              grain, firing marks — is a feature of the work and is not
              treated as a defect.
            </p>
          </>
        )
      },
      {
        id: "non-returnable",
        title: "8. Non-Returnable Items",
        body: (
          <ul className="flex flex-col gap-3">
            {[
              "Bespoke commissions.",
              "Made-to-order pieces (any piece produced to specification after your order was placed).",
              "Luxe Atelier pieces.",
              "Pieces with permanent installation damage (drilled, wired, or anchored).",
              "Pieces returned after the thirty-day window."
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
        id: "declined-returns",
        title: "9. If the Studio Declines a Return",
        body: (
          <>
            <p className="mb-4">
              Returns may be declined where the piece does not meet the
              condition requirements above. In such cases the studio
              sends photographs of the condition on receipt and arranges
              return of the piece to the customer at the customer's cost.
            </p>
            <p>
              A declined return decision can be appealed in writing to
              clientcare@theluxeversion.com within seven working days —
              a second review by a senior member of the studio follows
              within five working days.
            </p>
          </>
        )
      }
    ]
  }
];

export default function ReturnsPage() {
  return (
    <LegalStatementLayout
      pageTitle="Return, Refund & Replacement Policy"
      sidebar={SIDEBAR}
      sections={SECTIONS}
    />
  );
}
