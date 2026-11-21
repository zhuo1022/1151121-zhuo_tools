import type { Metadata } from "next";
import Pomodoro from "./Pomodoro";

export const metadata: Metadata = {
  title: "番茄鐘 | zhuo_tools",
  description: "番茄工作法計時器，幫助你專注工作",
};

export default function PomodoroPage() {
  return (
    <main className="relative flex flex-1 flex-col items-center overflow-hidden bg-gradient-to-b from-[#FFF8F6] via-[#FFEEEB] to-[#FFDEDA] px-4 py-12 font-sans text-[#7A3B3B]">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-12%] h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-[#FFC9C4]/40 blur-3xl"
      />

      <div className="relative mb-3 flex items-center gap-3 text-xs font-semibold tracking-[0.35em] text-[#D27C78]">
        <span className="h-px w-8 bg-[#F0B3AE]" />
        POMODORO TIMER
        <span className="h-px w-8 bg-[#F0B3AE]" />
      </div>
      <h1 className="relative mb-3 pb-1 text-5xl font-black tracking-wider text-[#E5575C] sm:text-6xl">
        番茄鐘
      </h1>
      <p className="relative mb-10 text-base tracking-wide text-[#B97470]">
        專心一顆番茄的時間，然後好好休息
      </p>

      <Pomodoro />
    </main>
  );
}
