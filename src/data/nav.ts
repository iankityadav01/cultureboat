import type { NavItem } from "@/types";

export const primaryNavItems: NavItem[] = [
  { label: "Work", mobilePrefix: "01 · Work", href: "/work" },
  {
    label: "Services",
    mobilePrefix: "02 · Services",
    href: "/#services",
    // TODO: Point to dedicated /services page or cultreboat.com/services when built
    todoNote:
      "TODO: Links to #services section on Home; replace with /services when dedicated page exists.",
  },
  {
    label: "About",
    mobilePrefix: "03 · About",
    href: "/#manifesto",
    // TODO: Point to dedicated /about page or cultreboat.com/about when built
    todoNote:
      "TODO: Links to #manifesto section on Home; replace with /about when dedicated page exists.",
  },
  {
    label: "Contact",
    mobilePrefix: "04 · Contact",
    href: "#contact",
    // TODO: Point to dedicated /contact page or cultreboat.com/contact if separated later
    todoNote: "TODO: Anchors to the on-page contact section (#contact).",
  },
];

export const headerCta = {
  label: "Let's talk",
  href: "#contact",
};
