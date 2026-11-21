export type Tool = {
  slug: string;
  href: string;
  name: string;
  en: string;
  tagline: string;
  description: string;
  features: string[];
  bg: string;
  accent: string;
  ink: string;
};

export const TOOLS: Tool[] = [
  {
    slug: "lunch",
    href: "/lottery",
    name: "要吃什麼？",
    en: "Lunch Roulette",
    tagline: "選擇困難？轉一下就決定",
    description:
      "內建 20 種常見午餐，也能自己輸入選項。按下 GO，讓轉盤幫你決定今天吃什麼。",
    features: ["自訂選項", "抽中可移除", "轉盤紀錄"],
    bg: "#FFF6E3",
    accent: "#C9932F",
    ink: "#6B4E1F",
  },
  {
    slug: "pomodoro",
    href: "/pomodoro",
    name: "番茄鐘",
    en: "Pomodoro Timer",
    tagline: "專心一顆番茄的時間",
    description:
      "25 分鐘專注、5 分鐘休息。計時的番茄會慢慢變紅，時間到會用提示音提醒你。",
    features: ["自動輪替", "提示音與通知", "時間可調"],
    bg: "#FFEDEB",
    accent: "#E5575C",
    ink: "#7A3B3B",
  },
  {
    slug: "fortune",
    href: "/fortune",
    name: "好運抽籤",
    en: "Omikuji",
    tagline: "搖一搖，看看今天的運勢",
    description:
      "大吉、中吉到大凶，七種籤機率均等。附上工作、感情、財運的小提醒和幸運色。",
    features: ["七種籤", "運勢解說", "幸運色與數字"],
    bg: "#E9ECF5",
    accent: "#2E3A59",
    ink: "#2E3A59",
  },
];
