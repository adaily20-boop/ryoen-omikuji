// 改完以 UTF-8 存檔，再重新載入 index.html。時間用毫秒，尺寸用像素。
window.GAME_CONFIG = {
  text: {                                  // 遊戲畫面及輔助朗讀文字
    pageTitle: "良緣社 酒局小遊戲 02 骰盅", // 瀏覽器分頁標題
    logoAlt: "良緣社",                     // 招牌替代文字
    title: "骰盅",                         // 頂欄遊戲名稱
    rules: "規則",                         // 開啟規則按鈕
    reset: "重來",                         // 清空本局按鈕
    soundOn: "音效開",                     // 開啟音效時的按鈕文字
    soundOff: "音效關",                    // 關閉音效時的按鈕文字
    countLabel: "骰子顆數",                // 分段按鈕群的朗讀名稱
    count: "{n} 顆",                       // 選擇骰子顆數，{n} 代入顆數
    ready: "蓋著，先搖一搖",               // 尚未搖骰
    shaking: "搖骰中…",                    // 搖骰動畫期間
    covered: "骰盅蓋著",                   // 搖完後尚未開盅
    peeking: "偷看中",                     // 按住偷看時的骰盤標籤
    public: "全場公開",                    // 全部開盅後的骰盤標籤
    face: "{n} 點",                        // 骰面朗讀名稱與統計點數
    tally: "{n} 顆",                       // 單一點數的實際顆數
    wild: "1 點萬能",                      // 開關列與萬能開啟時的統計標籤
    on: "開",                              // 萬能開啟
    off: "關",                             // 萬能關閉
    shake: "搖骰",                         // 主按鈕
    peek: "長按偷看",                      // 按住暫時顯示骰面
    open: "全部開盅",                      // 公開骰面與統計
    permission: "允許晃動搖骰",            // 請求手機感應權限的按鈕
    motion: {                              // 晃動感應的四種提示
      listening: "也可以甩動手機來搖骰。",                    // 可接收晃動
      unsupported: "這台裝置沒有晃動感應，請按搖骰。",        // 無感應器
      denied: "晃動感應沒開成，請改按搖骰。",                 // 授權被拒或失敗
      "need-permission": "iPhone 要先允許晃動感應，或直接按搖骰。" // 等待授權
    },
    peekHint: "長按偷看才看得到，放開立刻蓋回。", // 接在晃動提示後的說明
    rulesTitle: "骰盅規則",                       // 規則彈窗標題
    rulesLines: [                                 // 依序顯示，每項自動編號
      "預設 5 顆骰子，可改成 3 到 6 顆。",
      "按「搖骰」，或在手機上甩動。iPhone 要先允許動作感應；電腦請直接按搖骰。",
      "搖完骰盅會自動蓋上。",
      "長按「偷看」才掀開，畫面會用半透明方式給你一個人看；手指放開立刻蓋回。",
      "「全部開盅」會公開給全場，並統計每種點數有幾顆。",
      "可開關「1 點萬能」：打開時 1 點會被特別標出來，顆數仍照實計算。"
    ],
    close: "知道了"                        // 關閉規則按鈕
  },

  colors: {                                // 介面色票，圖檔配色可另外更換
    primary: "#FF828C",                    // 主色、選中顆數、開關與邊框
    primaryLight: "#FF9AA2",               // 粉紅按鈕漸層頂部
    primaryDeep: "#E25A68",                // 主按鈕漸層底部
    onPrimary: "#3A1218",                  // 粉紅按鈕上的深色文字
    background: "#12090C",                 // 遊戲底色與瀏覽器主題色
    surface: "#3A242C",                    // 按鈕與骰盤漸層頂部
    well: "#1C1014",                       // 骰盤漸層底部與桌機框
    control: "#24151B",                    // 分段按鈕、次按鈕底部與開關列
    modal: "#2A1A20",                      // 規則彈窗底色
    ink: "#FFF8F6",                        // 主要文字
    muted: "#D2BCBF",                      // 提示與統計標籤
    amber: "#F0B45A",                      // 萬能統計框與備援骰子金框
    gold: "#FFD89A",                       // 骰盤標籤、萬能統計數字與焦點框
    outside: "#0D070A",                    // 桌機框外底色
    die: "#FFF7F2",                        // 備援骰面底色
    dieEdge: "#D7C2B8",                    // 骰子底邊
    pip: "#2A1418",                        // 備援骰子圓點
    cupLeft: "#4A2A24",                    // 備援杯身左側
    cupLight: "#8A5344",                   // 備援杯身亮部
    cupRight: "#3A201C",                   // 備援杯身右側
    lidTop: "#B0725C",                     // 備援杯蓋上緣
    lidBottom: "#6A3A32"                   // 備援杯蓋下緣
  },

  min: 3,                                  // 最少顆數
  max: 6,                                  // 最多顆數
  defaultCount: 5,                         // 尚未儲存偏好時的顆數
  shakeMs: 780,                            // 搖骰到自動蓋回的時間
  shakeThreshold: 17,                      // 加速度向量變化門檻，越高越難觸發
  shakeCooldownMs: 900,                    // 兩次感應搖骰間的冷卻時間
  wildDefault: true,                       // 初次使用是否開啟 1 點萬能
  soundDefault: true,                      // 初次使用是否開啟音效
  dieSize: {                               // 每顆骰面的邊長，窄螢幕會等比縮小
    six: 48,                               // 6 顆以上
    five: 54,                              // 5 顆
    other: 62                              // 其餘顆數
  },

  assets: {                                // 所有圖檔都以 index.html 所在位置為準
    bg: "assets/bg.svg",                   // 遊戲背景
    logo: "assets/logo.svg",               // 左上角招牌
    cup: "assets/dice-cup.svg",            // 整盅圖，將下面兩個分件路徑都留空時使用
    cupBody: "assets/dice-cup-body.svg",   // 杯身，預設使用分件
    cupLid: "assets/dice-cup-lid.svg",     // 可掀開的杯蓋
    dice1: "assets/dice-1.svg",            // 1 點骰面
    dice2: "assets/dice-2.svg",            // 2 點骰面
    dice3: "assets/dice-3.svg",            // 3 點骰面
    dice4: "assets/dice-4.svg",            // 4 點骰面
    dice5: "assets/dice-5.svg",            // 5 點骰面
    dice6: "assets/dice-6.svg",            // 6 點骰面
    wildBadge: "assets/dice-wild-badge.svg", // 1 點萬能外框，留空改用色票金框
    favicon: "assets/favicon.svg"          // 瀏覽器分頁小圖示
  }
};
