import type { SidebarLink } from "./legal-statement-layout";

// Shared sidebar builder — lives in a non-"use client" file so it can be
// called from server components. All policy pages use this to render an
// identical left-column navigation, with the current page marked as
// `active` for the current-page emphasis in the layout.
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
      id: "payment-policy",
      label: "Payment Policy",
      href: "/payment-policy",
      active: activeId === "payment-policy"
    },
    {
      id: "shipping-policy",
      label: "Shipping Policy",
      href: "/shipping-policy",
      active: activeId === "shipping-policy"
    },
    {
      id: "returns-policy",
      label: "Return, Refund & Replacement Policy",
      href: "/returns",
      active: activeId === "returns-policy"
    },
    {
      id: "refund-cancellation",
      label: "Cancellation Policy",
      href: "/cancellation",
      active: activeId === "refund-cancellation"
    },
    {
      id: "care-restoration",
      label: "Care & Restoration",
      href: "/care",
      active: activeId === "care-restoration"
    },
    {
      id: "faq",
      label: "FAQ's",
      href: "/faq",
      active: activeId === "faq"
    },
    {
      id: "contact-us",
      label: "Contact Us",
      href: "/contact",
      active: activeId === "contact-us"
    }
  ];
}
