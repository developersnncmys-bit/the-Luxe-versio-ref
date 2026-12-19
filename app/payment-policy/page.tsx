import type { Metadata } from "next";
import {
  LegalStatementLayout,
  type LegalSection
} from "@/components/legal/legal-statement-layout";
import { buildLegalSidebar } from "@/components/legal/legal-sidebar";

export const metadata: Metadata = {
  title: "Payment Policy — The Luxe Version",
  description:
    "The payment methods accepted, how prices and taxes are handled, and the security standards that apply to every transaction."
};

const SIDEBAR = buildLegalSidebar("payment-policy");

const SECTIONS: LegalSection[] = [
  {
    id: "payment-policy",
    title: "Payment Policy",
    items: [
      {
        id: "accepted-methods",
        title: "1. Accepted Methods",
        body: (
          <ul className="flex flex-col gap-6">
            {[
              {
                label: "Credit & Debit Cards",
                body:
                  "Visa, Mastercard, American Express, RuPay, and Diners Club — processed through a PCI-DSS compliant payment gateway. The house never sees or stores the card number; only a tokenised reference is held for refund processing."
              },
              {
                label: "UPI",
                body:
                  "For purchases within India up to INR 1,00,000. Supported across all UPI-enabled apps."
              },
              {
                label: "Net Banking",
                body:
                  "Direct net-banking payments supported across all major Indian banks."
              },
              {
                label: "Bank Transfer (NEFT / RTGS / Wire)",
                body:
                  "Required for pieces above INR 1,00,000 and for international purchases. Bank details are issued after the piece is confirmed; the order is held for three working days to allow the transfer to clear."
              },
              {
                label: "Wallets",
                body:
                  "Paytm, PhonePe, Google Pay and other major wallets supported at checkout within India."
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
        id: "pricing",
        title: "2. Pricing",
        body: (
          <>
            <p className="mb-4">
              Prices are quoted in Indian Rupees (INR) and United States
              Dollars (USD) on every piece. The amount charged is the
              amount displayed in your selected currency — no conversion
              margin is added by the house.
            </p>
            <p className="mb-4">
              GST at the applicable rate is included in the Indian Rupee
              price. For international orders, the price displayed is
              exclusive of customs duties and local taxes, which are the
              responsibility of the recipient at destination.
            </p>
            <p>
              The price displayed at the moment you confirm your order
              is the price that applies to that order, regardless of any
              subsequent change.
            </p>
          </>
        )
      },
      {
        id: "two-part-payment",
        title: "3. Two-Part Payment for High-Value & Bespoke Pieces",
        body: (
          <>
            <p className="mb-4">
              For bespoke commissions and pieces above INR 2,00,000, the
              house offers a two-part structure: 50% at order
              confirmation, 50% before dispatch.
            </p>
            <p>
              The studio writes to you after a brief conversation to
              confirm the arrangement; no amount is drawn down until you
              confirm. The first instalment is non-refundable once
              production begins.
            </p>
          </>
        )
      },
      {
        id: "currency-international",
        title: "4. Currency & International Payments",
        body: (
          <>
            <p className="mb-4">
              International bank transfers are received in USD at the
              exchange rate displayed on your piece page at the time of
              order. Card payments are processed in the currency
              selected at checkout.
            </p>
            <p>
              Your card issuer may apply a foreign-transaction fee. This
              is set by your bank, not by the house, and is not
              refundable through us.
            </p>
          </>
        )
      },
      {
        id: "receipts-invoices-gst",
        title: "5. Receipts, Invoices & GST",
        body: (
          <>
            <p className="mb-4">
              A tax invoice is sent by email the moment payment clears.
              A printed certificate of provenance accompanies every
              piece on dispatch.
            </p>
            <p>
              For business purchases, enter the GSTIN at checkout to
              receive a GST-compliant invoice with input credit
              eligibility. Changes to invoice details after dispatch
              cannot be made.
            </p>
          </>
        )
      },
      {
        id: "payment-security",
        title: "6. Payment Security",
        body: (
          <>
            <p className="mb-4">
              The checkout runs on PCI-DSS compliant infrastructure
              provided by a certified payment gateway. All card data is
              tokenised; the house holds only the reference needed to
              process refunds.
            </p>
            <p>
              The site uses TLS encryption end-to-end. Payment pages run
              under HTTPS without exception. The house will never ask
              for your full card details, OTP, or UPI PIN by phone,
              email, or chat.
            </p>
          </>
        )
      },
      {
        id: "failed-duplicate-payments",
        title: "7. Failed & Duplicate Payments",
        body: (
          <>
            <p className="mb-4">
              If a payment is deducted from your account but the order
              does not confirm, the amount is auto-reversed by the
              gateway within three to five working days. If it does not
              reach you within that window, write to
              clientcare@theluxeversion.com with the transaction
              reference and we will trace it with the gateway.
            </p>
            <p>
              Duplicate payments made due to a page refresh or network
              error are refunded in full within seven working days of
              being flagged.
            </p>
          </>
        )
      },
      {
        id: "refunds",
        title: "8. Refunds",
        body: (
          <>
            <p className="mb-4">
              Refunds are returned to the original payment method
              within seven to ten working days of being approved. For
              bank transfers, the refund is wired to the account from
              which the original payment was received.
            </p>
            <p>
              Gateway charges, where levied by the processor on
              cross-border or non-standard transactions, are not
              refundable. The underlying piece price is always refunded
              in full where a refund is due.
            </p>
          </>
        )
      },
      {
        id: "fraud-prevention",
        title: "9. Fraud Prevention",
        body: (
          <p>
            The house reserves the right to request additional
            verification — ID, address, or source of funds — for
            high-value orders or where the gateway flags a transaction
            as elevated risk. Orders failing verification are cancelled
            and refunded in full within ten working days.
          </p>
        )
      }
    ]
  }
];

export default function PaymentPolicyPage() {
  return (
    <LegalStatementLayout
      pageTitle="Payment Policy"
      sidebar={SIDEBAR}
      sections={SECTIONS}
    />
  );
}
