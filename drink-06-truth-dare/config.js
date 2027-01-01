// 改完以 UTF-8 儲存並重新載入 index.html。圖片路徑從 index.html 所在的目錄起算。
window.GAME_CONFIG = {
  // 文案與題庫在 locales.js。這裡只留玩法、配色與圖片。

  colors: {
    primary: "#FF828C",
    primaryLight: "#FF9AA2",
    primaryDeep: "#E25A68",
    onPrimary: "#3A1218",
    background: "#120814",
    surface: "#3A242C",
    well: "#1C1014",
    control: "#24151B",
    pad: "#140C10",
    modal: "#1C0C20",
    ink: "#FFF5F8",
    muted: "#F6D5E2",
    flash: "#FFFFFF",
    gold: "#FFB3C8",
    outside: "#120814",
    neon: "#FF7AB0",
    neonSoft: "#FFB3C8"
  },

  fingerColors: [
    { ring: "#FF7AB0", ink: "#2a0d12" },
    { ring: "#7AF0FF", ink: "#042028" },
    { ring: "#FFE566", ink: "#2a2204" },
    { ring: "#7CFFB2", ink: "#062016" },
    { ring: "#C9A0FF", ink: "#1c0d2a" },
    { ring: "#FF9A4A", ink: "#2a1206" },
    { ring: "#6EA8FF", ink: "#061428" },
    { ring: "#F4FF7A", ink: "#1a2206" }
  ],

  countdownSec: 3,
  minFingers: 2,
  maxFingers: 8,
  defaultPlayers: 4,
  settleMs: 480,
  scanMs: 1400,
  hopSteps: 16,
  lockAt: 0.72,
  hitRadius: 36,
  inset: 58,
  mouseGuardMs: 800,
  drinkMin: 1,
  drinkMax: 3,
  defaultLevel: "easy",
  simDefault: true,
  soundDefault: true,
  penaltyCups: { easy: 1, spicy: 2, bold: 2 },

  tones: {
    tap: [520, 0.06, "triangle", 0.05],
    tick: [880, 0.05, "square", 0.035],
    lock: [740, 0.18, "triangle", 0.08, 988],
    card: [620, 0.12, "triangle", 0.07, 880],
    buzz: [180, 0.07, "square", 0.028, 90]
  },
  vibrations: {
    tap: 10,
    tick: 8,
    lock: [28, 30, 70],
    card: [16, 20, 24]
  },

  assets: {
    cover: "assets/cover.webp",
    bg: "assets/neon-bg.webp",
    favicon: "assets/favicon.svg"
  },
};
