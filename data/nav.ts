import { NAV_IDS } from "@/lib/constants";

export type NavItem = {
  id: string;
  href: string;
  labelKey: "home" | "services" | "packages" | "work" | "contact";
};

export const NAV_ITEMS: NavItem[] = [
  { id: NAV_IDS.home, href: `#${NAV_IDS.home}`, labelKey: "home" },
  { id: NAV_IDS.services, href: `#${NAV_IDS.services}`, labelKey: "services" },
  { id: NAV_IDS.packages, href: `#${NAV_IDS.packages}`, labelKey: "packages" },
  { id: NAV_IDS.work, href: `#${NAV_IDS.work}`, labelKey: "work" },
  { id: NAV_IDS.contact, href: `#${NAV_IDS.contact}`, labelKey: "contact" },
];
