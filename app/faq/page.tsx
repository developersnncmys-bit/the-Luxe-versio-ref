import type { Metadata } from "next";
import {
  LegalStatementLayout,
  type LegalSection
} from "@/components/legal/legal-statement-layout";
import { buildLegalSidebar } from "@/components/legal/legal-sidebar";

export const metadata: Metadata = {
  title: "Frequently Asked — The Luxe Version",
  description:
    "Answers to the questions we hear most often — on the pieces, the house, lead times, delivery, bespoke work, and what to expect after a purchase."
};

const SIDEBAR = buildLegalSidebar("faq");

// FAQ page uses the same accordion layout but each item is an
// individual question. Groups of related questions are split across
// four sections ("The Pieces", "Ordering & Lead Times", "Bespoke",
// "After the Piece Arrives") so the sidebar links still land on a
// recognisable subject rather than a flat 10-item list.
const SECTIONS: LegalSection[] = [
  {
    id: "the-pieces",
    title: "The Pieces",
    items: [
      {
        id: "made-in-factory",
        title: "Are the pieces made in a factory?",
        body: (
          <p>
            No. Every object sold here is hand-finished — carved, blown,
            thrown, or glazed by a named maker in a small studio.
            Edition sizes are set by what the maker can produce by hand
            each year.
          </p>
        )
      },
      {
        id: "look-different",
        title: "Why does the same piece look slightly different in different photos?",
        body: (
          <p>
            Because each one is. Stone veining, glass bubbles, brass
            patina — none repeat. The piece you receive will carry its
            own markings; that is the point.
          </p>
        )
      },
      {
        id: "do-you-restock",
        title: "Do you restock?",
        body: (
          <p>
            Rarely. When a maker finishes an edition, we move on. A few
            pieces are made-to-order; those are flagged on the piece's
            own page with a lead time.
          </p>
        )
      }
    ]
  },
  {
    id: "ordering-lead-times",
    title: "Ordering & Lead Times",
    items: [
      {
        id: "how-long",
        title: "How long until my piece arrives?",
        body: (
          <p>
            In-stock pieces leave the studio within five working days.
            Made-to-order pieces are quoted individually — typically
            four to eight weeks for ceramics, six to twelve for stone
            and glass work.
          </p>
        )
      },
      {
        id: "visit-before-buy",
        title: "Can I visit before I buy?",
        body: (
          <p>
            Yes. The studio is open by appointment, Tuesday through
            Saturday. Book through the Contact page.
          </p>
        )
      },
      {
        id: "payment-plans",
        title: "Do you offer payment plans?",
        body: (
          <p>
            For pieces above INR 2,00,000, we offer a two-part
            structure: 50% at order, 50% before dispatch. Written to
            you after a brief conversation.
          </p>
        )
      }
    ]
  },
  {
    id: "bespoke",
    title: "Bespoke",
    items: [
      {
        id: "make-something",
        title: "Can you make something I have in mind?",
        body: (
          <p>
            Often, yes. Begin a commission through the Studio → Bespoke
            page with a sketch, a reference, or a few lines on the room.
            We quote within a week.
          </p>
        )
      },
      {
        id: "bespoke-remade",
        title: "Will my bespoke piece ever be remade?",
        body: (
          <p>
            No. A bespoke piece belongs to the room it was conceived
            for. The studio retains working drawings for restoration,
            nothing more.
          </p>
        )
      }
    ]
  },
  {
    id: "after-arrival",
    title: "After the Piece Arrives",
    items: [
      {
        id: "isnt-right",
        title: "What if it isn't right?",
        body: (
          <p>
            Return it within thirty days of delivery — see the Returns
            page for how. Made-to-order and bespoke are not returnable.
          </p>
        )
      },
      {
        id: "damaged-transit",
        title: "What if it is damaged in transit?",
        body: (
          <p>
            Write to us within forty-eight hours of delivery with
            photographs. We arrange collection and replacement, or
            restoration where appropriate — see the Care &amp;
            Restoration page.
          </p>
        )
      }
    ]
  }
];

export default function FaqPage() {
  return (
    <LegalStatementLayout
      pageTitle="Frequently Asked"
      sidebar={SIDEBAR}
      sections={SECTIONS}
    />
  );
}
