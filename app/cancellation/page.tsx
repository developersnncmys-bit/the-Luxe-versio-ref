import type { Metadata } from "next";
import {
  LegalStatementLayout,
  type LegalSection
} from "@/components/legal/legal-statement-layout";
import { buildLegalSidebar } from "@/components/legal/legal-sidebar";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy — The Luxe Version",
  description:
    "The window in which an order can be cancelled, what qualifies, and how a cancellation is handled from the first note to the refund."
};

const SIDEBAR = buildLegalSidebar("refund-cancellation");

const SECTIONS: LegalSection[] = [
  {
    id: "refund-cancellation",
    title: "Refund & Cancellation Policy",
    items: [
      {
        id: "the-window",
        title: "1. The Window",
        body: (
          <>
            <p className="mb-4 last:mb-0">
              Orders may be cancelled within twenty-four hours of order
              confirmation, provided the piece has not yet been
              dispatched. After this window, or once a dispatch
              notification has been sent, the Return, Refund &amp;
              Replacement Policy applies instead.
            </p>
            <p>
              Made-to-order and bespoke commissions are not cancellable
              once production has begun — within forty-eight hours of
              order confirmation. The studio will write to confirm the
              production start date and the final cancellation deadline
              for your specific piece.
            </p>
          </>
        )
      },
      {
        id: "how-to-cancel",
        title: "2. How to Cancel",
        body: (
          <ul className="flex flex-col gap-6">
            {[
              {
                label: "01 · Write",
                body:
                  "Send a note to clientcare@theluxeversion.com or through the Contact page with your order reference number and a brief line on why you'd like to cancel."
              },
              {
                label: "02 · Confirmation",
                body:
                  "The studio responds within one working day confirming the cancellation and the refund amount. If the piece has already been dispatched, we'll let you know and redirect you to the returns process."
              },
              {
                label: "03 · Refund",
                body:
                  "The full purchase price is returned to the original payment method within seven to ten working days of cancellation confirmation. Transaction and gateway charges, where levied by the processor, are not refundable."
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
        id: "cancellation-by-the-house",
        title: "3. Cancellation by the House",
        body: (
          <>
            <p className="mb-4 last:mb-0">
              The house reserves the right to cancel an order where a
              piece is sold out, mispriced due to an evident error,
              where fulfilment is not possible, or where fraud is
              suspected.
            </p>
            <p>
              In every such case, any amount paid is refunded in full
              within ten working days. The studio will write to you with
              the reason and, where possible, propose an alternative — a
              similar piece from the collection, a lead time for a
              reorder, or a bespoke commission.
            </p>
          </>
        )
      },
      {
        id: "partial-cancellation",
        title: "4. Partial Cancellation",
        body: (
          <p>
            Where an order contains multiple pieces, you may cancel one
            piece and keep the others. The refund covers the cancelled
            piece and its proportional share of any shipping charge.
            Write to the studio with the specific piece and reference
            number.
          </p>
        )
      },
      {
        id: "pieces-in-transit",
        title: "5. Pieces Already in Transit",
        body: (
          <p>
            If a dispatch notification has been issued, the order cannot
            be cancelled — but it can be returned under the Return,
            Refund &amp; Replacement Policy once it arrives. The studio
            will coordinate the collection and refund in the same way.
          </p>
        )
      },
      {
        id: "bespoke-luxe-atelier",
        title: "6. Bespoke & Luxe Atelier",
        body: (
          <p>
            Bespoke commissions and Luxe Atelier pieces are conceived
            for a specific room or client and cannot be reassigned.
            These orders carry a stricter cancellation window —
            forty-eight hours from confirmation — after which the
            deposit (50% of the piece price) is non-refundable.
          </p>
        )
      },
      {
        id: "refund-method",
        title: "7. Refund Method & Timeline",
        body: (
          <p>
            All refunds are issued to the original payment method used
            at checkout. Credit-card refunds typically reflect within 5
            – 10 working days; UPI and net-banking refunds within 3 – 5
            working days. The studio is not responsible for delays by
            the payment gateway or issuing bank beyond this window.
          </p>
        )
      }
    ]
  }
];

export default function CancellationPage() {
  return (
    <LegalStatementLayout
      pageTitle="Refund & Cancellation Policy"
      sidebar={SIDEBAR}
      sections={SECTIONS}
    />
  );
}
