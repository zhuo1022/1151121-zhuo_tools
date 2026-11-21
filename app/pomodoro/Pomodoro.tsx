"use client";

import { useEffect, useRef, useState } from "react";

type Mode = "focus" | "short" | "long";

const MODES: Record<
  Mode,
  { label: string; hint: string; fill: string; light: string; dark: string }
> = {
  focus: {
    label: "專注",
    hint: "專心中，番茄慢慢變紅囉",
    fill: "#FF6F6F",
    light: "#FFB3AF",
    dark: "#E04B50",
  },
  short: {
    label: "短休息",
    hint: "起來走走、喝口水",
    fill: "#7FD4A9",
    light: "#C6EED9",
    dark: "#4CAE7F",
  },
  long: {
    label: "長休息",
    hint: "好好放鬆，你做得很好",
    fill: "#FFB36E",
    light: "#FFDAB5",
    dark: "#E58A3A",
  },
};

const DEFAULT_MINUTES: Record<Mode, number> = { focus: 25, short: 5, long: 15 };

// 番茄外形（viewBox 0 0 300 300）
const BODY_PATH =
  "M150 72 C 215 60, 280 100, 280 172 C 280 242, 220 286, 150 286 C 80 286, 20 242, 20 172 C 20 100, 85 60, 150 72 Z";
const BODY_TOP = 62;
const BODY_BOTTOM = 286;
const BODY_H = BODY_BOTTOM - BODY_TOP;

// 葉子（座標事先算好，避免 hydration 浮點誤差）
const LEAVES = [
  { cx: 130.7, cy: 70.2, rx: 22, a: 165 },
  { cx: 132.7, cy: 56, rx: 20, a: 210 },
  { cx: 167.3, cy: 56, rx: 20, a: 330 },
  { cx: 169.3, cy: 70.2, rx: 22, a: 15 },
  { cx: 150, cy: 82, rx: 14, a: 90 },
];

function formatTime(ms: number) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function playChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    const ctx = new AudioCtx();
    [0, 0.25, 0.5].forEach((offset, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = [880, 988, 1175][i];
      const t = ctx.currentTime + offset;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.3, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.65);
    });
    setTimeout(() => ctx.close(), 1500);
  } catch {
    // 瀏覽器不支援音效時就略過
  }
}

function notify(title: string, body: string) {
  try {
    if (
      "Notification" in window &&
      Notification.permission === "granted" &&
      document.hidden
    ) {
      new Notification(title, { body });
    }
  } catch {
    // 略過
  }
}

export default function Pomodoro() {
  const [minutes, setMinutes] = useState(DEFAULT_MINUTES);
  const [longEvery, setLongEvery] = useState(4);
  const [autoStart, setAutoStart] = useState(false);
  const [soundOn, setSoundOn] = useState(true);

  const [mode, setMode] = useState<Mode>("focus");
  const [remainingMs, setRemainingMs] = useState(DEFAULT_MINUTES.focus * 60000);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(0);

  const endAt = useRef<number | null>(null);
  const onCompleteRef = useRef<() => void>(() => {});

  const cfg = MODES[mode];
  const totalMs = minutes[mode] * 60000;
  const progress =
    totalMs > 0 ? Math.min(1, Math.max(0, 1 - remainingMs / totalMs)) : 0;
  const paused = !running && remainingMs < totalMs;
  // 長休息時顯示滿格
  const cyclePos =
    mode === "long" && completed > 0 && completed % longEvery === 0
      ? longEvery
      : completed % longEvery;

  function switchMode(next: Mode, start: boolean) {
    const ms = minutes[next] * 60000;
    setMode(next);
    setRemainingMs(ms);
    if (start) {
      endAt.current = Date.now() + ms;
      setRunning(true);
    } else {
      endAt.current = null;
      setRunning(false);
    }
  }

  function nextMode(countFocus: boolean): Mode {
    if (mode !== "focus") return "focus";
    if (!countFocus) return "short";
    const newCount = completed + 1;
    setCompleted(newCount);
    return newCount % longEvery === 0 ? "long" : "short";
  }

  function handleComplete() {
    if (soundOn) playChime();
    if (mode === "focus") {
      notify("🍅 專注時間結束！", "休息一下吧 ☕");
    } else {
      notify("休息結束！", "準備好再專注一顆番茄 💪");
    }
    switchMode(nextMode(true), autoStart);
  }

  // 讓計時器永遠呼叫到最新的 handleComplete
  useEffect(() => {
    onCompleteRef.current = handleComplete;
  });

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      if (endAt.current === null) return;
      const left = endAt.current - Date.now();
      if (left <= 0) {
        endAt.current = null;
        onCompleteRef.current();
      } else {
        setRemainingMs(left);
      }
    }, 200);
    return () => clearInterval(id);
  }, [running]);

  // 分頁標題顯示倒數
  useEffect(() => {
    document.title = running
      ? `${formatTime(remainingMs)} · ${cfg.label}`
      : "番茄鐘 | zhuo_tools";
  }, [remainingMs, running, cfg.label]);

  useEffect(() => {
    return () => {
      document.title = "zhuo_tools";
    };
  }, []);

  function start() {
    if (running || remainingMs <= 0) return;
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission().catch(() => {});
    }
    endAt.current = Date.now() + remainingMs;
    setRunning(true);
  }

  function pause() {
    if (!running) return;
    if (endAt.current !== null) {
      setRemainingMs(Math.max(0, endAt.current - Date.now()));
    }
    endAt.current = null;
    setRunning(false);
  }

  // 重新開始：時間歸回完整長度並立刻開始計時
  function restart() {
    endAt.current = Date.now() + totalMs;
    setRemainingMs(totalMs);
    setRunning(true);
  }

  function updateMinutes(m: Mode, value: number) {
    const v = Math.min(120, Math.max(1, Math.round(value) || 1));
    setMinutes((prev) => ({ ...prev, [m]: v }));
    if (m === mode && !running) setRemainingMs(v * 60000);
  }

  return (
    <div className="relative z-10 flex w-full max-w-md flex-col items-center">
      {/* 模式切換 */}
      <div className="mb-4 flex rounded-full bg-white/70 p-1 shadow-[0_4px_14px_-6px_rgba(224,75,80,0.3)] backdrop-blur">
        {(Object.keys(MODES) as Mode[]).map((m) => (
          <button
            key={m}
            onClick={() => switchMode(m, false)}
            className="rounded-full px-5 py-2 text-sm font-bold tracking-wide transition"
            style={
              m === mode
                ? { background: MODES[m].fill, color: "#fff" }
                : { color: "#C28480" }
            }
          >
            {MODES[m].label}
          </button>
        ))}
      </div>

      {/* 番茄計時器 */}
      <div className="relative aspect-square w-full max-w-[340px]">
        <svg
          viewBox="0 0 300 300"
          className="h-full w-full drop-shadow-[0_16px_24px_rgba(224,75,80,0.25)]"
          aria-hidden
        >
          <defs>
            <clipPath id="tomato-body">
              <path d={BODY_PATH} />
            </clipPath>
            <linearGradient id="tomato-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={cfg.fill} />
              <stop offset="100%" stopColor={cfg.dark} />
            </linearGradient>
          </defs>

          {/* 番茄本體（淺色底） */}
          <path d={BODY_PATH} fill="#FFF1EF" />

          {/* 進度：從底部慢慢填滿 */}
          <g clipPath="url(#tomato-body)">
            <rect
              x={0}
              y={BODY_TOP}
              width={300}
              height={BODY_H}
              fill="url(#tomato-fill)"
              style={{
                transform: `translateY(${(1 - progress) * BODY_H}px)`,
                transition: "transform 0.3s linear, fill 0.3s",
              }}
            />
          </g>

          {/* 外框與高光 */}
          <path d={BODY_PATH} fill="none" stroke={cfg.light} strokeWidth={4} />
          <ellipse
            cx={80}
            cy={130}
            rx={18}
            ry={30}
            fill="#fff"
            opacity={0.55}
            transform="rotate(30 80 130)"
          />

          {/* 蒂頭 */}
          <path
            d="M150 70 Q 147 52 160 38"
            stroke="#4E9E62"
            strokeWidth={7}
            strokeLinecap="round"
            fill="none"
          />
          {LEAVES.map((l, i) => (
            <ellipse
              key={i}
              cx={l.cx}
              cy={l.cy}
              rx={l.rx}
              ry={8}
              fill="#6CBF7B"
              transform={`rotate(${l.a} ${l.cx} ${l.cy})`}
            />
          ))}

          {/* 表情 */}
          {running ? (
            <>
              <path
                d="M114 122 Q 122 114 130 122"
                stroke="#5B2323"
                strokeWidth={4}
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M170 122 Q 178 114 186 122"
                stroke="#5B2323"
                strokeWidth={4}
                strokeLinecap="round"
                fill="none"
              />
            </>
          ) : (
            <>
              <circle cx={122} cy={120} r={6} fill="#5B2323" />
              <circle cx={178} cy={120} r={6} fill="#5B2323" />
            </>
          )}
          <ellipse
            cx={104}
            cy={137}
            rx={12}
            ry={7}
            fill="#FF8C8C"
            opacity={0.55}
          />
          <ellipse
            cx={196}
            cy={137}
            rx={12}
            ry={7}
            fill="#FF8C8C"
            opacity={0.55}
          />
          <path
            d="M140 133 Q 150 143 160 133"
            stroke="#5B2323"
            strokeWidth={4}
            strokeLinecap="round"
            fill="none"
          />
        </svg>

        {/* 時間 */}
        <div className="pointer-events-none absolute inset-x-0 top-[54%] flex flex-col items-center">
          <span className="text-5xl font-black tabular-nums tracking-tight text-[#5B2323] drop-shadow-[0_1px_0_rgba(255,255,255,0.7)] sm:text-6xl">
            {formatTime(remainingMs)}
          </span>
          <span className="mt-1 text-xs font-medium text-[#8E4A47]">
            {running ? cfg.hint : paused ? "暫停中" : "準備好就開始吧"}
          </span>
        </div>
      </div>

      {/* 控制按鈕 */}
      <div className="mt-6 flex flex-col items-center gap-5">
        <button
          onClick={running ? pause : start}
          className="h-16 min-w-36 rounded-full text-xl font-black tracking-[0.2em] text-white transition hover:scale-105 active:scale-95"
          style={{
            background: cfg.fill,
            boxShadow: `0 8px 0 ${cfg.dark}, 0 14px 24px -8px ${cfg.dark}`,
          }}
        >
          {running ? "暫停" : paused ? "繼續" : "開始"}
        </button>
        <button
          onClick={restart}
          disabled={!running && !paused}
          className="rounded-full bg-white/80 px-5 py-2 text-sm font-bold tracking-wider text-[#E5575C] shadow-sm transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
        >
          ↺ 重新開始
        </button>
      </div>

      {/* 今日進度 */}
      <div className="mt-10 flex w-full items-center justify-between gap-4 rounded-3xl bg-white/70 px-6 py-4 shadow-sm backdrop-blur">
        <div>
          <p className="text-xs text-[#C28480]">今天完成</p>
          <p className="text-2xl font-black text-[#E5575C]">
            {completed}{" "}
            <span className="text-sm font-bold text-[#C28480]">顆番茄</span>
          </p>
        </div>
        <div
          className="flex flex-wrap justify-end gap-1"
          title={`每 ${longEvery} 顆番茄長休息一次`}
        >
          {Array.from({ length: longEvery }, (_, i) => (
            <span
              key={i}
              className={`text-2xl transition ${i < cyclePos ? "" : "opacity-25 grayscale"}`}
            >
              🍅
            </span>
          ))}
        </div>
      </div>

      {/* 設定 */}
      <div className="mt-4 w-full space-y-3 rounded-3xl bg-white/70 px-6 py-5 text-sm shadow-sm backdrop-blur">
        <p className="text-xs font-bold tracking-wide text-[#C28480]">
          ⚙️ 設定
        </p>
        {(Object.keys(MODES) as Mode[]).map((m) => (
          <label key={m} className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: MODES[m].fill }}
              />
              {MODES[m].label}
            </span>
            <span className="flex items-center gap-2 text-[#C28480]">
              <input
                type="number"
                min={1}
                max={120}
                value={minutes[m]}
                disabled={running && m === mode}
                onChange={(e) => updateMinutes(m, Number(e.target.value))}
                className="w-16 rounded-full bg-[#FFF3F1] px-2 py-1 text-center text-[#7A3B3B] outline-none focus:ring-2 focus:ring-[#FFC9C4] disabled:opacity-50"
              />
              分鐘
            </span>
          </label>
        ))}
        <label className="flex items-center justify-between">
          <span>長休息間隔</span>
          <span className="flex items-center gap-2 text-[#C28480]">
            每
            <input
              type="number"
              min={2}
              max={8}
              value={longEvery}
              onChange={(e) =>
                setLongEvery(
                  Math.min(
                    8,
                    Math.max(2, Math.round(Number(e.target.value)) || 2),
                  ),
                )
              }
              className="w-16 rounded-full bg-[#FFF3F1] px-2 py-1 text-center text-[#7A3B3B] outline-none focus:ring-2 focus:ring-[#FFC9C4]"
            />
            顆
          </span>
        </label>
        <div className="space-y-2 border-t border-[#FFE1DD] pt-3">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={autoStart}
              onChange={(e) => setAutoStart(e.target.checked)}
              className="h-4 w-4 accent-[#E5575C]"
            />
            時間到自動開始下一階段
          </label>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={soundOn}
              onChange={(e) => setSoundOn(e.target.checked)}
              className="h-4 w-4 accent-[#E5575C]"
            />
            時間到播放提示音
          </label>
        </div>
      </div>
    </div>
  );
}
