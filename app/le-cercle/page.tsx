import type { Metadata } from "next";
import { LeCercleHero } from "@/components/le-cercle/le-cercle-hero";
import { LeCercleForm } from "@/components/le-cercle/le-cercle-form";

export const metadata: Metadata = {
  title: "Le Cercle — The Luxe Version",
  description:
    "An invitation to belong. Join a community united by artistic sensibilities, meaningful conversations and a shared appreciation of the extraordinary."
};

export default function LeCerclePage() {
  return (
    <>
      <LeCercleHero />
      <LeCercleForm />
    </>
  );
}
