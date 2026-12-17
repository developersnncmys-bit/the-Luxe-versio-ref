import type { Metadata } from "next";
import { EXCLUSIVE_PIECES } from "@/lib/content";
import { ExclusiveHero } from "@/components/exclusive/exclusive-hero";
import { ExclusiveIntro } from "@/components/exclusive/exclusive-intro";
import { ExclusiveFeature } from "@/components/exclusive/exclusive-feature";
import { ExclusivePiece } from "@/components/exclusive/exclusive-piece";
import { ExclusiveClosing } from "@/components/exclusive/exclusive-closing";
import { ExclusivePromise } from "@/components/exclusive/exclusive-promise";

export const metadata: Metadata = {
  title: "Luxe Atelier — The Luxe Version",
  description:
    "A small line of in-house pieces, made to order and finished by hand at the studio."
};

export default function ExclusivePage() {
  // First piece is treated as the featured hero of the line; the rest fall
  // into the alternating procession below.
  const [featured, ...rest] = EXCLUSIVE_PIECES;

  return (
    <>
      {/* Resource-preload the hero mp4 as part of the SSR HTML so the
          browser begins downloading it during HTML parse — before the JS
          bundle arrives and before React hydrates the <video> element.
          Shaves off most of the poster-visible interval. */}
      <link
        rel="preload"
        as="video"
        href="/images/banners/Exclusive.mp4"
        type="video/mp4"
        // @ts-expect-error — valid HTML attribute; React 18.3+ forwards it.
        fetchpriority="high"
      />
      <ExclusiveHero />
      <ExclusiveIntro />
      {featured && <ExclusiveFeature piece={featured} />}
      {rest.map((piece, i) => (
        <ExclusivePiece key={piece.slug} piece={piece} index={i} />
      ))}
      <ExclusiveClosing />
      <ExclusivePromise />
    </>
  );
}
