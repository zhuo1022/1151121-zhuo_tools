import type { Metadata } from "next";
import LotteryWheel from "./LotteryWheel";

export const metadata: Metadata = {
  title: "要吃什麼？ | zhuo_tools",
  description: "選擇困難？轉一下轉盤決定午餐吃什麼",
};

const SPARKLES = [
  { className: "left-[8%] top-[10%] text-3xl" },
  { className: "right-[10%] top-[14%] text-xl" },
  { className: "left-[12%] bottom-[20%] text-lg" },
  { className: "right-[7%] bottom-[26%] text-2xl" },
];

export default function LotteryPage() {
  return (
    <main className="relative flex flex-1 flex-col items-center overflow-hidden bg-gradient-to-b from-[#FFFDF7] via-[#FFF8E6] to-[#FBEFCF] px-4 py-12 font-sans text-[#5C4520]">
      {/* 柔和光暈 */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-10%] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#FFE9A8]/40 blur-3xl"
      />
      {SPARKLES.map((s, i) => (
        <span
          key={i}
          aria-hidden
          className={`pointer-events-none absolute select-none text-[#E2BC63]/60 ${s.className}`}
        >
          ✦
        </span>
      ))}

      <div className="relative mb-3 flex items-center gap-3 text-xs font-semibold tracking-[0.35em] text-[#B8862B]">
        <span className="h-px w-8 bg-[#D9B566]" />
        LUNCH ROULETTE
        <span className="h-px w-8 bg-[#D9B566]" />
      </div>
      <h1 className="relative mb-3 bg-gradient-to-b from-[#D6A23D] to-[#94641C] bg-clip-text pb-1 text-5xl font-black tracking-wider text-transparent drop-shadow-[0_2px_0_rgba(255,255,255,0.9)] sm:text-6xl">
        要吃什麼？
      </h1>
      <p className="relative mb-10 text-base tracking-wide text-[#8C6A35]">
        選擇困難不用煩，轉一下就決定
      </p>

      <LotteryWheel />
    </main>
  );
}
