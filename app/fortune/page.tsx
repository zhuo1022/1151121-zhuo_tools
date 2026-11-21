import type { Metadata } from "next";
import Fortune from "./Fortune";

export const metadata: Metadata = {
  title: "好運抽籤 | zhuo_tools",
  description: "搖一搖籤筒，看看今天的運勢",
};

export default function FortunePage() {
  return (
    <main className="relative flex flex-1 flex-col items-center overflow-hidden bg-gradient-to-b from-[#F8F7F4] via-[#F1F0F3] to-[#E6E7EE] px-4 py-12 font-sans text-[#2E3A59]">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-14%] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#DADFF0]/60 blur-3xl"
      />
      <Fortune />
    </main>
  );
}
