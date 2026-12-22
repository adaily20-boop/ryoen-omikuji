// 改完存檔，再重新載入 index.html。機率用 0～1 表示，時間單位為毫秒。
window.GAME_CONFIG = {
  text: {
    pageTitle: "良緣社 酒局小遊戲 01 猜拳", // 瀏覽器分頁標題
    logoAlt: "良緣社",                   // 標誌的替代文字
    title: "猜拳",                      // 頂部遊戲名稱
    rules: "規則",                      // 規則按鈕
    reset: "重來",                      // 清除戰績按鈕
    soundOn: "音效開",                  // 音效開啟時的按鈕
    soundOff: "音效關",                 // 音效關閉時的按鈕
    difficulty: "選擇難度",             // 難度按鈕群的朗讀名稱
    player: "你",                       // 左側玩家名稱
    opponent: "對方",                   // 右側電腦名稱
    versus: "VS",                       // 對戰區中央文字
    unknown: "尚未出拳",                // 問號圖的替代文字
    choose: "選擇你的拳",               // 出拳按鈕群的朗讀名稱
    hands: {
      scissors: "剪刀",                 // 剪刀按鈕、手勢和結果用字
      rock: "石頭",                     // 石頭按鈕、手勢和結果用字
      paper: "布"                       // 布按鈕、手勢和結果用字
    },
    ready: "準備出拳",                  // 待機標題
    readyHint: "選一個手勢，輸的人喝一杯", // 待機提示
    countdown: ["剪刀", "石頭", "布！"], // 依序顯示，每項一拍
    countingHint: "雙方出拳中…",         // 倒數提示
    win: "安全過關",                    // 玩家勝利標題
    winHint: "你出{player}，對方出{opponent}。對方喝一杯", // 勝利詳情
    lose: "你喝一杯",                   // 玩家落敗標題
    loseHint: "你出{player}，對方出{opponent}。你喝一杯", // 落敗詳情
    draw: "再來一局",                   // 平手標題
    drawHint: "雙方都出{player}，平手再猜一次", // 平手詳情
    stats: "戰績",                      // 統計區的朗讀名稱
    wins: "勝",                         // 勝場標籤
    losses: "敗",                       // 敗場標籤
    draws: "平",                        // 平手標籤
    streak: "連勝",                     // 目前連勝標籤
    best: "最長連勝",                   // 最高連勝標籤
    rulesTitle: "猜拳規則",             // 彈窗標題
    rulesLines: [                       // 每項顯示為一段規則
      "選好難度，點剪刀、石頭或布，倒數結束就開牌。",
      "剪刀贏布、布贏石頭、石頭贏剪刀。",
      "輸的人喝一杯。平手再猜一次，連勝保留，落敗才中斷。",
      "倒數時也能切換難度，這一局會用揭曉時的難度。按「重來」可清空戰績和出拳記錄。"
    ],
    reminder: "飲酒過量有害健康，請適量。", // 規則下方提醒
    close: "知道了"                     // 關閉彈窗按鈕
  },

  colors: {
    primary: "#FF828C",     // 主色，按鈕、邊框、對戰字樣和落敗提示
    background: "#130A0E",  // 遊戲底色
    surface: "#321F26",     // 酒紅卡片底色
    well: "#1A1014",        // 手勢底座與統計底色
    ink: "#FFF7F5",         // 主要文字
    muted: "#D0BEC2",       // 說明與標籤
    onPrimary: "#3A1117",   // 選取難度的深色文字
    win: "#8BE0AE",         // 過關綠色
    gold: "#FFDA9E",        // 待機、平手與焦點提示
    outside: "#0D070A"      // 桌機外框周圍底色
  },

  defaultMode: "normal",    // 開啟頁面的難度，可填 easy、normal 或 hard
  modes: {
    easy: {
      name: "Easy",                       // 難度第一行
      label: "放水",                      // 難度第二行
      description: "對方偶爾放水，讓你多贏幾局", // 選取後的說明
      mercyChance: 0.45                  // 強制對方出輸拳的機率，其餘時間公平隨機
    },
    normal: {
      name: "Normal",                     // 難度第一行
      label: "公平",                      // 難度第二行
      description: "三種拳均勻隨機，不看你的習慣" // 選取後的說明
    },
    hard: {
      name: "Hard",                       // 難度第一行
      label: "讀心",                      // 難度第二行
      description: "看你最近常出哪一拳，專挑剋你的出", // 選取後的說明
      strength: 0.8,                      // 有歷史時採用預測的機率，其餘時間公平隨機
      memory: 8                           // 只記最近幾局已揭曉的拳，0 表示不記憶
    }
  },
  beatMs: 300,            // 倒數每拍和雙方手勢晃動的時間
  soundDefault: true,     // 沒有儲存過偏好時是否開啟音效

  assets: {                               // 所有圖片路徑都以 index.html 所在目錄為準
    bg: "assets/bg.svg",                  // 背景
    logo: "assets/logo.svg",              // 左上角招牌
    rock: "assets/hand-rock.svg",         // 石頭
    paper: "assets/hand-paper.svg",       // 布
    scissors: "assets/hand-scissors.svg", // 剪刀
    unknown: "assets/hand-unknown.svg",   // 等待揭曉的問號
    win: "assets/win-badge.svg",          // 過關徽章
    lose: "assets/drink-badge.svg",       // 喝一杯徽章
    draw: "assets/draw-badge.svg",        // 平手徽章
    favicon: "assets/favicon.svg"         // 瀏覽器分頁圖示
  }
};
