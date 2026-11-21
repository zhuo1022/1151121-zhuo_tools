"use client";

import { useEffect, useRef, useState } from "react";

type Level = {
  name: string;
  message: string;
  work: string;
  love: string;
  money: string;
  bad?: boolean;
};

// 七種籤，抽中機率均等（各 1/7）
const LEVELS: Level[] = [
  {
    name: "大吉",
    message: "鴻運當頭，心想事成",
    work: "表現亮眼，好機會主動找上門",
    love: "桃花朵朵開，感情甜蜜",
    money: "財運亨通，可能有意外之財",
  },
  {
    name: "中吉",
    message: "運勢上揚，努力會有好結果",
    work: "穩定前進，適合推動新計畫",
    love: "關係和諧，適合表達心意",
    money: "小有收穫，記得量入為出",
  },
  {
    name: "小吉",
    message: "小小的幸運就在身邊",
    work: "按部就班，事情會順利完成",
    love: "平淡中藏著小確幸",
    money: "收支平穩，不必擔心",
  },
  {
    name: "吉",
    message: "平順安穩的一天",
    work: "照自己的節奏走就對了",
    love: "多陪陪身邊重要的人",
    money: "穩穩的，適合存點錢",
  },
  {
    name: "末吉",
    message: "先蹲後跳，好運在後頭",
    work: "耐心處理細節，會有回報",
    love: "多一點體貼，感情會升溫",
    money: "避免衝動消費",
  },
  {
    name: "凶",
    message: "小心謹慎，凡事三思而後行",
    work: "容易出小錯，送出前多檢查",
    love: "說話留意語氣，避免誤會",
    money: "看緊荷包，不宜借貸",
    bad: true,
  },
  {
    name: "大凶",
    message: "物極必反，接下來只會更好",
    work: "先休息一下，別硬撐",
    love: "給彼此一點空間",
    money: "今天不適合花大錢",
    bad: true,
  },
];

const LUCKY_COLORS = [
  { name: "紅色", hex: "#D9534F" },
  { name: "橘色", hex: "#EE8A4B" },
  { name: "綠色", hex: "#5DA77A" },
  { name: "藍色", hex: "#4A7FD1" },
  { name: "紫色", hex: "#8466C9" },
  { name: "粉紅色", hex: "#EE9DB8" },
  { name: "白色", hex: "#FFFFFF" },
  { name: "黑色", hex: "#2B2B2B" },
  { name: "灰色", hex: "#9CA3AF" },
  { name: "金色", hex: "#C9A54B" },
];

type Result = {
  level: Level;
  stick: number;
  luckyColor: (typeof LUCKY_COLORS)[number];
  luckyNumber: number;
};

type Phase = "idle" | "shaking" | "rising" | "done";

const SHAKE_MS = 1400;
const RISE_MS = 900;

// 配色（墨藍 + 米白 + 朱紅點綴）
const INK = "#2E3A59";
const PAPER = "#F6F4EE";
const VERMILION = "#C8553D";
const SLATE = "#7C8398";

// 籤筒圖（與首頁圖示同款），內部座標 x 20–180、y 6–220
const STICK_ANGLES = [-20, -10, 10, 20];

function Stick({ angle }: { angle: number }) {
  return (
    <g transform={`rotate(${angle} 100 190)`}>
      <rect
        x={92}
        y={34}
        width={16}
        height={160}
        rx={4}
        fill="url(#ft-stick)"
        stroke={INK}
        strokeWidth={2.2}
      />
      <line
        x1={100}
        y1={44}
        x2={100}
        y2={86}
        stroke={INK}
        strokeOpacity={0.15}
        strokeWidth={1.5}
      />
    </g>
  );
}

function ChosenStick() {
  return (
    <g>
      <rect
        x={91}
        y={30}
        width={18}
        height={160}
        rx={4}
        fill="url(#ft-stick)"
        stroke={INK}
        strokeWidth={2.2}
      />
      <path
        d="M91 34 Q91 30 95 30 H105 Q109 30 109 34 V52 H91 Z"
        fill={VERMILION}
        stroke={INK}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
    </g>
  );
}

export default function Fortune() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [result, setResult] = useState<Result | null>(null);
  const [open, setOpen] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const list = timers.current;
    return () => list.forEach(clearTimeout);
  }, []);

  // 按 Esc 關閉籤詩
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const busy = phase === "shaking" || phase === "rising";
  const raised = phase === "rising" || phase === "done";

  function draw() {
    if (busy) return;
    const next: Result = {
      level: LEVELS[Math.floor(Math.random() * LEVELS.length)],
      stick: 1 + Math.floor(Math.random() * 100),
      luckyColor: LUCKY_COLORS[Math.floor(Math.random() * LUCKY_COLORS.length)],
      luckyNumber: 1 + Math.floor(Math.random() * 9),
    };
    setOpen(false);
    setResult(null);
    setPhase("shaking");
    timers.current.push(
      setTimeout(() => setPhase("rising"), SHAKE_MS),
      setTimeout(() => {
        setResult(next);
        setPhase("done");
        setOpen(true);
      }, SHAKE_MS + RISE_MS),
    );
  }

  const status =
    phase === "shaking"
      ? "集氣中…"
      : phase === "rising"
        ? "出籤了"
        : phase === "done" && result
          ? result.level.bad
            ? "壞運退散，好運在後頭"
            : "好運降臨"
          : "心中默念想問的事，輕輕搖一搖";

  const accent = result?.level.bad ? SLATE : INK;

  return (
    <div className="relative flex w-full max-w-md flex-col items-center">
      <style>{`
        @keyframes fortune-shake {
          0%, 100% { transform: rotate(0deg) translateX(0); }
          25% { transform: rotate(-9deg) translateX(-4px); }
          75% { transform: rotate(9deg) translateX(4px); }
        }
        @keyframes fortune-wave {
          0%, 100% { opacity: 0.15; }
          50% { opacity: 0.6; }
        }
        @keyframes fortune-pop {
          0% { opacity: 0; transform: translateY(18px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* 標題 */}
      <div className="mb-3 flex items-center gap-3 text-[11px] font-semibold tracking-[0.4em] text-[#8A90A6]">
        <span className="h-px w-8 bg-[#B9BED0]" />
        OMIKUJI
        <span className="h-px w-8 bg-[#B9BED0]" />
      </div>
      <h1 className="text-5xl font-black tracking-[0.18em] text-[#2E3A59] sm:text-6xl">
        好運抽籤
      </h1>

      {/* 籤筒 */}
      <button
        onClick={draw}
        disabled={busy}
        aria-label="搖籤筒抽籤"
        className="relative mt-6 h-72 w-60 disabled:cursor-wait"
      >
        <svg viewBox="0 0 240 300" className="h-full w-full" aria-hidden>
          <defs>
            <linearGradient id="ft-tube" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#1E2740" />
              <stop offset="35%" stopColor="#3E4E7A" />
              <stop offset="60%" stopColor={INK} />
              <stop offset="100%" stopColor="#171E33" />
            </linearGradient>
            <linearGradient id="ft-stick" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#E9E5DA" />
            </linearGradient>
          </defs>

          {/* 地面陰影 */}
          <ellipse cx={120} cy={286} rx={66} ry={6} fill={INK} opacity={0.18} />

          {/* 搖動線（只在搖的時候出現） */}
          <g
            fill="none"
            stroke={INK}
            strokeWidth={2.5}
            strokeLinecap="round"
            style={{
              opacity: phase === "shaking" ? 1 : 0,
              transition: "opacity 0.2s",
              animation:
                phase === "shaking"
                  ? "fortune-wave 0.35s ease-in-out infinite"
                  : undefined,
            }}
          >
            <path d="M32 200 Q 22 168 36 140" />
            <path d="M18 210 Q 4 168 22 130" />
            <path d="M208 200 Q 218 168 204 140" />
            <path d="M222 210 Q 236 168 218 130" />
          </g>

          <g
            style={{
              transformBox: "fill-box",
              transformOrigin: "50% 100%",
              animation:
                phase === "shaking"
                  ? "fortune-shake 0.3s ease-in-out infinite"
                  : undefined,
            }}
          >
            <g transform="translate(-5 20.5) scale(1.25)">
              {/* 筒口內側 */}
              <ellipse cx={100} cy={92} rx={60} ry={10} fill="#141A2C" />

              {STICK_ANGLES.map((a) => (
                <Stick key={a} angle={a} />
              ))}
              <g
                style={{
                  transform: raised ? "translateY(-30px)" : "translateY(0)",
                  transition: "transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1.2)",
                }}
              >
                <ChosenStick />
              </g>

              {/* 筒身（上緣是弧形，籤看起來從筒口伸出） */}
              <path
                d="M40 92 A60 10 0 0 0 160 92 L153 199 Q152 208 143 208 H57 Q48 208 47 199 Z"
                fill="url(#ft-tube)"
              />
              <path
                d="M40 92 A60 10 0 0 0 160 92"
                fill="none"
                stroke="#6A7BA8"
                strokeWidth={2}
              />
              <rect
                x={56}
                y={106}
                width={9}
                height={90}
                rx={4.5}
                fill="#fff"
                opacity={0.12}
              />
              <path
                d="M42 113 A58 9 0 0 0 158 113"
                fill="none"
                stroke={VERMILION}
                strokeWidth={3}
              />
              <path
                d="M47 187 A53 8 0 0 0 153 187"
                fill="none"
                stroke={VERMILION}
                strokeWidth={3}
              />

              {/* 直式籤條 */}
              <rect
                x={83}
                y={124}
                width={34}
                height={62}
                rx={3}
                fill={PAPER}
                stroke="#E3DCCB"
                strokeWidth={1}
              />
              <rect
                x={86}
                y={127}
                width={28}
                height={56}
                rx={2}
                fill="none"
                stroke={VERMILION}
                strokeWidth={0.8}
              />
              {["好", "運", "籤"].map((ch, i) => (
                <text
                  key={ch}
                  x={100}
                  y={140 + i * 15.5}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize={14}
                  fontWeight={900}
                  fill={INK}
                >
                  {ch}
                </text>
              ))}
            </g>
          </g>
        </svg>
      </button>

      <p className="mt-2 h-5 text-sm tracking-wider text-[#6B7390]">{status}</p>

      <button
        onClick={draw}
        disabled={busy}
        className="mt-6 h-13 min-w-48 rounded-full bg-[#2E3A59] px-10 py-3.5 text-base font-bold tracking-[0.35em] text-white shadow-[0_12px_24px_-10px_rgba(31,40,66,0.7)] transition hover:bg-[#3A4870] active:scale-95 disabled:cursor-wait disabled:opacity-60"
      >
        {busy ? "搖籤中" : result ? "再抽一次" : "搖一搖"}
      </button>
      {result && phase === "done" && !open && (
        <button
          onClick={() => setOpen(true)}
          className="mt-4 text-sm tracking-wider text-[#6B7390] underline-offset-4 hover:text-[#2E3A59] hover:underline"
        >
          再看一次籤詩
        </button>
      )}

      {/* 籤詩（彈出視窗） */}
      {result && phase === "done" && open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#1F2842]/45 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="籤詩"
        >
          <div
            className="my-auto w-full max-w-md rounded-2xl bg-white p-2 shadow-[0_30px_60px_-20px_rgba(31,40,66,0.55)]"
            style={{ animation: "fortune-pop 0.45s ease-out" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative rounded-xl border border-[#DADDE7] px-7 pb-7 pt-6">
              <div className="flex items-start justify-between">
                <span className="text-xs tracking-[0.3em] text-[#9AA0B4]">
                  第 {result.stick} 籤
                </span>
                {/* 印章 */}
                <span
                  className="flex h-12 w-12 -rotate-6 items-center justify-center rounded-md border-2 text-sm font-black leading-tight"
                  style={{ borderColor: VERMILION, color: VERMILION }}
                >
                  今日
                  <br />
                  運勢
                </span>
              </div>

              <p
                className="-mt-2 text-center text-7xl font-black tracking-[0.2em]"
                style={{ color: accent }}
              >
                {result.level.name}
              </p>
              <p className="mt-4 text-center text-lg tracking-wider text-[#3F4A68]">
                {result.level.message}
              </p>

              <div className="my-6 flex items-center gap-3">
                <span className="h-px flex-1 bg-[#E3E5EC]" />
                <span className="text-[10px]" style={{ color: VERMILION }}>
                  ◆
                </span>
                <span className="h-px flex-1 bg-[#E3E5EC]" />
              </div>

              <dl className="space-y-3 text-sm">
                {(
                  [
                    ["工作", result.level.work],
                    ["感情", result.level.love],
                    ["財運", result.level.money],
                  ] as const
                ).map(([label, text]) => (
                  <div key={label} className="flex gap-4">
                    <dt className="w-10 shrink-0 font-bold tracking-widest text-[#9AA0B4]">
                      {label}
                    </dt>
                    <dd className="text-[#2E3A59]">{text}</dd>
                  </div>
                ))}
                <div className="flex gap-4">
                  <dt className="w-10 shrink-0 font-bold tracking-widest text-[#9AA0B4]">
                    幸運
                  </dt>
                  <dd className="flex items-center gap-2 text-[#2E3A59]">
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-black/10"
                      style={{ background: result.luckyColor.hex }}
                    />
                    {result.luckyColor.name}
                    <span className="mx-1 text-[#C9CCD8]">|</span>
                    數字 {result.luckyNumber}
                  </dd>
                </div>
              </dl>

              {result.level.bad && (
                <p className="mt-6 text-center text-xs tracking-wide text-[#9AA0B4]">
                  抽到凶籤別擔心，把壞運留在這裡，好運就在下一次
                </p>
              )}

              <div className="mt-7 flex gap-3">
                <button
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-full border border-[#D5D9E4] py-3 text-sm font-bold tracking-[0.2em] text-[#2E3A59] transition hover:bg-[#F3F4F8]"
                >
                  收下籤詩
                </button>
                <button
                  onClick={draw}
                  className="flex-1 rounded-full bg-[#2E3A59] py-3 text-sm font-bold tracking-[0.2em] text-white transition hover:bg-[#3A4870]"
                >
                  再抽一次
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
