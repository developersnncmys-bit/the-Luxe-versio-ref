import type { Metadata } from "next";
import { SignatureOpening } from "@/components/the-signature/signature-opening";
import { SignatureIntro } from "@/components/the-signature/signature-intro";
import {
  SignatureSlideshow,
  type SlideshowBeat
} from "@/components/the-signature/signature-slideshow";
import { SignatureEtchedTransition } from "@/components/the-signature/signature-etched-transition";
import { SignaturePunchline } from "@/components/the-signature/signature-punchline";
import { SignatureAssurance } from "@/components/the-signature/signature-assurance";
import { SignatureFinale } from "@/components/the-signature/signature-finale";

export const metadata: Metadata = {
  title: "The Signature — The Luxe Version",
  description:
    "The distinctive mark of the House — an expression of identity, artistic integrity and the savoir-faire of THE LUXE VERSION."
};

// Chapter One — THE X. Three slideshow beats; each beat carries one of
// the three body paragraphs from the brief. Image stays fixed across
// all three beats; only the body text cycles.
const CHAPTER_ONE: SlideshowBeat[] = [
  {
    body:
      "An intrinsic element of the original identity of THE LUXE VERSION, the X finds an independent expression as the signature emblem of the House.",
    image: "/The-signature/hero2.png",
    imageSeed: "signature-x-1",
    imageAlt: "The X emblem — the signature mark of the House"
  },
  {
    body:
      "Defined by the precision of its parallel lines and the interplay of intersecting forms, its distinctive geometry reflects a sensibility in which artistic expression and structural discipline coexist.",
    image: "/images/the-signature/x-2.webp",
    imageSeed: "signature-x-2",
    imageAlt: "The geometry of the X — parallel lines in intersecting forms"
  },
  {
    body:
      "Unmistakable in character yet understated in its presence, the emblem embodies the artistic philosophy of the House.",
    image: "/images/the-signature/x-3.webp",
    imageSeed: "signature-x-3",
    imageAlt: "The emblem in context — the quiet signature of the House"
  }
];

// Chapter Two — ETCHED IN STONE. Three slideshow beats carrying the
// three body paragraphs from the stone-engraving passage.
const CHAPTER_TWO: SlideshowBeat[] = [
  {
    body:
      "The heritage of Indian craftsmanship finds a contemporary expression through the exceptional savoir-faire of our chosen artisans. From the discernment exercised in the selection of materials to the precision with which every intricacy is sculpted, each creation reflects the artistic sensibility and exacting standards of the House.",
    image: "/images/the-signature/etched-detail-1.webp",
    imageSeed: "signature-etched-detail-1",
    imageAlt: "The hand of the artisan — engraving in progress"
  },
  {
    body:
      "Meticulously engraved into the marble itself, the emblem is conceived not as an addition to the creation, but as an integral part of its artistic identity, respecting the inherent character of the natural stone — its organic veining, natural luminosity and individual nuances.",
    image: "/images/the-signature/etched-detail-2.webp",
    imageSeed: "signature-etched-detail-2",
    imageAlt: "The natural grain of the marble — organic veining"
  },
  {
    body:
      "Subtly integrated into the creation, it carries a significance far beyond its visual presence. It is a testament to the craftsmanship, artistic intention and individuality that distinguish a creation of the House.",
    image: "/images/the-signature/etched-detail-3.webp",
    imageSeed: "signature-etched-detail-3",
    imageAlt: "The final piece — the emblem subtly integrated"
  }
];

// The Signature — Chanel Gabrielle-style editorial. WHITE backgrounds
// for narrative sections, slideshow chapters on WHITE as pinned auto-
// cycling beats. Content is verbatim from the client brief.
export default function TheSignaturePage() {
  return (
    <>
      <SignatureOpening />
      <SignatureIntro />
      <SignatureSlideshow
        kicker="The X — An Emblem. An Identity. A Legacy."
        beats={CHAPTER_ONE}
      />
      <SignatureEtchedTransition />
      <SignatureSlideshow
        kicker="Etched in Stone. Rooted in Artistry."
        beats={CHAPTER_TWO}
        variant="dark"
        showImage={false}
      />
      <SignaturePunchline />
      <SignatureAssurance />
      <SignatureFinale />
    </>
  );
}
