import type { SidebarLink } from "./legal-statement-layout";

// Shared sidebar builder — lives in a non-"use client" file so it can be
// called from server components (page.tsx files render on the server).
// The layout component itself is "use client" because it uses hooks
// (useState for accordion open/close), which is why we can't export this
// helper from that same module.
export function buildLegalSidebar(activeId: string): SidebarLink[] {
  return [
    {
      id: "legal-statement",
      label: "Legal Statement",
      href: "/terms",
      active: activeId === "legal-statement"
    },
    {
      id: "privacy-policy",
      label: "Privacy Policy",
      href: "/privacy",
      active: activeId === "privacy-policy"
    },
    {
      id: "refund-cancellation",
      label: "Refund & Cancellation Policy",
      href: "/cancellation",
      active: activeId === "refund-cancellation"
    },
    {
      id: "contact-us",
      label: "Contact Us",
      href: "/contact",
      active: activeId === "contact-us"
    },
    {
      id: "online-boutique-tandc",
      label: "Online Boutique Terms and Conditions",
      href: "/terms#online-boutique-tandc",
      active: activeId === "online-boutique-tandc"
    }
  ];
}
