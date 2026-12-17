import type { Metadata } from "next";
import { PRODUCTS } from "@/lib/content";
import { CollectionHero } from "@/components/collections/collection-hero";
import { CollectionManifesto } from "@/components/collections/collection-manifesto";
import { CollectionInterlude } from "@/components/collections/collection-interlude";
import { ObjectsCatalog } from "@/components/collections/objects/objects-catalog";
import { CollectionClosing } from "@/components/collections/collection-closing";

export const metadata: Metadata = {
  title: "The Collection — The Luxe Version",
  description:
    "Objects for the house — the pieces you keep."
};

export default function CollectionsPage() {
  return (
    <>
      <CollectionHero />
      <CollectionManifesto />
      <CollectionInterlude />
      {/* Unified catalog — toolbar strip (Filters · chips · piece count)
          followed by a dynamic editorial header + filterable product grid.
          Each chip (All Objects / Sculptures / Vases) swaps in the matching
          category headline (e.g. "01 · The House · Sculptures") above the
          grid, so the per-category storytelling lives inside the catalog
          and products appear exactly once. */}
      <div id="catalog" className="scroll-mt-28">
        <ObjectsCatalog products={PRODUCTS} />
      </div>
      <CollectionClosing />
    </>
  );
}
