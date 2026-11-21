import Link from "next/link";
import { Logo } from "./SiteHeader";
import { TOOLS } from "./tools";

export default function SiteFooter() {
  return (
    <footer className="border-t border-black/5 bg-[#F3F1EC]">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-[1.5fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-7 text-[#6B7080]">
            幾個為了日常小事做的工具。打開就能用，不用註冊，也不會把你的資料傳到任何地方。
          </p>
        </div>
        <div>
          <p className="text-xs font-bold tracking-[0.3em] text-[#9A9EAB]">
            TOOLS
          </p>
          <ul className="mt-4 space-y-2.5">
            {TOOLS.map((t) => (
              <li key={t.slug}>
                <Link
                  href={t.href}
                  className="group inline-flex items-center gap-2 text-sm text-[#4A5060] transition hover:text-[#1F2430]"
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ background: t.accent }}
                  />
                  {t.name}
                  <span className="opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-black/5">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-[#9A9EAB]">
          © 2026 倬的小工具　·　Made with Next.js
        </p>
      </div>
    </footer>
  );
}
