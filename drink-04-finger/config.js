// 改完以 UTF-8 儲存並重新載入 index.html。圖片路徑從 index.html 所在的目錄起算。
window.GAME_CONFIG = {
  text: {                                      // 畫面文案與替代文字
    pageTitle: "良緣社 酒局小遊戲 04 指尖選喝酒", // 瀏覽器分頁標題
    logoAlt: "良緣社",                         // 左上招牌的替代文字
    title: "指尖選喝酒",                       // 頂欄遊戲名稱
    rules: "規則",                             // 開啟規則
    reset: "重來",                             // 重置整局
    soundOn: "音效開",                         // 音效已開啟
    soundOff: "音效關",                        // 音效已關閉
    pickLabel: "抽幾人",                       // 分段按鈕的無障礙標籤
    pickOne: "抽 1 人",                        // 單人中選
    pickTwo: "抽 2 人",                        // 兩人中選
    simOn: "模擬多人：開",                     // 可用滑鼠增減手指
    simOff: "模擬多人：關",                    // 僅接受觸控或觸控筆
    emptySim: "點空白處放下虛擬手指，再點圓環拿掉。兩根以上就會倒數。", // 開啟模擬時的提示
    emptyTouch: "大家把手指按在這裡。兩根以上就會自動倒數。",        // 關閉模擬時的提示
    count: "目前 {n} 根手指",                  // {n} 自動代入手指總數
    counting: " · 倒數中，手指增減會即時更新", // 倒數時接在總數後面
    scanning: " · 光束鎖定中",                 // 掃描時接在總數後面
    winner: "就是你喝！",                      // 剩下一位中選者
    winners: "就是你們喝！",                   // 兩位中選者
    again: "再抽一次",                         // 使用現有手指重新倒數
    rulesTitle: "指尖選喝酒規則",               // 彈窗標題
    rulesLines: [                              // 原型的四條規則，依序自動編號
      "請大家同時把手指按在螢幕上。每根手指會出現自己的顏色、光環和編號。",
      "兩根以上就會自動開始 3 秒倒數；中途有人加入或拿開會即時更新。少於兩根就取消倒數。",
      "倒數結束，光束會輪跳鎖定 1 根手指。也可以改成抽 2 人。沒中的光環淡出，中選的人喝。",
      "在電腦上請打開「模擬多人」，用滑鼠點空白處放下虛擬手指，再點一次圓環拿掉。"
    ],
    close: "知道了"                            // 關閉規則
  },

  colors: {                                    // 介面色票，SVG 圖內色彩可直接修改圖檔
    primary: "#FF828C",                        // 主色、結果文字、邊框及光束
    primaryLight: "#FF9AA2",                   // 主按鈕漸層頂部
    primaryDeep: "#E25A68",                    // 主按鈕漸層底部
    onPrimary: "#3A1218",                      // 主按鈕文字
    background: "#12090C",                     // 畫面底色與瀏覽器主題色
    surface: "#3A242C",                        // 一般按鈕頂部
    well: "#1C1014",                           // 頂欄按鈕底部及桌機框
    control: "#24151B",                        // 未選取的分段按鈕與一般按鈕底部
    pad: "#140C10",                            // 觸控區底色
    modal: "#2A1A20",                          // 規則彈窗底色
    ink: "#FFF8F6",                            // 主要文字及倒數
    muted: "#D2BCBF",                          // 提示和未選取的分段按鈕文字
    flash: "#FFFFFF",                          // 光環輪跳和中選時的亮光
    gold: "#FFD89A",                           // 鍵盤焦點
    outside: "#0D070A"                         // 桌機框外底色
  },

  fingerColors: [                              // ring 為光環與光暈，ink 為編號文字，依序循環
    { ring: "#ff828c", ink: "#2a0d12" },       // 1 粉紅
    { ring: "#7ec8ff", ink: "#062033" },       // 2 天藍
    { ring: "#ffd36a", ink: "#2a1c04" },       // 3 金黃
    { ring: "#8ef0b0", ink: "#062016" },       // 4 薄荷綠
    { ring: "#d2a6ff", ink: "#1c0d2a" },       // 5 淡紫
    { ring: "#ff9f68", ink: "#2a1206" },       // 6 橘
    { ring: "#6ee0e0", ink: "#042424" },       // 7 湖綠
    { ring: "#ff7ad9", ink: "#2a0820" },       // 8 桃紅
    { ring: "#c6f56a", ink: "#1a2406" },       // 9 黃綠
    { ring: "#c5d0ff", ink: "#101428" }        // 10 藍紫
  ],

  countdownSec: 3,                             // 滿足手指數後的倒數秒數
  minFingers: 2,                               // 開始及維持倒數所需的最少手指數
  scanMs: 1400,                                // 光束掃描總毫秒數
  hopSteps: 16,                                // 每次掃描的光環輪跳步數
  lockAt: 0.72,                                // 掃描進度達此比例後只跳到中選者
  hitRadius: 36,                               // 滑鼠點擊移除手指的半徑，單位為 CSS 像素
  inset: 58,                                   // 手指中心距離觸控區邊緣的最小 CSS 像素數
  mouseGuardMs: 800,                           // 觸控或用筆後忽略滑鼠事件的毫秒數
  pickDefault: 1,                              // 開啟頁面預設抽幾人，填 1 或 2
  simDefault: true,                            // 未儲存偏好時是否開啟模擬多人
  soundDefault: true,                          // 未儲存偏好時是否開啟音效

  tones: {                                     // 依序為起始頻率 Hz、秒數、波形、音量、結尾頻率 Hz（選填）
    tap: [520, 0.06, "triangle", 0.05],        // 點按
    tick: [880, 0.05, "square", 0.035],        // 倒數與掃描
    lock: [740, 0.18, "triangle", 0.08, 988]  // 揭曉
  },
  vibrations: {                                // 震動毫秒數，陣列依序為震動、停頓、震動
    tap: 10,                                   // 點按
    tick: 8,                                   // 倒數
    lock: [20, 24, 48]                         // 揭曉
  },

  assets: {                                    // 留空或讀取失敗時使用內建樣式
    bg: "assets/bg.svg",                       // 整面背景
    logo: "assets/logo.svg",                   // 左上招牌
    favicon: "assets/favicon.svg",             // 分頁圖示
    fingerRing: "assets/finger-ring.svg",      // 疊在各色光環上的透明紋理
    winnerMark: "assets/winner-mark.svg",      // 中選光環上方的皇冠
    padBg: "assets/pad-bg.svg",                // 觸控區背景紋理
    scanBeam: "assets/scan-beam.svg"           // 隨掃描光束轉動的亮紋
  }
};
