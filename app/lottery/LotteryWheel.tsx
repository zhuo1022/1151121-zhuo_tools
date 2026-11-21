"use client";

import { useMemo, useState } from "react";

const DEFAULT_OPTIONS = [
  "便當",
  "滷肉飯",
  "牛肉麵",
  "水餃",
  "拉麵",
  "咖哩飯",
  "炒飯",
  "義大利麵",
  "麥當勞",
  "壽司",
  "自助餐",
  "雞肉飯",
  "鍋燒意麵",
  "麻辣燙",
  "越南河粉",
  "韓式拌飯",
  "排骨飯",
  "火鍋",
  "三明治",
  "炒麵",
];

const FOOD_EMOJI: Record<string, string> = {
  便當: "🍱",
  滷肉飯: "🍚",
  牛肉麵: "🍜",
  水餃: "🥟",
  拉麵: "🍜",
  咖哩飯: "🍛",
  炒飯: "🍳",
  義大利麵: "🍝",
  麥當勞: "🍔",
  壽司: "🍣",
  自助餐: "🥗",
  雞肉飯: "🍗",
  鍋燒意麵: "🍲",
  麻辣燙: "🌶️",
  越南河粉: "🍜",
  韓式拌飯: "🥘",
  排骨飯: "🍖",
  火鍋: "🫕",
  三明治: "🥪",
  炒麵: "🥡",
};

function emojiFor(name: string) {
  if (FOOD_EMOJI[name]) return FOOD_EMOJI[name];
  if (name.includes("麵")) return "🍜";
  if (name.includes("飯")) return "🍚";
  if (name.includes("鍋")) return "🍲";
  return "🍽️";
}

// 配色（奶油淺黃 + 香檳金）
const GOLD = "#D9A43A";
const GOLD_LIGHT = "#F4D68A";
const GOLD_DARK = "#A8761F";
const TEXT_BROWN = "#7A5520";
const SLICE_COLORS = ["#FFFFFF", "#FDF4DA"];
const SLICE_ODD_LAST = "#FAEDC6";
const SLICE_STROKE = "#F0DFAF";

const SIZE = 400;
const C = SIZE / 2;
const RIM_OUTER = 196;
const RADIUS = 176; // 扇形半徑
const SPIN_MS = 5000;

// 角度以「從正上方順時針」計算
function pointAt(deg: number, r: number) {
  const rad = (deg * Math.PI) / 180;
  // 四捨五入到小數 2 位，避免伺服器與瀏覽器浮點數誤差造成 hydration 錯誤
  const round = (v: number) => Math.round(v * 100) / 100;
  return { x: round(C + r * Math.sin(rad)), y: round(C - r * Math.cos(rad)) };
}

function slicePath(start: number, end: number) {
  const a = pointAt(start, RADIUS);
  const b = pointAt(end, RADIUS);
  const largeArc = end - start > 180 ? 1 : 0;
  return `M ${C} ${C} L ${a.x} ${a.y} A ${RADIUS} ${RADIUS} 0 ${largeArc} 1 ${b.x} ${b.y} Z`;
}

function truncate(name: string, max: number) {
  const chars = Array.from(name);
  return chars.length > max ? chars.slice(0, max - 1).join("") + "…" : name;
}

function sliceColor(i: number, n: number) {
  if (n % 2 === 1 && i === n - 1) return SLICE_ODD_LAST;
  return SLICE_COLORS[i % 2];
}

const cardClass =
  "rounded-3xl border border-[#F0E0B4] bg-white/75 p-6 shadow-[0_10px_30px_-12px_rgba(168,118,31,0.25)] backdrop-blur";

export default function LotteryWheel() {
  const [input, setInput] = useState(DEFAULT_OPTIONS.join("\n"));
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [pendingIndex, setPendingIndex] = useState<number | null>(null);
  const [winner, setWinner] = useState<string | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [removeWinner, setRemoveWinner] = useState(false);

  const names = useMemo(
    () =>
      input
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
    [input],
  );

  const n = names.length;
  const seg = n > 0 ? 360 / n : 360;
  const canSpin = !spinning && n >= 2;
  // 選項少：橫排大字；選項多：直排文字
  const horizontal = n <= 8;
  const vFont = n > 24 ? 11 : n > 16 ? 14 : 16;

  function spin() {
    if (!canSpin) return;
    setWinner(null);

    const index = Math.floor(Math.random() * n);
    // 落點在該格的 10%–90% 之間，避免停在邊界
    const target = index * seg + seg * (0.1 + Math.random() * 0.8);
    const current = ((rotation % 360) + 360) % 360;
    const delta = (360 - target - current + 720) % 360;
    const extraSpins = 5 + Math.floor(Math.random() * 3);

    setPendingIndex(index);
    setSpinning(true);
    setRotation(rotation + extraSpins * 360 + delta);
  }

  function handleSpinEnd() {
    if (!spinning || pendingIndex === null) return;
    const name = names[pendingIndex];
    setSpinning(false);
    setPendingIndex(null);
    setWinner(name);
    setHistory((h) => [name, ...h]);
  }

  function closeWinner() {
    if (removeWinner && winner) {
      const lines = input.split("\n");
      const idx = lines.findIndex((l) => l.trim() === winner);
      if (idx !== -1) {
        lines.splice(idx, 1);
        setInput(lines.join("\n"));
      }
    }
    setWinner(null);
  }

  return (
    <div className="relative z-10 grid w-full max-w-6xl justify-items-center gap-10 xl:grid-cols-[1fr_460px_1fr] xl:items-start">
      {/* 轉盤 */}
      <section className="flex w-full max-w-[460px] flex-col items-center xl:col-start-2">
        <div className="relative w-full">
          {/* 指針 */}
          <svg
            viewBox="0 0 40 50"
            className="absolute left-1/2 top-[0.5%] z-20 w-[10%] -translate-x-1/2 drop-shadow-[0_3px_4px_rgba(122,85,32,0.35)]"
            aria-hidden
          >
            <defs>
              <linearGradient id="pin" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={GOLD_LIGHT} />
                <stop offset="100%" stopColor={GOLD_DARK} />
              </linearGradient>
            </defs>
            <path
              d="M20 46 L6 14 A15 15 0 1 1 34 14 Z"
              fill="url(#pin)"
              stroke="#fff"
              strokeWidth={3}
              strokeLinejoin="round"
            />
            <circle cx={20} cy={14} r={5} fill="#fff" />
          </svg>

          <svg
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            className="h-auto w-full drop-shadow-[0_18px_30px_rgba(168,118,31,0.28)]"
            style={{
              transform: `rotate(${rotation}deg)`,
              transition: spinning
                ? `transform ${SPIN_MS}ms cubic-bezier(0.17, 0.67, 0.12, 0.99)`
                : "none",
            }}
            onTransitionEnd={handleSpinEnd}
          >
            <defs>
              <linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F8E2A0" />
                <stop offset="45%" stopColor={GOLD} />
                <stop offset="100%" stopColor={GOLD_DARK} />
              </linearGradient>
              <radialGradient id="sheen" cx="50%" cy="50%" r="50%">
                <stop offset="70%" stopColor="#000" stopOpacity={0} />
                <stop offset="100%" stopColor={GOLD_DARK} stopOpacity={0.12} />
              </radialGradient>
            </defs>

            {/* 外框 */}
            <circle cx={C} cy={C} r={RIM_OUTER} fill="url(#rim)" />
            <circle
              cx={C}
              cy={C}
              r={(RIM_OUTER + RADIUS) / 2}
              fill="none"
              stroke="#fff"
              strokeOpacity={0.55}
              strokeWidth={1.2}
            />

            {/* 扇形 */}
            {n <= 1 ? (
              <circle cx={C} cy={C} r={RADIUS} fill={SLICE_COLORS[0]} />
            ) : (
              names.map((_, i) => (
                <path
                  key={i}
                  d={slicePath(i * seg, (i + 1) * seg)}
                  fill={sliceColor(i, n)}
                  stroke={SLICE_STROKE}
                  strokeWidth={1}
                />
              ))
            )}
            {/* 內緣陰影，增加立體感 */}
            <circle cx={C} cy={C} r={RADIUS} fill="url(#sheen)" />

            {/* 文字與圖示 */}
            {names.map((name, i) => {
              const mid = n === 1 ? 0 : i * seg + seg / 2;
              const emoji = emojiFor(name);

              if (horizontal) {
                return (
                  <g key={i} transform={`rotate(${mid} ${C} ${C})`}>
                    <text
                      x={C}
                      y={C - RADIUS * 0.78}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize={28}
                    >
                      {emoji}
                    </text>
                    <text
                      x={C}
                      y={C - RADIUS * 0.55}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill={TEXT_BROWN}
                      fontSize={20}
                      fontWeight={700}
                      letterSpacing={1}
                    >
                      {truncate(name, 5)}
                    </text>
                  </g>
                );
              }

              const chars = Array.from(truncate(name, 5));
              const startR = RADIUS * 0.7;
              return (
                <g key={i} transform={`rotate(${mid} ${C} ${C})`}>
                  <text
                    x={C}
                    y={C - RADIUS * 0.87}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize={vFont + 3}
                  >
                    {emoji}
                  </text>
                  <text
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill={TEXT_BROWN}
                    fontSize={vFont}
                    fontWeight={700}
                  >
                    {chars.map((ch, j) => (
                      <tspan key={j} x={C} y={C - startR + j * vFont * 1.12}>
                        {ch}
                      </tspan>
                    ))}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* 中央 GO 按鈕（不跟著轉） */}
          <button
            onClick={spin}
            disabled={!canSpin}
            aria-label="開始轉盤"
            className="absolute left-1/2 top-1/2 z-20 flex aspect-square w-[24%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[5px] border-white bg-gradient-to-br from-[#F6D98C] via-[#DDA840] to-[#A8761F] text-2xl font-black tracking-widest text-white shadow-[0_8px_18px_-4px_rgba(122,85,32,0.55),inset_0_2px_4px_rgba(255,255,255,0.6)] ring-1 ring-[#E8CD86] transition hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:from-stone-200 disabled:via-stone-300 disabled:to-stone-400 disabled:hover:scale-100 sm:text-3xl"
          >
            {spinning ? "…" : "GO"}
          </button>
        </div>

        <button
          onClick={spin}
          disabled={!canSpin}
          className="mt-8 w-full rounded-full bg-gradient-to-r from-[#E6BC5C] via-[#D9A43A] to-[#B8862B] py-4 text-lg font-bold tracking-[0.2em] text-white shadow-[0_10px_24px_-8px_rgba(168,118,31,0.6)] transition hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:from-stone-300 disabled:via-stone-300 disabled:to-stone-400"
        >
          {spinning ? "決定中…" : "轉出今天的午餐"}
        </button>
        {n < 2 && (
          <p className="mt-3 text-sm text-[#A8761F]">請至少輸入 2 個選項</p>
        )}
      </section>

      {/* 右側：選項 + 紀錄 */}
      <aside className="flex w-full max-w-[460px] flex-col gap-6 xl:col-start-3 xl:w-80 xl:justify-self-start">
        <section className={cardClass}>
          <div className="mb-1 flex items-baseline justify-between">
            <h2 className="text-lg font-bold tracking-wide text-[#5C4520]">
              午餐選項
            </h2>
            <span className="text-sm text-[#A8761F]">共 {n} 項</span>
          </div>
          <p className="mb-4 text-xs tracking-wide text-[#A08550]">
            一行輸入一個選項
          </p>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={spinning}
            rows={10}
            className="w-full resize-y rounded-2xl border border-[#EBDAAE] bg-[#FFFDF6] p-3 leading-7 text-[#5C4520] outline-none transition focus:border-[#D9A43A] focus:ring-4 focus:ring-[#F6E4B0]/60 disabled:opacity-60"
            placeholder={"便當\n拉麵\n水餃"}
          />
          <label className="mt-4 flex cursor-pointer items-center gap-2 text-sm text-[#6E5428]">
            <input
              type="checkbox"
              checked={removeWinner}
              onChange={(e) => setRemoveWinner(e.target.checked)}
              className="h-4 w-4 accent-[#D9A43A]"
            />
            抽中後從選項移除
          </label>
          <div className="mt-5 flex gap-3">
            <button
              onClick={() => setInput("")}
              disabled={spinning || input === ""}
              className="flex-1 rounded-full border border-[#D9B566] py-2 text-sm font-medium text-[#A8761F] transition hover:bg-[#FDF4DA] disabled:opacity-40"
            >
              清空選項
            </button>
            <button
              onClick={() => setInput(DEFAULT_OPTIONS.join("\n"))}
              disabled={spinning}
              className="flex-1 rounded-full bg-[#D9A43A] py-2 text-sm font-medium text-white transition hover:bg-[#C28F2C] disabled:opacity-40"
            >
              恢復預設
            </button>
          </div>
        </section>

        {history.length > 0 && (
          <section className={cardClass}>
            <div className="mb-3 flex items-baseline justify-between">
              <h3 className="font-bold tracking-wide text-[#5C4520]">
                轉盤紀錄
              </h3>
              <button
                onClick={() => setHistory([])}
                className="text-xs text-[#A08550] underline-offset-4 hover:underline"
              >
                清除
              </button>
            </div>
            <ol className="divide-y divide-[#F3E6C4] text-sm text-[#6E5428]">
              {history.map((h, i) => (
                <li key={i} className="flex items-center justify-between py-2">
                  <span className="text-[#A08550]">
                    第 {history.length - i} 次
                  </span>
                  <span className="font-semibold text-[#5C4520]">
                    {emojiFor(h)} {h}
                  </span>
                </li>
              ))}
            </ol>
          </section>
        )}
      </aside>

      {/* 結果彈窗 */}
      {winner && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#3D2E17]/40 p-4 backdrop-blur-sm"
          onClick={closeWinner}
        >
          <div
            className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-[#F0E0B4] bg-gradient-to-b from-white to-[#FFF8E6] px-8 pb-8 pt-10 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#F4D68A] via-[#D9A43A] to-[#A8761F]" />
            <p className="text-xs font-semibold tracking-[0.35em] text-[#B8862B]">
              TODAY&apos;S LUNCH
            </p>
            <p className="mt-1 text-sm tracking-wide text-[#8C6A35]">
              今天午餐就吃
            </p>
            <div className="mt-6 text-6xl">{emojiFor(winner)}</div>
            <p className="mt-4 break-words text-4xl font-black tracking-wider text-[#5C4520]">
              {winner}
            </p>
            <button
              onClick={closeWinner}
              className="mt-8 rounded-full bg-gradient-to-r from-[#E6BC5C] via-[#D9A43A] to-[#B8862B] px-10 py-3 font-bold tracking-widest text-white shadow-[0_10px_24px_-8px_rgba(168,118,31,0.6)] transition hover:brightness-105"
            >
              就決定是你了！
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
