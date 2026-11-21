import Link from "next/link";
import NavLinks from "./NavLinks";

function ToolIcon() {
  // 扳手圖示
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  );
}

export function Logo({
  hideTextOnMobile = false,
}: {
  hideTextOnMobile?: boolean;
}) {
  return (
    <Link
      href="/"
      className="group flex shrink-0 items-center gap-2.5"
      aria-label="倬的小工具 首頁"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1F2430] text-white transition group-hover:rotate-[-12deg]">
        <ToolIcon />
      </span>
      <span
        className={`text-base font-bold tracking-wider text-[#1F2430] ${
          hideTextOnMobile ? "hidden sm:inline" : ""
        }`}
      >
        倬的小工具
      </span>
    </Link>
  );
}

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-[#FAF9F6]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-5">
        <Logo hideTextOnMobile />
        <NavLinks />
      </div>
    </header>
  );
}
