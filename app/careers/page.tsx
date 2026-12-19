import type { Metadata } from "next";
import { CareersHero } from "@/components/careers/careers-hero";
import { CareersMission } from "@/components/careers/careers-mission";
import { CareersPillars } from "@/components/careers/careers-pillars";
import { CareersQuestions } from "@/components/careers/careers-questions";

export const metadata: Metadata = {
  title: "Careers — The Luxe Version",
  description:
    "The small, deliberate team behind the house — who we hire, how we work, and the open positions we are currently writing for."
};

// Careers page — Chanel editorial vocabulary. Four stacked movements:
//   1. Cinematic hero — big centred WORKING AT THE HOUSE title,
//      SEE JOBS CTA, scroll indicator.
//   2. Split mission — statement + storefront-style image.
//   3. Three pillars — House of Two Rooms / A Share in Every Piece /
//      The Work That Informs the Work, with a shared CTA beneath.
//   4. Common Questions — 2 × 2 editorial Q/A grid on a dark ground,
//      with the SEE JOBS pill centred between the two rows.
export default function CareersPage() {
  return (
    <>
      <CareersHero />
      <CareersMission />
      <CareersPillars />
      <CareersQuestions />
    </>
  );
}
