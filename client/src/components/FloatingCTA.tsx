"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PlusIcon, WhatsappIcon } from "./Icons";
import { siteLinks } from "@/lib/siteItems";

const buttonBase =
  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full p-0 md:h-9 md:w-9";

const iconSize = "h-5 w-5 md:h-6 md:w-6";

export function FloatingCta() {
  const pathname = usePathname();

  const onContact = pathname === "/contact";

  return (
    <div
      data-section="Floating CTA"
      className="fixed right-2 z-30 flex w-fit flex-col items-center gap-y-2 rounded-full bg-[#111111] p-1 bottom-[calc(4rem_+_env(safe-area-inset-bottom))] md:bottom-[calc(1rem_+_env(safe-area-inset-bottom))]"
    >
      {!onContact && (
        <Link
          href="/contact"
          aria-label="Book a demo"
          className={`${buttonBase} group bg-brand-pink md:translate-x-[0.03125rem] flex justify-center items-center`}
        >
          <PlusIcon
            strokeWidth={2.25}
            className={`${iconSize} text-white transition-transform duration-500 ease-in-out group-hover:scale-125 origin-center`}
          />
        </Link>
      )}

      <a
        href={siteLinks.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        data-section="WhatsApp button"
        aria-label="Chat with us on WhatsApp"
        className={`${buttonBase} group bg-white/5 text-white/50 md:translate-x-[0.03125rem]`}
      >
        <WhatsappIcon
          className={`${iconSize} transition-colors duration-500 ease-in-out group-hover:text-white`}
        />
      </a>
    </div>
  );
}