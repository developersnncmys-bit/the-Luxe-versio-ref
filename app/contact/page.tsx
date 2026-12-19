import type { Metadata } from "next";
import {
  LegalStatementLayout,
  type LegalSection
} from "@/components/legal/legal-statement-layout";
import { buildLegalSidebar } from "@/components/legal/legal-sidebar";
import { EnquiryForm } from "@/components/studio/enquiry-form";

export const metadata: Metadata = {
  title: "Contact Us — The Luxe Version",
  description:
    "Write to the studio with a question, a piece, or a visit. We respond within two working days."
};

const SIDEBAR = buildLegalSidebar("contact-us");

// Small formatting helpers kept inside the accordion bodies so each row
// reads like a quiet editorial card rather than a plain bullet list.
function Line({ children }: { children: React.ReactNode }) {
  return <p className="mb-1 last:mb-0">{children}</p>;
}

function LabelledLink({
  href,
  children
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className="underline underline-offset-4 decoration-ink/40 transition-colors hover:text-ink hover:decoration-ink/80"
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}

const SECTIONS: LegalSection[] = [
  {
    id: "contact-us",
    title: "Contact Us",
    items: [
      {
        id: "the-studio",
        title: "1. The Studio",
        body: (
          <>
            <Line>The Luxe Version Private Limited</Line>
            <Line>5th Floor, Unit N° 505</Line>
            <Line>UB City, 24 Vittal Mallya Road</Line>
            <Line>Bengaluru 560001, India</Line>
            <p className="mt-4 text-ink/65">
              Walk-ins are not accepted; the studio is open by
              appointment, Tuesday through Saturday. Write first and a
              member of the team will confirm a time.
            </p>
          </>
        )
      },
      {
        id: "telephone",
        title: "2. Telephone & WhatsApp",
        body: (
          <>
            <Line>
              <LabelledLink href="tel:+918040005050">
                +91 80 4000 5050
              </LabelledLink>
            </Line>
            <Line>
              WhatsApp —{" "}
              <LabelledLink href="https://wa.me/918040005050">
                same number
              </LabelledLink>
            </Line>
            <p className="mt-4 text-ink/65">
              Monday through Friday · 10:00 – 19:00 IST. Saturday ·
              10:00 – 17:00 IST. Calls outside those hours roll to
              voicemail and are returned the next working day.
            </p>
          </>
        )
      },
      {
        id: "email",
        title: "3. Email",
        body: (
          <>
            <Line>
              <LabelledLink href="mailto:studio@theluxeversion.com">
                studio@theluxeversion.com
              </LabelledLink>{" "}
              — a piece, a visit, a bespoke enquiry.
            </Line>
            <Line>
              <LabelledLink href="mailto:clientcare@theluxeversion.com">
                clientcare@theluxeversion.com
              </LabelledLink>{" "}
              — an existing order, a return, a shipment.
            </Line>
            <Line>
              <LabelledLink href="mailto:press@theluxeversion.com">
                press@theluxeversion.com
              </LabelledLink>{" "}
              — press, media, interviews.
            </Line>
            <Line>
              <LabelledLink href="mailto:privacy@theluxeversion.com">
                privacy@theluxeversion.com
              </LabelledLink>{" "}
              — a request on data the house holds about you.
            </Line>
            <Line>
              <LabelledLink href="mailto:legal@theluxeversion.com">
                legal@theluxeversion.com
              </LabelledLink>{" "}
              — a legal, licensing, or compliance query.
            </Line>
            <p className="mt-4 text-ink/65">
              The studio reads every note and responds within two
              working days.
            </p>
          </>
        )
      },
      {
        id: "studio-hours",
        title: "4. Studio Hours",
        body: (
          <>
            <Line>Monday – Friday · 10:00 – 19:00</Line>
            <Line>Saturday · 10:00 – 17:00</Line>
            <Line>Sunday · By appointment</Line>
            <p className="mt-4 text-ink/65">
              National holidays — closed. On festival weeks the studio
              operates reduced hours; a note is posted here in advance.
            </p>
          </>
        )
      },
      {
        id: "visit-the-studio",
        title: "5. Visit the Studio",
        body: (
          <>
            <p className="mb-4">
              Private viewings are held at the Bengaluru studio by
              appointment. Write with the piece or pieces you would like
              to see, the date and time that suits you, and the number
              in your party. The studio confirms within one working day.
            </p>
            <p>
              For visitors travelling from outside India, the house can
              arrange studio tea and a brief conversation with the
              Founder on request.
            </p>
          </>
        )
      },
      {
        id: "trade-interior-design",
        title: "6. Trade & Interior Design",
        body: (
          <>
            <p className="mb-4">
              Architects, interior designers and set decorators are
              welcome to open a trade account for recurring commissions.
              Write from a verified studio address with portfolio
              examples; the Studio Director writes back within three
              working days.
            </p>
            <p>
              Trade discounts, lead times and consignment arrangements
              are set case by case.
            </p>
          </>
        )
      },
      {
        id: "press-media",
        title: "7. Press & Media",
        body: (
          <p>
            For editorial loans, image requests, interview requests and
            quotable statements, write to{" "}
            <LabelledLink href="mailto:press@theluxeversion.com">
              press@theluxeversion.com
            </LabelledLink>{" "}
            with your outlet, your deadline and a brief on the piece.
            High-resolution imagery and a short line on the house are
            available in the press kit on request.
          </p>
        )
      }
    ]
  }
];

export default function ContactPage() {
  return (
    <>
      <LegalStatementLayout
        pageTitle="Contact Us"
        sidebar={SIDEBAR}
        sections={SECTIONS}
      />
      {/* Enquiry form sits below the accordion in the same light theme
          as the layout above — so the two sections read as one page. */}
      <EnquiryForm
        source="contact"
        variant="light"
        eyebrow="Write to the Studio"
        title="Send a note"
        intro="A question about a piece, a visit, a press request — whatever brings you here, write briefly and we will come back to you."
        submitLabel="Send note"
        subjectOptions={[
          "A piece from the collection",
          "A Luxe Atelier piece",
          "A bespoke commission",
          "Appointment · Studio visit",
          "Press · Media",
          "Careers",
          "Other"
        ]}
      />
    </>
  );
}
