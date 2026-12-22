// 改完以 UTF-8 儲存並重新載入 index.html。所有圖片路徑從 index.html 所在目錄起算。
window.GAME_CONFIG = {
  text: {                                       // 畫面文案與替代文字
    pageTitle: "良緣社 酒局小遊戲 05 比賽倒酒", // 瀏覽器分頁標題
    logoAlt: "良緣社",                          // 左上招牌替代文字
    title: "比賽倒酒",                          // 頂欄遊戲名稱
    rules: "規則",                              // 開啟規則
    reset: "重來",                              // 回到設定畫面
    soundOn: "音效開",                          // 音效已開啟
    soundOff: "音效關",                         // 音效已關閉
    modeLabel: "倒酒模式",                      // 分段按鈕的朗讀名稱
    relay: "多人輪流",                          // 多人模式
    solo: "單人極限",                           // 單人模式
    minus: "－",                                // 減少人數
    plus: "＋",                                 // 增加人數
    players: "{n} 人",                          // 設定人數
    soloSetup: "按住倒酒，鬆開就結算。越接近 100% 又沒溢出越好。", // 單人開始前提示
    start: "開始倒酒",                          // 開始一局
    player: "玩家{n}",                          // 玩家名稱，從 1 起算
    turn: "輪到 {player}",                      // 本手玩家
    finished: "本輪結束",                       // 多人結束時的標頭
    level: "{level}%",                          // 杯內百分比
    spilled: "溢出",                            // 溢出時取代百分比
    hold: "按住倒酒",                           // 等待按下
    windup: "蓄力中…",                          // 按下未滿最短時間
    pouring: "倒酒中…",                         // 液面正在上升
    tooShort: "按住久一點，倒酒才算數",          // 短按提示
    relayHint: "按住螢幕或倒酒鍵，鬆開換下一位。按太短不算。", // 多人操作提示
    soloHint: "按住倒酒，鬆開就看你停在幾％。",   // 單人操作提示
    lastGain: " 上一手倒了 {gain}%。",           // 接在提示後的上一手增量
    overflow: "溢出來了！輸家喝！",              // 兩種模式的溢出標題
    relayLose: "{player} 把酒倒滿了，這杯他喝。", // 多人輸家
    soloLose: "酒溢出來了，這杯你喝。",          // 單人溢出
    score: "停在 {level}%",                     // 單人未溢出的成績
    summary: "距離滿杯 {gap}% · 本局最接近 {best}%", // 本手差距與本頁最佳成績
    relayRetry: "再比一輪",                     // 多人直接開新局
    soloRetry: "再挑戰",                        // 單人直接開新局
    rulesTitle: "比賽倒酒規則",                  // 規則彈窗標題
    rulesLines: [                               // 原型規則，按順序自動編號
      "多人輪流是預設玩法，2 到 8 人。畫面上會標示輪到誰。",
      "輪到的人按住螢幕或「倒酒」鍵，酒會持續倒進杯子；按越久倒越多。鬆開就換下一位。",
      "按住太短不算倒酒，也不會換人，避免點一下就偷過。",
      "液面超過杯口（100%）立刻溢出，該玩家輸，喝酒。",
      "接近滿杯時杯子會變色，並加上震動與提示音。",
      "單人極限：自己按住倒酒，鬆開就結算。越接近 100% 又沒溢出越好；溢出一樣算輸。"
    ],
    close: "知道了"                             // 關閉規則
  },

  colors: {                                     // 介面色票，圖案本身的顏色可在 SVG 裡修改
    primary: "#FF828C",                         // 主色、邊框和警示光暈
    primaryLight: "#FF9AA2",                    // 主按鈕漸層頂部
    primaryDeep: "#E25A68",                     // 主按鈕漸層底部
    onPrimary: "#3A1218",                       // 主按鈕文字
    background: "#12090C",                      // 畫面底色與瀏覽器主題色
    surface: "#3A242C",                         // 按鈕與結果面板頂部
    well: "#1C1014",                            // 結果面板底部與桌機框
    control: "#24151B",                         // 未選取的分段按鈕與次按鈕底部
    modal: "#2A1A20",                           // 規則彈窗底色
    toast: "#140A0E",                           // 短按提示底色
    ink: "#FFF8F6",                             // 主要文字
    muted: "#D2BCBF",                           // 提示與未選取的分段按鈕文字
    flash: "#FFFFFF",                           // 目前玩家外框、玻璃與氣泡亮部
    gold: "#FFD89A",                            // 鍵盤焦點
    outside: "#0D070A",                         // 桌機框外底色
    liquidTop: "#FFC7A4",                       // 酒液中段的原色
    liquidBottom: "#D4533A",                    // 杯底酒色
    liquidHot: "#FF4D5E",                       // 接近滿杯時的酒色
    foam: "#FFF6EE",                            // 泡沫與波光
    splash: "#FFB089"                           // 溢出水滴
  },
  playerColors: [                               // 原型 PLAYER_COLORS，依玩家編號套用
    "#ff828c",                                  // 玩家 1 粉紅
    "#7ec8ff",                                  // 玩家 2 天藍
    "#ffd36a",                                  // 玩家 3 金黃
    "#8ef0b0",                                  // 玩家 4 薄荷綠
    "#d2a6ff",                                  // 玩家 5 淡紫
    "#ff9f68",                                  // 玩家 6 橘
    "#6ee0e0",                                  // 玩家 7 湖綠
    "#ff7ad9"                                   // 玩家 8 桃紅
  ],

  defaultMode: "relay",                         // 初次開啟模式，relay 多人、solo 單人
  minPlayers: 2,                                // 多人最少人數
  maxPlayers: 8,                                // 多人最多人數
  defaultPlayers: 4,                            // 未儲存人數時的預設值
  minHoldMs: 200,                               // 這段毫秒數內只蓄力，提早放手不算
  dangerAt: 82,                                 // 開始變色、發光與警示震動的水位（%）
  criticalAt: 93,                               // 開始抖動與緊張提示音的水位（%）
  overflowAt: 100,                              // 達到即溢出的水位（%）
  baseRate: 26,                                 // 一般速度，每秒上升百分點
  fastRate: 36,                                 // 加速後每秒上升百分點
  panicRate: 48,                                // 最後階段每秒上升百分點
  fastAt: 78,                                   // 開始加速的水位（%）
  panicAt: 92,                                  // 進入最後階段的水位（%）
  maxDt: 0.05,                                  // 每幀最多計入的秒數
  overflowExtra: 8,                             // 溢出時多畫的百分點
  toastMs: 1400,                                // 短按提示顯示毫秒數
  bubbleMs: 360,                                // 氣泡音間隔毫秒數
  tensionMs: 480,                               // 危險震動間隔毫秒數
  criticalMs: 200,                              // 臨界震動與緊張提示音間隔毫秒數
  winAt: 96,                                    // 單人未溢出時改播勝利音的水位（%）

  glass: {                                      // 以整張透明圖左上角為原點，單位為百分比
    rimY: 6,                                    // 100% 液面距圖頂的百分比
    bottomY: 94,                                // 0% 液面距圖頂的百分比
    clip: [                                     // 杯內裁切範圍，依序填 [水平%, 垂直%]
      [20, 6],                                  // 杯口左端
      [80, 6],                                  // 杯口右端
      [69, 94],                                 // 杯底右端
      [31, 94]                                  // 杯底左端
    ]
  },

  soundDefault: true,                           // 未儲存偏好時是否開啟音效
  tones: {                                      // 起始頻率 Hz、秒數、波形、音量、結尾頻率 Hz（選填）
    tap: [520, 0.06, "triangle", 0.05],         // 點按與換人
    win: [523, 0.16, "triangle", 0.08, 784],    // 勝利主音
    winMiddle: [659, 0.14, "triangle", 0.06, 880], // 勝利和弦中音
    winHigh: [784, 0.18, "triangle", 0.05],     // 勝利和弦高音
    draw: [440, 0.12, "triangle", 0.05],        // 一般結算
    overflow: [140, 0.42, "sine", 0.12, 48],    // 溢出低音
    bubble: [420, 0.05, "sine", 0.03, 640],     // 倒酒氣泡
    tension: [180, 0.08, "square", 0.04, 260]   // 快滿杯時的緊張提示音
  },
  burst: [0.46, 0.18, 180],                     // 溢出噪音的秒數、音量、帶通頻率 Hz
  pourSound: {                                  // 持續倒酒的鋸齒波與低通濾波器
    volume: 0.03,                               // 持續音量
    startHz: 90,                                // 起始音高 Hz
    startFilterHz: 420,                         // 起始低通頻率 Hz
    baseHz: 80,                                 // 更新後的基礎音高 Hz
    perLevelHz: 1.5,                            // 每升一個百分點提高的 Hz
    heatAt: 70,                                 // 額外升調起始水位（%）
    heatRange: 30,                              // 額外升調的水位跨度（百分點）
    heatHz: 90,                                 // 滿杯時額外提高的 Hz
    filterHz: 360,                              // 低通基礎頻率 Hz
    filterRiseHz: 980                           // 滿杯時低通額外增加的 Hz
  },
  vibrations: {                                 // 毫秒數，陣列交替表示震動與停頓
    tap: 10,                                    // 頂欄點按
    win: [12, 40, 18],                          // 單人未溢出結算
    overflow: [70, 40, 110, 40, 140],           // 溢出
    tension: 16,                                // 接近滿杯
    critical: [22, 40, 22]                      // 即將溢出
  },

  assets: {                                     // 路徑留空或載入失敗時使用備援
    bg: "assets/bg.svg",                        // 整面背景
    logo: "assets/logo.svg",                    // 左上招牌
    favicon: "assets/favicon.svg",              // 分頁圖示
    glass: "assets/glass.svg",                  // 空杯與外框
    glassFront: "assets/glass-front.svg",       // 酒液上方的杯口線與高光
    liquid: "assets/liquid.svg",                // 疊在漸層酒色上的透明紋理
    foam: "assets/foam.svg",                    // 液面泡沫
    bubble: "assets/bubble.svg",                // 上升氣泡
    bottle: "assets/bottle.svg",                // 倒酒期間的酒瓶
    splash: "assets/splash.svg",                // 溢出水滴
    dangerOverlay: "assets/danger-overlay.svg"  // 接近滿杯時的警示光
  }
};
