import { redirect } from "next/navigation";

// The old /legal page was an early draft with the InfoPageHero + prose
// layout. The canonical legal statement now lives at /terms with the
// Chanel-style accordion layout (left sidebar + expandable sections).
// This file exists only to redirect any lingering links or bookmarks.
export default function LegalPage(): never {
  redirect("/terms");
}
