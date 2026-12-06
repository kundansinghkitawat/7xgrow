import type { ComponentType } from "react";
import {
  HomeIcon,
  ServicesIcon,
  AboutIcon,
  BlogIcon,
  CasesIcon,
  ContactIcon,
  type Props as IconProps,
} from "@/components/Icons";


export type NavItem = {
  label: string;
  href: string;
  icon: ComponentType<IconProps>;
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/", icon: HomeIcon },
  { label: "About", href: "/about", icon: AboutIcon },
  { label: "Services", href: "/services", icon: ServicesIcon },
  { label: "Blog", href: "/blog", icon: BlogIcon },
  { label: "Cases", href: "/cases", icon: CasesIcon },
  { label: "Contact", href: "/contact", icon: ContactIcon },
];

export const bottomNavItems: NavItem[] = navItems.filter(
  (item) => item.href !== "/contact"
);