"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { TOOLS } from "./tools";

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center gap-0.5 sm:gap-1">
      {TOOLS.map((t) => {
        const active = pathname === t.href;
        return (
          <Link
            key={t.slug}
            href={t.href}
            aria-current={active ? "page" : undefined}
            className={`relative rounded-full px-2.5 py-2 text-[13px] font-medium transition sm:px-4 sm:text-sm ${
              active
                ? "bg-[#1F2430] text-white"
                : "text-[#4A5060] hover:bg-black/5 hover:text-[#1F2430]"
            }`}
          >
            {t.name}
          </Link>
        );
      })}
    </nav>
  );
}
