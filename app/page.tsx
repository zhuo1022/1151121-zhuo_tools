import Link from "next/link";
import SiteFooter from "./components/SiteFooter";
import { TOOLS, type Tool } from "./components/tools";
import { FortuneArt, TomatoArt, WheelArt } from "./components/ToolArt";

function ToolIllustration({ slug, size }: { slug: string; size: string }) {
  if (slug === "lunch") return <WheelArt className={`${size} text-sm`} />;
  if (slug === "pomodoro") return <TomatoArt className={size} />;
  return <FortuneArt className="h-44 w-44" />;
}

function ToolCard({ tool, index }: { tool: Tool; index: number }) {
  return (
    <Link
      href={tool.href}
      className="group relative flex flex-col overflow-hidden rounded-[28px] border border-black/5 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-20px_rgba(31,36,48,0.3)]"
    >
      {/* 插圖區 */}
      <div
        className="relative flex h-56 items-center justify-center overflow-hidden"
        style={{ background: tool.bg }}
      >
        <span
          className="absolute left-5 top-4 text-xs font-bold tracking-[0.3em]"
          style={{ color: tool.accent }}
        >
          0{index + 1}
        </span>
        <div
          aria-hidden
          className="absolute -bottom-16 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-white/50 blur-2xl"
        />
        <div className="relative transition duration-500 group-hover:-rotate-3 group-hover:scale-110">
          <ToolIllustration slug={tool.slug} size="h-36 w-36" />
        </div>
      </div>

      {/* 文字區 */}
      <div className="flex flex-1 flex-col p-7">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#9A9EAB]">
          {tool.en}
        </p>
        <h3 className="mt-2 text-2xl font-black tracking-wider text-[#1F2430]">
          {tool.name}
        </h3>
        <p className="mt-1 text-sm font-medium" style={{ color: tool.accent }}>
          {tool.tagline}
        </p>
        <p className="mt-4 text-sm leading-7 text-[#5F6474]">
          {tool.description}
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {tool.features.map((f) => (
            <li
              key={f}
              className="rounded-full px-3 py-1 text-xs font-medium"
              style={{ background: tool.bg, color: tool.ink }}
            >
              {f}
            </li>
          ))}
        </ul>
        <span className="mt-auto flex items-center gap-2 pt-7 text-sm font-bold text-[#1F2430]">
          開始使用
          <span
            className="flex h-7 w-7 items-center justify-center rounded-full text-white transition group-hover:translate-x-1"
            style={{ background: tool.accent }}
          >
            →
          </span>
        </span>
      </div>
    </Link>
  );
}

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-[#FAF9F6] font-sans text-[#1F2430]">
      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.35]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, #C9C6BD 1px, transparent 0)",
              backgroundSize: "24px 24px",
              maskImage:
                "radial-gradient(ellipse at 70% 40%, black 20%, transparent 70%)",
            }}
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-16 md:grid-cols-[1.1fr_1fr] md:pb-28 md:pt-24">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-4 py-1.5 text-xs font-semibold tracking-[0.25em] text-[#6B7080]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E5575C]" />
                ZHUO&apos;S TOOLBOX
              </p>
              <h1 className="mt-6 text-5xl font-black leading-[1.15] tracking-wider sm:text-7xl">
                倬的
                <br />
                <span className="relative isolate inline-block">
                  小工具
                  <span
                    aria-hidden
                    className="absolute -bottom-1 left-0 -z-10 h-4 w-full rounded-full bg-[#FFD9C9] sm:h-5"
                  />
                </span>
              </h1>
              <p className="mt-7 max-w-md text-base leading-8 text-[#5F6474] sm:text-lg">
                午餐不知道吃什麼、工作總是分心、想知道今天運氣好不好——
                這裡有三個小工具，幫你把這些日常小事變簡單一點。
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#tools"
                  className="rounded-full bg-[#1F2430] px-7 py-3.5 text-sm font-bold tracking-wider text-white shadow-[0_12px_24px_-12px_rgba(31,36,48,0.8)] transition hover:bg-[#363D4F]"
                >
                  看看有哪些工具
                </a>
                <Link
                  href="/lottery"
                  className="rounded-full border border-black/10 bg-white px-7 py-3.5 text-sm font-bold tracking-wider text-[#1F2430] transition hover:border-black/20"
                >
                  先決定午餐 🍱
                </Link>
              </div>
            </div>

            {/* 拼貼插圖 */}
            <div className="relative mx-auto h-[340px] w-full max-w-[420px] sm:h-[400px]">
              <Link
                href="/lottery"
                aria-label="要吃什麼？"
                className="absolute left-0 top-4 flex h-44 w-44 rotate-[-8deg] items-center justify-center rounded-[28px] bg-[#FFF6E3] shadow-[0_20px_40px_-20px_rgba(168,118,31,0.5)] transition hover:rotate-[-4deg] hover:scale-105 sm:h-52 sm:w-52"
              >
                <WheelArt className="w-[70%] text-sm" />
              </Link>
              <Link
                href="/pomodoro"
                aria-label="番茄鐘"
                className="absolute right-0 top-0 flex h-40 w-40 rotate-[7deg] items-center justify-center rounded-[28px] bg-[#FFEDEB] shadow-[0_20px_40px_-20px_rgba(229,87,92,0.5)] transition hover:rotate-[3deg] hover:scale-105 sm:h-48 sm:w-48"
              >
                <TomatoArt className="w-[72%]" />
              </Link>
              <Link
                href="/fortune"
                aria-label="好運抽籤"
                className="absolute bottom-0 left-1/2 flex h-44 w-44 -translate-x-[40%] rotate-[3deg] items-center justify-center rounded-[28px] bg-[#E9ECF5] shadow-[0_20px_40px_-20px_rgba(46,58,89,0.5)] transition hover:rotate-0 hover:scale-105 sm:h-52 sm:w-52"
              >
                <FortuneArt className="h-[88%]" />
              </Link>
              <span
                aria-hidden
                className="absolute right-6 bottom-16 text-2xl text-[#E5575C]/50"
              >
                ✦
              </span>
              <span
                aria-hidden
                className="absolute left-8 bottom-10 text-lg text-[#C9932F]/50"
              >
                ✦
              </span>
            </div>
          </div>
        </section>

        {/* 工具列表 */}
        <section
          id="tools"
          className="scroll-mt-20 border-t border-black/5 bg-white/60"
        >
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-bold tracking-[0.35em] text-[#9A9EAB]">
                  THE TOOLS
                </p>
                <h2 className="mt-3 text-3xl font-black tracking-wider sm:text-4xl">
                  三個小工具，各有各的用處
                </h2>
              </div>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {TOOLS.map((t, i) => (
                <ToolCard key={t.slug} tool={t} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* 特色 */}
        <section className="mx-auto max-w-6xl px-5 py-20">
          <div className="grid gap-px overflow-hidden rounded-[28px] border border-black/5 bg-black/5 sm:grid-cols-3">
            {[
              {
                icon: "⚡",
                title: "打開就能用",
                text: "不用下載、不用安裝，用瀏覽器打開網址就好。",
              },
              {
                icon: "🔒",
                title: "不用註冊",
                text: "沒有帳號、沒有登入，你的輸入只留在自己的瀏覽器裡。",
              },
              {
                icon: "🎨",
                title: "簡單好看",
                text: "每個工具都有自己的風格，用起來輕鬆又不複雜。",
              },
            ].map((f) => (
              <div key={f.title} className="bg-[#FAF9F6] p-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-xl shadow-sm">
                  {f.icon}
                </span>
                <h3 className="mt-5 text-lg font-bold tracking-wide">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-[#6B7080]">
                  {f.text}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
