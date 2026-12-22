// 改完以 UTF-8 存檔，再重新載入 index.html。時間用毫秒，機率用 0～1 表示。
window.GAME_CONFIG = {
  text: {                                    // 畫面文案與圖片替代文字
    pageTitle: "良緣社 酒局小遊戲 03 黑白切", // 瀏覽器分頁標題
    logoAlt: "良緣社",                       // 左上招牌的替代文字
    title: "黑白切",                         // 頂欄遊戲名稱
    rules: "規則",                           // 開啟規則
    reset: "重來",                           // 重置整局
    soundOn: "音效開",                       // 音效已開啟
    soundOff: "音效關",                      // 音效已關閉
    role: {                                  // 角色列
      ready: "先猜拳決定攻守",               // 尚未分配角色
      attack: "我方進攻 · 請出手指方向",     // 我方進攻
      defend: "我方防守 · 請轉頭方向"        // 我方防守
    },
    hands: {                                 // 出拳按鈕與揭曉文字
      scissors: "剪刀",                      // 剪刀
      rock: "石頭",                          // 石頭
      paper: "布"                            // 布
    },
    ready: "先猜拳，決定誰進攻、誰防守。",   // 開局提示
    retry: "重新猜拳，決定攻守。",           // 從方向對決回到猜拳
    throwing: "出拳中…",                     // 等待電腦出拳
    playerMove: "你：{player}",              // 已選的手勢
    moves: "你：{player}　對方：{opponent}", // 雙方手勢，中間為全形空格
    rps: {                                   // {player} 和 {opponent} 代入我方與對方手勢
      draw: "你出{player}，對方出{opponent}。平手，再猜一次。",     // 平手
      win: "你出{player}，對方出{opponent}。你贏了，這輪由你進攻。", // 猜拳勝
      lose: "你出{player}，對方出{opponent}。你輸了，這輪由你防守。" // 猜拳負
    },
    directions: {                            // 方向鍵、揭曉和回合記錄
      up: "上",                              // 上方
      down: "下",                            // 下方
      left: "左",                            // 左方
      right: "右"                            // 右方
    },
    arrows: {                                // 沒有方向圖時使用的箭頭
      up: "↑",                               // 向上
      down: "↓",                             // 向下
      left: "←",                             // 向左
      right: "→"                             // 向右
    },
    action: {                                // 方向盤中央與揭曉動作
      attack: "出指",                        // 攻方動作
      defend: "轉頭"                         // 守方動作
    },
    padHint: "點方向鍵，或在方向區往上、下、左、右滑。", // 方向操作提示
    playerAction: "我方{action}",            // 我方揭曉欄標題
    opponentAction: "對方{action}",          // 對方揭曉欄標題
    unknown: "？",                           // 等待中的對方方向
    waiting: "對決中",                       // 等待揭曉
    result: {                                // 本輪判定
      attack: "方向相同，對方喝一杯",        // 我方猜中
      defend: "方向相同，你喝一杯",          // 對方猜中
      different: "方向不同，這輪沒人喝"      // 未猜中
    },
    sameHint: "攻方猜中守方的方向，守方喝酒。", // 方向相同說明
    differentHint: "可以回到猜拳，或維持現在的攻守再比一輪。", // 方向不同說明
    again: "再猜拳決定攻守",                 // 猜中後重猜
    continueSame: "繼續下一輪",              // 沿用攻守
    back: "回到猜拳",                        // 方向不同時重猜
    me: "我方喝過",                          // 我方統計
    them: "對方喝過",                        // 對方統計
    logTitle: "回合記錄",                    // 第一輪揭曉後才顯示
    log: {                                   // 每筆記錄代入角色、雙方方向與結果
      line: "{role} · 我方{player} vs 對方{opponent} · {result}", // 記錄格式
      attack: "我方進攻",                    // 進攻角色
      defend: "我方防守",                    // 防守角色
      them: "對方喝",                        // 我方猜中
      me: "我方喝",                          // 對方猜中
      different: "方向不同"                  // 未猜中
    },
    rulesTitle: "黑白切規則",                // 彈窗標題
    rulesLines: [                            // 原型的五條規則，依序自動編號
      "先猜拳決定攻守。你贏：你是攻方，負責出手指方向。你輸：你是守方，負責轉頭方向。平手就再猜一次。",
      "進入黑白切後，選上、下、左、右，也可以在方向區滑動。",
      "攻方方向與守方方向相同，攻方獲勝，守方喝酒。",
      "方向不同，這輪沒人喝。你可以回到猜拳重決攻守，或維持現在的攻守繼續下一輪。",
      "畫面上會一直標示現在是「我方進攻」還是「我方防守」。"
    ],
    close: "知道了"                          // 關閉彈窗
  },

  colors: {                                  // 介面色票，SVG 內的顏色另在圖檔修改
    primary: "#FF828C",                      // 主色、進攻底色、方向盤中央文字與邊框
    primaryLight: "#FF9AA2",                 // 主按鈕漸層頂部
    primaryDeep: "#E25A68",                  // 主按鈕漸層底部
    onPrimary: "#3A1218",                    // 主按鈕文字
    background: "#12090C",                   // 遊戲底色與瀏覽器主題色
    surface: "#3A242C",                      // 面板及一般按鈕頂部
    well: "#1C1014",                         // 面板底部及桌機框
    control: "#24151B",                      // 一般按鈕、手勢鍵與方向鍵底部
    keyTop: "#3D262E",                       // 手勢鍵與方向鍵頂部
    center: "#1A1014",                       // 方向盤中央底色
    modal: "#2A1A20",                        // 規則彈窗底色
    ink: "#FFF8F6",                          // 主要文字
    muted: "#D2BCBF",                        // 提示與統計標籤
    attack: "#FFD0D4",                       // 進攻角色文字
    amber: "#F0B45A",                        // 防守背景與邊框
    gold: "#FFD89A",                         // 防守角色文字、鍵盤焦點
    outside: "#0D070A"                       // 桌機框外底色
  },

  throwMs: 640,                              // 出拳後等待電腦揭曉的毫秒數
  announceMs: 900,                           // 猜拳分出勝負後顯示攻守的毫秒數
  revealMs: 480,                             // 選方向後等待對方揭曉的毫秒數
  swipePx: 28,                               // 滑動的最短直線距離，單位為 CSS 像素
  readRate: 0.6,                             // 歷史足夠時採用預測的機率
  minHistory: 2,                             // 同一角色開始預測的最低歷史筆數
  memory: 8,                                 // 攻、守各自保留的近期方向筆數
  soundDefault: true,                        // 沒有儲存偏好時是否開啟音效

  assets: {                                  // 相對於 index.html 的圖片路徑，留空使用備援
    bg: "assets/bg.svg",                     // 整面背景
    logo: "assets/logo.svg",                 // 左上招牌
    rock: "assets/hand-rock.svg",            // 石頭
    paper: "assets/hand-paper.svg",          // 布
    scissors: "assets/hand-scissors.svg",    // 剪刀
    up: "assets/dir-up.svg",                 // 向上箭頭
    down: "assets/dir-down.svg",             // 向下箭頭
    left: "assets/dir-left.svg",             // 向左箭頭
    right: "assets/dir-right.svg",           // 向右箭頭
    roleAttack: "assets/role-attack.svg",    // 猜拳區的攻方插圖
    roleDefend: "assets/role-defend.svg",    // 猜拳區的守方插圖
    padCenter: "assets/pad-center.svg",      // 出指／轉頭文字下方的裝飾
    favicon: "assets/favicon.svg"            // 瀏覽器分頁圖示
  }
};
