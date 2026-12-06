"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { bottomNavItems } from "@/lib/navItems";

export function BottomNav() {
  const pathname = usePathname();

  // Home must match exactly, otherwise every page would count as Home
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav
      data-section="Bottom nav"
      aria-label="Main navigation"
      className="fixed inset-x-0 bottom-0 z-30 bg-black md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="flex h-15 items-center justify-around">
        {bottomNavItems.map((item) => {
          const active = isActive(item.href);
          const Icon = item.icon;

          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                aria-label={item.label}
                aria-current={active ? "page" : undefined}
                className="group relative flex h-15 items-center justify-center"
              >
                <Icon
                  size={26}
                  strokeWidth={active ? 2.5 : 2}
                  className={`transition-all duration-300 ease-in-out group-active:scale-90 ${
                    active ? "text-white" : "text-white/50 group-hover:text-white"
                  }`}
                />

                {active && (
                  <span className="bg-brand-pink absolute bottom-1.5 h-1 w-2 rounded-full" />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}