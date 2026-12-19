import type { Metadata } from "next";
import {
  LegalStatementLayout,
  type LegalSection
} from "@/components/legal/legal-statement-layout";
import { buildLegalSidebar } from "@/components/legal/legal-sidebar";

export const metadata: Metadata = {
  title: "Care & Restoration — The Luxe Version",
  description:
    "How to live with and look after the pieces — and the studio's restoration service for the ones that have aged."
};

const SIDEBAR = buildLegalSidebar("care-restoration");

const SECTIONS: LegalSection[] = [
  {
    id: "care-restoration",
    title: "Care & Restoration",
    items: [
      {
        id: "the-everyday",
        title: "1. The Everyday",
        body: (
          <>
            <p className="mb-4">
              Dust the surface with a dry, soft cloth once a week. For
              carved stone and bronze, no cleaner is needed — the piece
              is denser than any residue the room will leave on it.
            </p>
            <p>
              Hand-blown glass and ceramic may be rinsed in warm water
              with a drop of unscented soap. Do not use the dishwasher;
              the heat shortens the life of hand-applied glazes and
              finishes.
            </p>
          </>
        )
      },
      {
        id: "materials",
        title: "2. Materials, Specifically",
        body: (
          <ul className="flex flex-col gap-6">
            {[
              {
                label: "Carrara & travertine",
                body:
                  "A damp microfibre once a month. Blot any spill immediately — stone will absorb oils over hours, not minutes. Avoid citrus-based cleaners."
              },
              {
                label: "Unlacquered brass",
                body:
                  "It is meant to darken. Leave it. If you prefer the original lustre, a brass polish once a year will take it back — but most of our clients let the patina deepen."
              },
              {
                label: "Hand-blown glass",
                body:
                  "Warm water, soft cloth, no abrasives. Small bubbles and faint seams are the maker's signature, not a defect."
              },
              {
                label: "Linen & silk",
                body:
                  "Spot-clean cold. Do not tumble dry. A gentle hand-wash restores the drape between seasons."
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
        id: "restoration",
        title: "3. Restoration",
        body: (
          <>
            <p className="mb-4">
              Pieces that leave the house eventually come back. A chip
              in the stone, a hairline in a glaze, a brass fitting that
              wants re-seating — the studio restores every object it
              has made, for the life of the piece.
            </p>
            <p>
              Write to us with photographs and the piece's reference
              number. We will quote the work and, where the original
              maker is available, return the piece to the same hands.
            </p>
          </>
        )
      }
    ]
  }
];

export default function CarePage() {
  return (
    <LegalStatementLayout
      pageTitle="Care & Restoration"
      sidebar={SIDEBAR}
      sections={SECTIONS}
    />
  );
}
