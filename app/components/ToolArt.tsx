// 首頁用的小插圖（座標都是固定值，避免 hydration 差異）

export function WheelArt({ className = "" }: { className?: string }) {
  return (
    <div className={`relative aspect-square ${className}`}>
      <div
        className="absolute inset-0 rounded-full p-[7%] shadow-[0_12px_24px_-10px_rgba(168,118,31,0.5)]"
        style={{
          background: "linear-gradient(135deg, #F8E2A0, #D9A43A 45%, #A8761F)",
        }}
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "repeating-conic-gradient(#FFFFFF 0deg 30deg, #FDF0CF 30deg 60deg)",
          }}
        />
      </div>
      <div className="absolute left-1/2 top-1/2 flex h-[30%] w-[30%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-white bg-gradient-to-br from-[#F6D98C] to-[#A8761F] text-[0.7em] font-black text-white shadow">
        GO
      </div>
      <svg
        viewBox="0 0 20 22"
        className="absolute left-1/2 top-[-4%] w-[14%] -translate-x-1/2"
        aria-hidden
      >
        <path
          d="M10 21 L3 7 A7 7 0 1 1 17 7 Z"
          fill="#C9932F"
          stroke="#fff"
          strokeWidth={1.5}
        />
      </svg>
    </div>
  );
}

export function TomatoArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 300" className={className} aria-hidden>
      <path
        d="M150 72 C 215 60, 280 100, 280 172 C 280 242, 220 286, 150 286 C 80 286, 20 242, 20 172 C 20 100, 85 60, 150 72 Z"
        fill="#FF6F6F"
      />
      <ellipse
        cx={80}
        cy={130}
        rx={18}
        ry={30}
        fill="#fff"
        opacity={0.45}
        transform="rotate(30 80 130)"
      />
      <path
        d="M150 70 Q 147 52 160 38"
        stroke="#4E9E62"
        strokeWidth={8}
        strokeLinecap="round"
        fill="none"
      />
      {[
        { cx: 130.7, cy: 70.2, rx: 22, a: 165 },
        { cx: 132.7, cy: 56, rx: 20, a: 210 },
        { cx: 167.3, cy: 56, rx: 20, a: 330 },
        { cx: 169.3, cy: 70.2, rx: 22, a: 15 },
        { cx: 150, cy: 82, rx: 14, a: 90 },
      ].map((l, i) => (
        <ellipse
          key={i}
          cx={l.cx}
          cy={l.cy}
          rx={l.rx}
          ry={9}
          fill="#6CBF7B"
          transform={`rotate(${l.a} ${l.cx} ${l.cy})`}
        />
      ))}
      <circle cx={122} cy={150} r={8} fill="#5B2323" />
      <circle cx={178} cy={150} r={8} fill="#5B2323" />
      <ellipse cx={100} cy={172} rx={15} ry={9} fill="#FFB0B0" opacity={0.8} />
      <ellipse cx={200} cy={172} rx={15} ry={9} fill="#FFB0B0" opacity={0.8} />
      <path
        d="M136 168 Q 150 182 164 168"
        stroke="#5B2323"
        strokeWidth={6}
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function FortuneArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="20 6 160 214" className={className} aria-hidden>
      <defs>
        <linearGradient id="art-tube" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1E2740" />
          <stop offset="35%" stopColor="#3E4E7A" />
          <stop offset="60%" stopColor="#2E3A59" />
          <stop offset="100%" stopColor="#171E33" />
        </linearGradient>
        <linearGradient id="art-stick" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E9E5DA" />
        </linearGradient>
      </defs>

      {/* 地面陰影 */}
      <ellipse cx={100} cy={212} rx={52} ry={5} fill="#2E3A59" opacity={0.18} />

      {/* 筒口內側 */}
      <ellipse cx={100} cy={92} rx={60} ry={10} fill="#141A2C" />

      {/* 籤 */}
      {[-20, -10, 10, 20].map((a) => (
        <g key={a} transform={`rotate(${a} 100 190)`}>
          <rect
            x={92}
            y={34}
            width={16}
            height={160}
            rx={4}
            fill="url(#art-stick)"
            stroke="#2E3A59"
            strokeWidth={2.2}
          />
          <line
            x1={100}
            y1={44}
            x2={100}
            y2={86}
            stroke="#2E3A59"
            strokeOpacity={0.15}
            strokeWidth={1.5}
          />
        </g>
      ))}
      <g transform="translate(0 -18)">
        <rect
          x={91}
          y={30}
          width={18}
          height={160}
          rx={4}
          fill="url(#art-stick)"
          stroke="#2E3A59"
          strokeWidth={2.2}
        />
        <path
          d="M91 34 Q91 30 95 30 H105 Q109 30 109 34 V52 H91 Z"
          fill="#C8553D"
          stroke="#2E3A59"
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
      </g>

      {/* 筒身（上緣是弧形，籤看起來從筒口伸出） */}
      <path
        d="M40 92 A60 10 0 0 0 160 92 L153 199 Q152 208 143 208 H57 Q48 208 47 199 Z"
        fill="url(#art-tube)"
      />
      {/* 筒口前緣高光 */}
      <path
        d="M40 92 A60 10 0 0 0 160 92"
        fill="none"
        stroke="#6A7BA8"
        strokeWidth={2}
      />
      {/* 光澤 */}
      <rect
        x={56}
        y={106}
        width={9}
        height={90}
        rx={4.5}
        fill="#fff"
        opacity={0.12}
      />
      {/* 朱紅飾帶（跟著筒身弧度） */}
      <path
        d="M42 113 A58 9 0 0 0 158 113"
        fill="none"
        stroke="#C8553D"
        strokeWidth={3}
      />
      <path
        d="M47 187 A53 8 0 0 0 153 187"
        fill="none"
        stroke="#C8553D"
        strokeWidth={3}
      />

      {/* 直式籤條 */}
      <rect
        x={83}
        y={124}
        width={34}
        height={62}
        rx={3}
        fill="#F6F4EE"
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
        stroke="#C8553D"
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
          fill="#2E3A59"
        >
          {ch}
        </text>
      ))}
    </svg>
  );
}
