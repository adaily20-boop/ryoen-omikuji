// 四語言文案與題庫。切換語言時 game.js 會整份套用。
// 大冒險保留 {n}、{side}；大膽真心話保留 {n}。
window.GAME_LOCALES = {
  "zh": {
    "htmlLang": "zh-Hant-TW",
    "sides": {
      "left": "左邊",
      "right": "右邊"
    },
    "text": {
      "pageTitle": "良緣真心話大冒險",
      "description": "良緣真心話大冒險。兩到八人把手指放上螢幕，抽出一位玩真心話或大冒險。",
      "title": "良緣真心話大冒險",
      "rules": "規則",
      "reset": "重來",
      "soundOn": "音效開",
      "soundOff": "音效關",
      "soundLabel": "音效",
      "levelLabel": "尺度",
      "levelEasy": "輕鬆",
      "levelSpicy": "曖昧",
      "levelBold": "大膽",
      "simOn": "模擬多人：開",
      "simOff": "模擬多人：關",
      "playersLabel": "人數",
      "playersSub": "PLAYERS",
      "play": "PLAY",
      "back": "封面",
      "countdownLabel": "倒數",
      "emptySim": "請 {n} 人各放一根手指。點空白處放下虛擬手指，再點圓環拿掉。",
      "emptyTouch": "請 {n} 人各放一根手指。",
      "needMore": "還差 {n} 人",
      "count": "目前 {n} 根手指",
      "settling": " · 等人數穩定",
      "counting": " · 倒數中，手指增減會重新倒數",
      "scanning": " · 正在抽出一位",
      "full": "本局 {n} 人已滿，多餘的手指不會加入。",
      "winner": "{n} 號中選！請選真心話或大冒險",
      "truth": "真心話",
      "dare": "大冒險",
      "cardTruth": "真心話",
      "cardDare": "大冒險",
      "penalty": "拒答或不做：喝 {n} 杯",
      "refuseNote": "可拒絕改喝酒",
      "again": "下一輪",
      "drinkNote": "本遊戲請理性飲酒，未滿 18 歲禁止飲酒",
      "rulesTitle": "遊戲規則",
      "rulesSub": "HOW TO PLAY",
      "rulesSteps": [
        { "title": "選人數", "body": "封面選 2 到 8 人，再按 PLAY。" },
        { "title": "放手指", "body": "每人放一根手指，會出現顏色、光環和編號。" },
        { "title": "倒數抽人", "body": "人數穩定後倒數 3 秒，隨機抽出一位。" },
        { "title": "真心話或大冒險", "body": "中選的人選一項。拒答或不做就依卡片喝酒。" },
        { "title": "三個等級", "body": "可選輕鬆、曖昧或大膽。身體接觸要雙方同意。", "emphasis": true },
        { "title": "可以拒絕", "body": "任何題都可拒絕，改為喝酒。", "emphasis": true }
      ],
      "rulesNote": "電腦請開模擬多人，點空白處放手指",
      "resetTitle": "重新開始？",
      "resetBody": "清除本局題目紀錄，題庫重新洗牌",
      "resetConfirm": "重來",
      "cancel": "取消",
      "resetDone": "已重新洗牌",
      "close": "知道了",
      "langLabel": "語言",
      "playersPrev": "減少人數",
      "playersNext": "增加人數"
    },
    "banks": {
      "easy": {
        "truth": [
          "最近一次大笑，是因為什麼？",
          "你最常點的宵夜是什麼？",
          "手機相簿裡最多的是什麼照片？",
          "你最想再去一次的地方是哪裡？",
          "小時候的綽號是什麼？",
          "你最怕哪一種動物？",
          "今天出門前，最後做的一件事是什麼？",
          "最近循環播放的一首歌是什麼？",
          "如果可以立刻學會一項技能，你想學什麼？",
          "你最常買的便利商店食物是什麼？",
          "最近讓你開心的一件小事是什麼？",
          "你比較常早睡，還是晚睡？",
          "你最想跟現場誰交換一天的生活？為什麼？",
          "你最常說的口頭禪是什麼？",
          "你第一份打工做什麼？",
          "你最怕哪一類電影？",
          "如果突然多一筆小獎金，你會先拿去買什麼？",
          "你最想改掉的一個小習慣是什麼？",
          "你最喜歡哪個季節？為什麼？",
          "最近一次熬夜，你在做什麼？",
          "如果把自己比喻成一種飲料，你會是哪一種？",
          "去無人島只能帶三樣東西，你會帶什麼？",
          "朋友最常虧你的一件事是什麼？",
          "你理想的週末怎麼過？",
          "你最拿手的一道菜或料理是什麼？",
          "你最常對自己說的一句謊是什麼？例如「再滑一下就睡」。",
          "你最想去看的一場表演或比賽是什麼？",
          "你覺得現場誰最會帶氣氛？",
          "你最常點的手搖飲是什麼？甜度冰塊怎麼點？",
          "如果明天突然放假，你第一件事想做什麼？"
        ],
        "dare": [
          {
            "kind": "drink",
            "text": "自己喝 {n} 杯，喝完跟大家說一聲乾杯。"
          },
          {
            "kind": "drink",
            "text": "用另一隻手拿杯子，喝 {n} 杯。"
          },
          {
            "kind": "drink",
            "text": "先跟全桌舉杯，再喝 {n} 杯。"
          },
          {
            "kind": "drink",
            "text": "喝 {n} 杯，每喝一口都要說一次「今晚開心」。"
          },
          {
            "kind": "drink",
            "text": "跟左邊的人一起舉杯，你喝 {n} 杯。"
          },
          {
            "kind": "drink",
            "text": "跟右邊的人一起舉杯，你喝 {n} 杯。"
          },
          {
            "kind": "drink",
            "text": "閉眼喝 {n} 杯，杯子要自己拿穩。"
          },
          {
            "kind": "drink",
            "text": "慢慢喝完 {n} 杯，中間不能滑手機。"
          },
          {
            "kind": "drink",
            "text": "喝 {n} 杯，喝完用播報腔說「任務完成」。"
          },
          {
            "kind": "drink",
            "text": "先說一個冷笑話，再喝 {n} 杯。"
          },
          {
            "kind": "side",
            "text": "對{side}的人說出他／她今天的一個優點。"
          },
          {
            "kind": "side",
            "text": "跟{side}的人擊掌三次，並說「今晚辛苦了」。"
          },
          {
            "kind": "side",
            "text": "學{side}的人說話十秒，讓大家猜你在學誰。"
          },
          {
            "kind": "side",
            "text": "請{side}的人出一個表情，你維持五秒。"
          },
          {
            "kind": "side",
            "text": "用播報腔介紹{side}的人，至少講兩句。"
          },
          {
            "kind": "side",
            "text": "跟{side}的人猜拳一輪，輸的人喝一杯。"
          },
          {
            "kind": "side",
            "text": "對{side}的人說「謝謝你來」，再一起舉杯。"
          },
          {
            "kind": "side",
            "text": "模仿一種動物，讓{side}的人猜。"
          },
          {
            "kind": "side",
            "text": "請{side}的人指定一個詞，你用這個詞造一句稱讚。"
          },
          {
            "kind": "side",
            "text": "跟{side}的人交換一個只有你們這輪使用的暗號手勢。"
          },
          {
            "kind": "side",
            "text": "幫{side}的人想一個今晚的封號，並大聲宣布。"
          },
          {
            "kind": "side",
            "text": "對{side}的人比勝利手勢，並說「今晚你最罩」。"
          },
          {
            "kind": "side",
            "text": "讓{side}的人問你一個輕鬆問題，你要立刻回答。"
          },
          {
            "kind": "side",
            "text": "跟{side}的人同時比一個相同手勢，三次內要成功。"
          },
          {
            "kind": "side",
            "text": "對{side}的人說一句今晚的開場白。"
          },
          {
            "kind": "side",
            "text": "跟{side}的人一起從五倒數到一，再一起喊乾杯。"
          },
          {
            "kind": "side",
            "text": "請{side}的人出一首歌，你清唱兩句副歌。"
          },
          {
            "kind": "side",
            "text": "對{side}的人比一個你現在的心情表情。"
          },
          {
            "kind": "side",
            "text": "用一句話形容{side}的人今晚的穿搭或氣氛。"
          },
          {
            "kind": "side",
            "text": "請{side}的人指定一個動物，你模仿三秒。"
          }
        ]
      },
      "spicy": {
        "truth": [
          "現場誰最讓你想再多聊幾句？",
          "你心動的第一個徵兆通常是什麼？",
          "你比較喜歡先被約，還是自己開口約人？",
          "你覺得怎樣的笑容最讓人想靠近？",
          "你有沒有對現場誰偷偷多看過一眼？",
          "你理想的約會是什麼樣子？",
          "你比較容易被哪一種說話語氣打動？",
          "如果可以對現場一人說一句真心話，你想說什麼？",
          "你覺得自己跟人熟起來之後，是哪一種相處類型？",
          "你最想被怎樣稱讚？",
          "有沒有一首歌，會讓你想到某個特別的人？",
          "你比較喜歡熱鬧的約會，還是安靜散步？",
          "你覺得牽手的時機，什麼時候最剛好？",
          "你曾經為了見誰，特別整理過外表？",
          "你最想聽現場誰說一句鼓勵的話？",
          "你心裡覺得「喜歡」跟「欣賞」差在哪？",
          "你有沒有一次差點把好感說出口，最後沒說？",
          "你覺得怎樣的擁抱最讓人安心？",
          "你比較在意對方記得你的小事，還是準備小驚喜？",
          "如果今晚只能跟一個人對視十秒，你想選誰？",
          "你最想收到什麼樣的情話？",
          "你覺得自己什麼時候最有魅力？",
          "你有沒有因為一句話，就對某人改觀？",
          "你理想中把心意說清楚的場合是什麼樣子？",
          "你比較喜歡對方主動靠近，還是慢慢熟？",
          "你最想跟現場誰一起看夜景？",
          "你有沒有把某人的訊息特別留意過？",
          "你覺得曖昧最迷人的瞬間是什麼？",
          "如果可以問現場一人一個問題，你想問什麼？",
          "你有沒有偷偷希望誰坐到你旁邊？"
        ],
        "dare": [
          {
            "kind": "drink",
            "text": "自己喝 {n} 杯，喝完對現場一人說「今晚有你真好」。"
          },
          {
            "kind": "drink",
            "text": "跟{side}的人一起舉杯，你喝 {n} 杯，並看著對方說乾杯。"
          },
          {
            "kind": "drink",
            "text": "喝 {n} 杯，喝完對{side}的人微笑三秒。"
          },
          {
            "kind": "drink",
            "text": "先說一句今晚的心情，再喝 {n} 杯。"
          },
          {
            "kind": "drink",
            "text": "喝 {n} 杯，期間要跟{side}的人對視。"
          },
          {
            "kind": "drink",
            "text": "用雙手捧杯喝 {n} 杯，喝完對{side}的人點頭。"
          },
          {
            "kind": "side",
            "text": "跟{side}的人對視五秒，誰先笑誰再喝一口。"
          },
          {
            "kind": "side",
            "text": "對{side}的人說一句不油的甜言蜜語。"
          },
          {
            "kind": "side",
            "text": "如果對方同意，輕輕握住{side}的人的手三秒。可拒絕改喝酒。"
          },
          {
            "kind": "side",
            "text": "如果對方同意，給{side}的人一個短暫的擁抱。可拒絕改喝酒。"
          },
          {
            "kind": "side",
            "text": "對{side}的人說出你覺得他／她最吸引人的一點。"
          },
          {
            "kind": "side",
            "text": "如果對方同意，跟{side}的人坐近一點，一起舉杯。可拒絕改喝酒。"
          },
          {
            "kind": "side",
            "text": "用溫柔的語氣叫一次{side}的人的名字。"
          },
          {
            "kind": "side",
            "text": "對{side}的人說「今晚有你真好」。"
          },
          {
            "kind": "side",
            "text": "如果對方同意，靠近{side}的人說一句稱讚的悄悄話。可拒絕改喝酒。"
          },
          {
            "kind": "side",
            "text": "跟{side}的人一起比一個愛心，並看著對方。"
          },
          {
            "kind": "side",
            "text": "對{side}的人眨眼，再真誠地笑一下。"
          },
          {
            "kind": "side",
            "text": "如果對方同意，幫{side}的人把衣領或頭髮輕輕整理一下。可拒絕改喝酒。"
          },
          {
            "kind": "side",
            "text": "如果對方同意，跟{side}的人十指交扣三秒。可拒絕改喝酒。"
          },
          {
            "kind": "side",
            "text": "對{side}的人說一個你想再約出來聊天的理由。"
          },
          {
            "kind": "side",
            "text": "跟{side}的人對視，並說出對方今天的一個優點。"
          },
          {
            "kind": "side",
            "text": "請{side}的人聽你說一句真心稱讚，說完兩人都舉杯。"
          },
          {
            "kind": "side",
            "text": "如果對方同意，牽著{side}的人的手一起數到五。可拒絕改喝酒。"
          },
          {
            "kind": "side",
            "text": "對{side}的人說一句你平常不好意思講的好話。"
          },
          {
            "kind": "side",
            "text": "如果對方同意，跟{side}的人肩並肩靠近十秒。可拒絕改喝酒。"
          },
          {
            "kind": "side",
            "text": "對{side}的人說一句今晚最想留下的感覺。"
          },
          {
            "kind": "side",
            "text": "當眾對{side}的人說出你欣賞他／她的地方。"
          },
          {
            "kind": "side",
            "text": "用一句甜言蜜語形容{side}的人今晚的笑容。"
          },
          {
            "kind": "side",
            "text": "如果對方同意，跟{side}的人輕輕碰一下杯，並對視。可拒絕改喝酒。"
          },
          {
            "kind": "side",
            "text": "問{side}的人今晚最開心的一刻，並認真聽完。"
          }
        ]
      },
      "bold": {
        "truth": [
          "有沒有在公共場合直接跟曖昧或交往對象互相調戲？怎麼調戲對方？可只答有／沒有。拒答喝 {n} 杯。",
          "你的初吻是在什麼場合？對方是誰可以不說。拒答喝 {n} 杯。",
          "最難忘的一次吻發生在哪裡？只說場合和氣氛。拒答喝 {n} 杯。",
          "你去過最大膽的約會地點是哪裡？拒答喝 {n} 杯。",
          "看一個人的穿著或身材，你最先被哪裡吸引？拒答喝 {n} 杯。",
          "說一件曖昧期裡你沒讓對方知道的小秘密。可只答有／沒有。拒答喝 {n} 杯。",
          "你有沒有同時曖昧兩個人？後來怎麼收？可只答有／沒有。拒答喝 {n} 杯。",
          "你有沒有跟前任藕斷絲連？現在還有聯絡嗎？可只答有／沒有。拒答喝 {n} 杯。",
          "在場誰最性感？說一個原因，可以是眼神、笑容或穿著。拒答喝 {n} 杯。",
          "你有沒有第一次約會就想親對方？可只答有／沒有。拒答喝 {n} 杯。",
          "你因為吃醋做過最誇張的一件事是什麼？拒答喝 {n} 杯。",
          "你有沒有偷偷對朋友的伴侶心動？可只答有／沒有。拒答喝 {n} 杯。",
          "你最不想被前任知道的秘密是什麼？可只說類型。拒答喝 {n} 杯。",
          "在車上或電影院，你做過最大膽的親密舉動是什麼？只說到親吻或擁抱。可只答有／沒有。拒答喝 {n} 杯。",
          "你有沒有在朋友面前故意跟曖昧對象靠很近，讓大家看懂？可只答有／沒有。拒答喝 {n} 杯。",
          "你最常用哪一種小動作試探對方喜不喜歡你？拒答喝 {n} 杯。",
          "你有沒有傳過讓自己事後害羞的曖昧訊息？可只答有／沒有。拒答喝 {n} 杯。",
          "你覺得自己穿著或身材哪一點最容易讓人想靠近？拒答喝 {n} 杯。",
          "你有沒有在派對上跟剛認識的人擁抱或親吻，隔天覺得太快？可只答有／沒有。拒答喝 {n} 杯。",
          "如果今晚可以親在場一人的臉頰，你想親誰？拒答喝 {n} 杯。",
          "你有沒有為了讓曖昧對象吃醋，故意跟別人靠近？可只答有／沒有。拒答喝 {n} 杯。",
          "你最想隱瞞的一段曖昧，現在是什麼狀態？可只答有／沒有。拒答喝 {n} 杯。",
          "你有沒有在微醺時對人說過「我想親你」？可只答有／沒有。拒答喝 {n} 杯。",
          "你理想中最大膽、但不越線的約會行程是什麼？拒答喝 {n} 杯。",
          "在場誰的眼神最讓你想靠近？拒答喝 {n} 杯。",
          "你有沒有跟交往對象在公共場合做過比牽手更明顯的親密舉動？只說到擁抱或親吻。可只答有／沒有。拒答喝 {n} 杯。",
          "你第一次對人動心到想擁抱，是什麼情況？拒答喝 {n} 杯。",
          "你有沒有同時被兩個人追，卻沒有立刻說清楚？可只答有／沒有。拒答喝 {n} 杯。",
          "你跟前任之間，最想斷乾淨卻還沒做到的一件事是什麼？可只答有／沒有。拒答喝 {n} 杯。",
          "如果只能保留一次親吻的記憶，你會留哪一次？只說場合。拒答喝 {n} 杯。"
        ],
        "dare": [
          {
            "kind": "drink",
            "text": "自己喝 {n} 杯，喝完用最性感的聲音對全桌說「今晚我最大膽」。"
          },
          {
            "kind": "drink",
            "text": "跟{side}的人共喝一杯，同一支吸管。你喝 {n} 杯。雙方同意才做，可拒絕改喝酒。"
          },
          {
            "kind": "drink",
            "text": "喝 {n} 杯，期間跟{side}的人鼻尖對鼻尖。雙方同意才做，可拒絕改喝酒。"
          },
          {
            "kind": "drink",
            "text": "跟{side}的人喝交杯 {n} 杯。雙方同意才做，可拒絕改喝酒。"
          },
          {
            "kind": "drink",
            "text": "喝 {n} 杯，喝完用氣音對{side}的人說一句話。"
          },
          {
            "kind": "drink",
            "text": "先對{side}的人說今晚最想一起做的約會，再喝 {n} 杯。"
          },
          {
            "kind": "drink",
            "text": "喝 {n} 杯，期間坐在{side}的人旁邊並看著對方。雙方同意才做，可拒絕改喝酒。"
          },
          {
            "kind": "drink",
            "text": "自己喝 {n} 杯，喝完對{side}的人眨一下眼。"
          },
          {
            "kind": "side",
            "text": "親一下{side}的人的臉頰。雙方同意才做，可拒絕改喝酒。"
          },
          {
            "kind": "side",
            "text": "親一下{side}的人的手背。雙方同意才做，可拒絕改喝酒。"
          },
          {
            "kind": "side",
            "text": "坐在{side}的人大腿上一輪，下一輪開始前下來。雙方同意才做，可拒絕改喝酒。"
          },
          {
            "kind": "side",
            "text": "從背後抱住{side}的人十秒。雙方同意才做，可拒絕改喝酒。"
          },
          {
            "kind": "side",
            "text": "用最性感的聲音對{side}的人說一句你現在想說的話。可拒絕改喝酒。"
          },
          {
            "kind": "side",
            "text": "跟{side}的人鼻尖對鼻尖十秒。雙方同意才做，可拒絕改喝酒。"
          },
          {
            "kind": "side",
            "text": "跟{side}的人口對口傳一張紙牌，紙牌不能掉。雙方同意才做，可拒絕改喝酒。"
          },
          {
            "kind": "side",
            "text": "跟{side}的人口對口傳一片餅乾或小零食。雙方同意才做，可拒絕改喝酒。"
          },
          {
            "kind": "side",
            "text": "單腳跨坐在{side}的人腿側一下就起來。雙方同意才做，可拒絕改喝酒。"
          },
          {
            "kind": "side",
            "text": "對{side}的人跳十秒街舞，或你最會的舞步。"
          },
          {
            "kind": "side",
            "text": "在{side}的人耳邊說你最想和他／她做的一個約會。雙方同意才做，可拒絕改喝酒。"
          },
          {
            "kind": "side",
            "text": "請{side}的人選一個部位，限手、肩或臉頰，你輕碰一下。雙方同意才做，可拒絕改喝酒。"
          },
          {
            "kind": "side",
            "text": "跟{side}的人共用一支吸管喝一口。雙方同意才做，可拒絕改喝酒。"
          },
          {
            "kind": "side",
            "text": "把臉靠近{side}的人耳邊，用氣音叫一次對方的名字。雙方同意才做，可拒絕改喝酒。"
          },
          {
            "kind": "side",
            "text": "讓{side}的人坐近到肩膀相碰，維持到這輪結束。雙方同意才做，可拒絕改喝酒。"
          },
          {
            "kind": "side",
            "text": "對{side}的人說出你覺得他／她最性感的一個地方，限穿著、笑容或眼神。"
          },
          {
            "kind": "side",
            "text": "牽起{side}的人的手，親一下手背。雙方同意才做，可拒絕改喝酒。"
          },
          {
            "kind": "side",
            "text": "從側面環住{side}的人的肩十秒。雙方同意才做，可拒絕改喝酒。"
          },
          {
            "kind": "side",
            "text": "用最撩的語氣對{side}的人說「再靠近一點」。可拒絕改喝酒。"
          },
          {
            "kind": "side",
            "text": "跟{side}的人額頭相抵五秒。雙方同意才做，可拒絕改喝酒。"
          },
          {
            "kind": "side",
            "text": "請{side}的人指定臉頰或手背，你親一下。雙方同意才做，可拒絕改喝酒。"
          },
          {
            "kind": "side",
            "text": "坐到{side}的人腿上，一起舉杯後立刻下來。雙方同意才做，可拒絕改喝酒。"
          }
        ]
      }
    }
  },
  "en": {
    "htmlLang": "en",
    "sides": {
      "left": "left",
      "right": "right"
    },
    "text": {
      "pageTitle": "Ryoen Truth or Dare",
      "description": "Ryoen Truth or Dare. Two to eight players put a finger on the screen, and one person is picked for truth or dare.",
      "title": "Ryoen Truth or Dare",
      "rules": "Rules",
      "reset": "Reset",
      "soundOn": "Sound on",
      "soundOff": "Sound off",
      "soundLabel": "Sound",
      "levelLabel": "Level",
      "levelEasy": "Easy",
      "levelSpicy": "Flirty",
      "levelBold": "Bold",
      "simOn": "Simulate: On",
      "simOff": "Simulate: Off",
      "playersLabel": "Players",
      "playersSub": "",
      "play": "PLAY",
      "back": "Cover",
      "countdownLabel": "COUNT",
      "emptySim": "Each of the {n} players, put one finger down. Tap empty space to add a finger, then tap a ring to remove it.",
      "emptyTouch": "Each of the {n} players, put one finger down.",
      "needMore": "{n} more to go",
      "count": "{n} fingers down",
      "settling": " · waiting for a steady count",
      "counting": " · counting down. Lift or add a finger and it starts over",
      "scanning": " · picking someone",
      "full": "This round is full at {n}. Extra fingers stay out.",
      "winner": "Player {n} is up! Pick Truth or Dare",
      "truth": "Truth",
      "dare": "Dare",
      "cardTruth": "Truth",
      "cardDare": "Dare",
      "penalty": "Skip it: drink {n}",
      "refuseNote": "You can refuse and drink instead",
      "again": "Next round",
      "drinkNote": "Please drink responsibly. No alcohol under 18.",
      "rulesTitle": "Game rules",
      "rulesSub": "HOW TO PLAY",
      "rulesSteps": [
        { "title": "Pick players", "body": "Choose 2 to 8, then tap PLAY." },
        { "title": "Place fingers", "body": "Each person puts one finger down." },
        { "title": "Countdown", "body": "After 3 steady seconds, one person is picked." },
        { "title": "Truth or Dare", "body": "The chosen person picks one. Skip and drink." },
        { "title": "Three levels", "body": "Easy, Flirty, or Bold. Touch needs both to agree.", "emphasis": true },
        { "title": "You can refuse", "body": "Any card can be refused. Drink instead.", "emphasis": true }
      ],
      "rulesNote": "On a computer, turn on Simulate and tap empty space",
      "resetTitle": "Start over?",
      "resetBody": "Clear this round's questions and reshuffle the deck",
      "resetConfirm": "Reset",
      "cancel": "Cancel",
      "resetDone": "Reshuffled",
      "close": "Got it",
      "langLabel": "Language",
      "playersPrev": "Fewer players",
      "playersNext": "More players"
    },
    "banks": {
      "easy": {
        "truth": [
          "What made you laugh the hardest recently?",
          "What's your usual late-night order?",
          "What kind of photos fill your camera roll?",
          "Where do you want to go back to?",
          "What was your childhood nickname?",
          "Which animal freaks you out the most?",
          "What was the last thing you did before heading out today?",
          "What song have you had on repeat lately?",
          "If you could learn one skill right now, what would it be?",
          "What do you grab most at the convenience store?",
          "What's a small thing that made you happy lately?",
          "Are you more of an early sleeper or a night owl?",
          "Whose life at this table would you swap with for a day, and why?",
          "What's the phrase you say all the time?",
          "What was your first part-time job?",
          "What kind of movie scares you the most?",
          "If a small bonus landed tomorrow, what would you buy first?",
          "What's one little habit you want to drop?",
          "What's your favorite season, and why?",
          "What were you doing the last time you stayed up way too late?",
          "If you were a drink, which one would you be?",
          "You can take only three things to a desert island. What do you bring?",
          "What do your friends roast you for most?",
          "What's your ideal weekend?",
          "What's the dish you actually cook well?",
          "What's the lie you tell yourself most? Like \"one more scroll, then sleep.\"",
          "What show or game do you most want to see live?",
          "Who at this table is best at lifting the mood?",
          "What's your usual bubble tea order? Sweetness and ice?",
          "If tomorrow suddenly became a day off, what's the first thing you'd do?"
        ],
        "dare": [
          {
            "kind": "drink",
            "text": "Drink {n} yourself, then say cheers to the table."
          },
          {
            "kind": "drink",
            "text": "Hold the cup with your other hand and drink {n}."
          },
          {
            "kind": "drink",
            "text": "Raise a glass with the whole table, then drink {n}."
          },
          {
            "kind": "drink",
            "text": "Drink {n}, and say \"tonight's a good night\" after every sip."
          },
          {
            "kind": "drink",
            "text": "Raise a glass with the person on your left. You drink {n}."
          },
          {
            "kind": "drink",
            "text": "Raise a glass with the person on your right. You drink {n}."
          },
          {
            "kind": "drink",
            "text": "Close your eyes and drink {n}. Keep the cup steady yourself."
          },
          {
            "kind": "drink",
            "text": "Finish {n} slowly. No scrolling your phone in between."
          },
          {
            "kind": "drink",
            "text": "Drink {n}, then announce \"mission complete\" like a news anchor."
          },
          {
            "kind": "drink",
            "text": "Tell a dad joke, then drink {n}."
          },
          {
            "kind": "side",
            "text": "Tell the person on your {side} one good thing about them today."
          },
          {
            "kind": "side",
            "text": "High-five the person on your {side} three times and say \"thanks for tonight.\""
          },
          {
            "kind": "side",
            "text": "Copy how the person on your {side} talks for ten seconds. Let the table guess who it is."
          },
          {
            "kind": "side",
            "text": "Ask the person on your {side} for a face. Hold it for five seconds."
          },
          {
            "kind": "side",
            "text": "Introduce the person on your {side} like a host. At least two sentences."
          },
          {
            "kind": "side",
            "text": "Play one round of rock-paper-scissors with the person on your {side}. The loser drinks one."
          },
          {
            "kind": "side",
            "text": "Tell the person on your {side} \"thanks for coming,\" then raise a glass together."
          },
          {
            "kind": "side",
            "text": "Act like an animal and let the person on your {side} guess."
          },
          {
            "kind": "side",
            "text": "Ask the person on your {side} for a word, then use it in a compliment."
          },
          {
            "kind": "side",
            "text": "Trade a secret hand signal with the person on your {side}, just for this round."
          },
          {
            "kind": "side",
            "text": "Give the person on your {side} a title for tonight and announce it out loud."
          },
          {
            "kind": "side",
            "text": "Flash a peace sign at the person on your {side} and say \"you've got this table tonight.\""
          },
          {
            "kind": "side",
            "text": "Let the person on your {side} ask you an easy question. Answer right away."
          },
          {
            "kind": "side",
            "text": "Throw the same hand sign as the person on your {side} at the same time. Get it within three tries."
          },
          {
            "kind": "side",
            "text": "Give the person on your {side} an opening line for tonight."
          },
          {
            "kind": "side",
            "text": "Count down from five with the person on your {side}, then shout cheers together."
          },
          {
            "kind": "side",
            "text": "Ask the person on your {side} for a song, then sing two lines of the chorus."
          },
          {
            "kind": "side",
            "text": "Show the person on your {side} the face that matches your mood right now."
          },
          {
            "kind": "side",
            "text": "Describe tonight's outfit or vibe of the person on your {side} in one line."
          },
          {
            "kind": "side",
            "text": "Ask the person on your {side} to pick an animal. Act it out for three seconds."
          }
        ]
      },
      "spicy": {
        "truth": [
          "Who at this table do you want to keep talking to a little longer?",
          "What's usually the first sign that you're catching feelings?",
          "Do you like being asked out first, or making the first move?",
          "What kind of smile makes you want to lean in?",
          "Have you stolen an extra glance at anyone here?",
          "What does your ideal date look like?",
          "What tone of voice gets to you fastest?",
          "If you could tell one person here one honest thing, what would you say?",
          "Once you get close to someone, what kind of person are you with them?",
          "How do you most want to be complimented?",
          "Is there a song that always brings someone specific to mind?",
          "Do you prefer a lively date, or a quiet walk?",
          "When does holding hands feel like the right moment?",
          "Have you ever dressed up just because you were going to see someone?",
          "Whose pep talk would you most want to hear tonight?",
          "In your head, what's the difference between liking someone and admiring them?",
          "Have you almost said you liked someone, then swallowed it?",
          "What kind of hug makes you feel safest?",
          "Do you care more that they remember little things, or that they plan a small surprise?",
          "If you could hold eye contact with only one person for ten seconds tonight, who would it be?",
          "What kind of sweet line do you most want to hear?",
          "When do you feel most attractive?",
          "Has one sentence ever completely changed how you saw someone?",
          "What setting feels right for finally saying how you feel?",
          "Do you like it when someone moves closer first, or when things warm up slowly?",
          "Who here would you most want to watch the night view with?",
          "Have you ever paid extra attention to someone's messages?",
          "What's the most charming moment of a situationship?",
          "If you could ask one person here one question, what would you ask?",
          "Have you secretly hoped someone would sit next to you?"
        ],
        "dare": [
          {
            "kind": "drink",
            "text": "Drink {n} yourself, then tell one person here \"tonight's better with you in it.\""
          },
          {
            "kind": "drink",
            "text": "Raise a glass with the person on your {side}, drink {n}, and look at them when you say cheers."
          },
          {
            "kind": "drink",
            "text": "Drink {n}, then smile at the person on your {side} for three seconds."
          },
          {
            "kind": "drink",
            "text": "Say how tonight feels in one line, then drink {n}."
          },
          {
            "kind": "drink",
            "text": "Drink {n} while holding eye contact with the person on your {side}."
          },
          {
            "kind": "drink",
            "text": "Hold the cup with both hands, drink {n}, then nod at the person on your {side}."
          },
          {
            "kind": "side",
            "text": "Hold eye contact with the person on your {side} for five seconds. Whoever laughs first takes another sip."
          },
          {
            "kind": "side",
            "text": "Give the person on your {side} a sweet line that doesn't sound cheesy."
          },
          {
            "kind": "side",
            "text": "If they agree, gently hold the hand of the person on your {side} for three seconds. You can refuse and drink instead."
          },
          {
            "kind": "side",
            "text": "If they agree, give the person on your {side} a short hug. You can refuse and drink instead."
          },
          {
            "kind": "side",
            "text": "Tell the person on your {side} the one thing you find most attractive about them."
          },
          {
            "kind": "side",
            "text": "If they agree, sit a little closer to the person on your {side} and raise a glass together. You can refuse and drink instead."
          },
          {
            "kind": "side",
            "text": "Say the name of the person on your {side} once, softly."
          },
          {
            "kind": "side",
            "text": "Tell the person on your {side} \"tonight's better with you in it.\""
          },
          {
            "kind": "side",
            "text": "If they agree, lean in and whisper a compliment to the person on your {side}. You can refuse and drink instead."
          },
          {
            "kind": "side",
            "text": "Make a heart with the person on your {side} and look at them while you do it."
          },
          {
            "kind": "side",
            "text": "Wink at the person on your {side}, then give them a real smile."
          },
          {
            "kind": "side",
            "text": "If they agree, lightly fix the collar or hair of the person on your {side}. You can refuse and drink instead."
          },
          {
            "kind": "side",
            "text": "If they agree, lace fingers with the person on your {side} for three seconds. You can refuse and drink instead."
          },
          {
            "kind": "side",
            "text": "Tell the person on your {side} one reason you'd want to hang out again."
          },
          {
            "kind": "side",
            "text": "Look at the person on your {side} and name one good thing about them today."
          },
          {
            "kind": "side",
            "text": "Give the person on your {side} one honest compliment. Then you both raise a glass."
          },
          {
            "kind": "side",
            "text": "If they agree, hold hands with the person on your {side} and count to five together. You can refuse and drink instead."
          },
          {
            "kind": "side",
            "text": "Tell the person on your {side} something nice you usually wouldn't say out loud."
          },
          {
            "kind": "side",
            "text": "If they agree, sit shoulder to shoulder with the person on your {side} for ten seconds. You can refuse and drink instead."
          },
          {
            "kind": "side",
            "text": "Tell the person on your {side} the feeling you most want to keep from tonight."
          },
          {
            "kind": "side",
            "text": "Say out loud what you admire about the person on your {side}."
          },
          {
            "kind": "side",
            "text": "Describe tonight's smile of the person on your {side} with one sweet line."
          },
          {
            "kind": "side",
            "text": "If they agree, lightly clink glasses with the person on your {side} and hold eye contact. You can refuse and drink instead."
          },
          {
            "kind": "side",
            "text": "Ask the person on your {side} about their happiest moment tonight, and actually listen."
          }
        ]
      },
      "bold": {
        "truth": [
          "Have you ever openly flirted with a crush or partner in public? How did you do it? Yes or no is enough. Skip it and drink {n}.",
          "Where did your first kiss happen? You don't have to say who. Skip it and drink {n}.",
          "Where was the kiss you remember most? Just the place and the mood. Skip it and drink {n}.",
          "What's the boldest place you've ever gone on a date? Skip it and drink {n}.",
          "When you look at someone's outfit or figure, what catches you first? Skip it and drink {n}.",
          "Share one little secret from a situationship that the other person never knew. Yes or no is enough. Skip it and drink {n}.",
          "Have you ever been into two people at the same time? How did you wrap it up? Yes or no is enough. Skip it and drink {n}.",
          "Have you stayed tangled up with an ex? Are you still in touch? Yes or no is enough. Skip it and drink {n}.",
          "Who here is the most attractive? Give one reason: eyes, smile, or outfit. Skip it and drink {n}.",
          "Have you ever wanted to kiss someone on the first date? Yes or no is enough. Skip it and drink {n}.",
          "What's the most extra thing you've done because you were jealous? Skip it and drink {n}.",
          "Have you ever secretly caught feelings for a friend's partner? Yes or no is enough. Skip it and drink {n}.",
          "What's the secret you least want an ex to know? You can just name the type. Skip it and drink {n}.",
          "What's the boldest close moment you've had in a car or a movie theater? Keep it to a kiss or a hug. Yes or no is enough. Skip it and drink {n}.",
          "Have you ever sat extra close to a crush in front of friends so everyone would get it? Yes or no is enough. Skip it and drink {n}.",
          "What's the little move you use most to test if someone likes you? Skip it and drink {n}.",
          "Have you ever sent a flirty text that made you cringe later? Yes or no is enough. Skip it and drink {n}.",
          "What about your outfit or figure makes people want to come closer? Skip it and drink {n}.",
          "Have you ever hugged or kissed someone you'd just met at a party, then felt it was too fast the next day? Yes or no is enough. Skip it and drink {n}.",
          "If you could kiss one person here on the cheek tonight, who would it be? Skip it and drink {n}.",
          "Have you ever gotten close to someone else just to make a crush jealous? Yes or no is enough. Skip it and drink {n}.",
          "What's the status of the situationship you most want to hide? Yes or no is enough. Skip it and drink {n}.",
          "Have you ever told someone \"I want to kiss you\" while a little tipsy? Yes or no is enough. Skip it and drink {n}.",
          "What's the boldest date plan you can imagine that still stays in bounds? Skip it and drink {n}.",
          "Whose eyes here make you want to lean in? Skip it and drink {n}.",
          "Have you ever done something more obvious than holding hands with a partner in public? Keep it to a hug or a kiss. Yes or no is enough. Skip it and drink {n}.",
          "When was the first time you liked someone enough to want a hug? Skip it and drink {n}.",
          "Have you ever been pursued by two people and not cleared it up right away? Yes or no is enough. Skip it and drink {n}.",
          "What's the one thing with an ex you meant to cut clean, but still haven't? Yes or no is enough. Skip it and drink {n}.",
          "If you could keep only one kiss in your memory, which one stays? Just the setting. Skip it and drink {n}."
        ],
        "dare": [
          {
            "kind": "drink",
            "text": "Drink {n} yourself, then tell the table in your most attractive voice, \"I'm the boldest one tonight.\""
          },
          {
            "kind": "drink",
            "text": "Share one drink with the person on your {side}, same straw. You drink {n}. Only if you both agree. You can refuse and drink instead."
          },
          {
            "kind": "drink",
            "text": "Drink {n} with your nose touching the person on your {side}. Only if you both agree. You can refuse and drink instead."
          },
          {
            "kind": "drink",
            "text": "Do a linked-arm toast with the person on your {side} for {n}. Only if you both agree. You can refuse and drink instead."
          },
          {
            "kind": "drink",
            "text": "Drink {n}, then whisper one line to the person on your {side}."
          },
          {
            "kind": "drink",
            "text": "Tell the person on your {side} the date you most want to go on tonight, then drink {n}."
          },
          {
            "kind": "drink",
            "text": "Drink {n} while sitting beside the person on your {side} and looking at them. Only if you both agree. You can refuse and drink instead."
          },
          {
            "kind": "drink",
            "text": "Drink {n} yourself, then wink at the person on your {side}."
          },
          {
            "kind": "side",
            "text": "Kiss the cheek of the person on your {side}. Only if you both agree. You can refuse and drink instead."
          },
          {
            "kind": "side",
            "text": "Kiss the back of the hand of the person on your {side}. Only if you both agree. You can refuse and drink instead."
          },
          {
            "kind": "side",
            "text": "Sit on the lap of the person on your {side} for one round, and get up before the next round. Only if you both agree. You can refuse and drink instead."
          },
          {
            "kind": "side",
            "text": "Hug the person on your {side} from behind for ten seconds. Only if you both agree. You can refuse and drink instead."
          },
          {
            "kind": "side",
            "text": "Say one thing you want to say right now to the person on your {side}, in your most attractive voice. You can refuse and drink instead."
          },
          {
            "kind": "side",
            "text": "Touch noses with the person on your {side} for ten seconds. Only if you both agree. You can refuse and drink instead."
          },
          {
            "kind": "side",
            "text": "Pass a playing card mouth to mouth with the person on your {side}. Don't drop it. Only if you both agree. You can refuse and drink instead."
          },
          {
            "kind": "side",
            "text": "Pass a cracker or small snack mouth to mouth with the person on your {side}. Only if you both agree. You can refuse and drink instead."
          },
          {
            "kind": "side",
            "text": "Swing one leg over the side of the person on your {side} for a second, then stand up. Only if you both agree. You can refuse and drink instead."
          },
          {
            "kind": "side",
            "text": "Dance for ten seconds for the person on your {side}, street style or whatever you do best."
          },
          {
            "kind": "side",
            "text": "Whisper in the ear of the person on your {side} the date you most want to go on with them. Only if you both agree. You can refuse and drink instead."
          },
          {
            "kind": "side",
            "text": "Let the person on your {side} pick a spot: hand, shoulder, or cheek. Touch it lightly. Only if you both agree. You can refuse and drink instead."
          },
          {
            "kind": "side",
            "text": "Share a straw with the person on your {side} for one sip. Only if you both agree. You can refuse and drink instead."
          },
          {
            "kind": "side",
            "text": "Lean close to the ear of the person on your {side} and whisper their name once. Only if you both agree. You can refuse and drink instead."
          },
          {
            "kind": "side",
            "text": "Have the person on your {side} sit close enough that your shoulders touch, until this round ends. Only if you both agree. You can refuse and drink instead."
          },
          {
            "kind": "side",
            "text": "Tell the person on your {side} the one thing you find most attractive about them: outfit, smile, or eyes only."
          },
          {
            "kind": "side",
            "text": "Take the hand of the person on your {side} and kiss the back of it. Only if you both agree. You can refuse and drink instead."
          },
          {
            "kind": "side",
            "text": "Wrap an arm around the shoulders of the person on your {side} from the side for ten seconds. Only if you both agree. You can refuse and drink instead."
          },
          {
            "kind": "side",
            "text": "Tell the person on your {side} \"come a little closer,\" in your most teasing voice. You can refuse and drink instead."
          },
          {
            "kind": "side",
            "text": "Rest your forehead against the person on your {side} for five seconds. Only if you both agree. You can refuse and drink instead."
          },
          {
            "kind": "side",
            "text": "Let the person on your {side} choose cheek or the back of the hand, then kiss that spot. Only if you both agree. You can refuse and drink instead."
          },
          {
            "kind": "side",
            "text": "Sit on the lap of the person on your {side}, raise a glass together, then get right back up. Only if you both agree. You can refuse and drink instead."
          }
        ]
      }
    }
  },
  "ja": {
    "htmlLang": "ja",
    "sides": {
      "left": "左",
      "right": "右"
    },
    "text": {
      "pageTitle": "良縁 本音か挑戦か",
      "description": "良縁 本音か挑戦か。2〜8人で指を画面に置き、選ばれた一人が本音か挑戦かを引きます。",
      "title": "良縁 本音か挑戦か",
      "rules": "ルール",
      "reset": "やり直し",
      "soundOn": "音オン",
      "soundOff": "音オフ",
      "soundLabel": "音",
      "levelLabel": "レベル",
      "levelEasy": "ライト",
      "levelSpicy": "ドキドキ",
      "levelBold": "大胆",
      "simOn": "人数シミュ：オン",
      "simOff": "人数シミュ：オフ",
      "playersLabel": "人数",
      "playersSub": "PLAYERS",
      "play": "PLAY",
      "back": "表紙",
      "countdownLabel": "カウント",
      "emptySim": "{n}人、それぞれ指を1本置いてください。空白をタップで仮想の指を置き、リングをタップで外せます。",
      "emptyTouch": "{n}人、それぞれ指を1本置いてください。",
      "needMore": "あと{n}人",
      "count": "いま{n}本の指",
      "settling": " · 人数が落ち着くのを待っています",
      "counting": " · カウント中。指が増減するとやり直しです",
      "scanning": " · ひとり選んでいます",
      "full": "この回は{n}人で満員です。余分な指は入りません。",
      "winner": "{n}番が当たり！本音か挑戦かを選んでください",
      "truth": "本音",
      "dare": "挑戦",
      "cardTruth": "本音",
      "cardDare": "挑戦",
      "penalty": "答えない・やらない場合：{n}杯",
      "refuseNote": "断って飲むこともできます",
      "again": "次のラウンド",
      "drinkNote": "お酒はほどほどに。20歳未満は飲酒できません。",
      "rulesTitle": "遊び方",
      "rulesSub": "HOW TO PLAY",
      "rulesSteps": [
        { "title": "人数を選ぶ", "body": "表紙で2〜8人を選び、PLAYを押します。" },
        { "title": "指を置く", "body": "一人一本ずつ置くと、色、リング、番号が出ます。" },
        { "title": "カウント", "body": "人数が落ち着いたら3秒数え、一人を選びます。" },
        { "title": "本音か挑戦", "body": "選ばれた人がどちらかを選びます。断るとカードどおり飲みます。" },
        { "title": "3つのレベル", "body": "ライト、ドキドキ、大胆。触れ合うときは双方の同意が必要です。", "emphasis": true },
        { "title": "断ってよい", "body": "どのカードも断って、代わりに飲めます。", "emphasis": true }
      ],
      "rulesNote": "パソコンでは人数シミュをオンにし、空白をタップ",
      "resetTitle": "やり直しますか？",
      "resetBody": "この局の出題記録を消し、問題をシャッフルし直します",
      "resetConfirm": "やり直す",
      "cancel": "キャンセル",
      "resetDone": "シャッフルしました",
      "close": "わかった",
      "langLabel": "言語",
      "playersPrev": "人数を減らす",
      "playersNext": "人数を増やす"
    },
    "banks": {
      "easy": {
        "truth": [
          "最近いちばん笑ったの、何がきっかけ？",
          "よく頼む夜食って何？",
          "スマホの写真、いちばん多いのはどんな写真？",
          "もう一回行きたい場所はどこ？",
          "子どものころのあだ名は？",
          "いちばん苦手な動物は？",
          "今日出かける前、最後にやったことは？",
          "最近リピートしてる曲は？",
          "今すぐ一つスキルを覚えられるなら、何を覚える？",
          "コンビニでいちばんよく買うものは？",
          "最近ちょっと嬉しかったことは？",
          "早寝派？それとも夜更かし派？",
          "この場の誰かと一日入れ替わるなら誰？理由は？",
          "口ぐせは？",
          "初めてのバイトは何だった？",
          "いちばん苦手な映画のジャンルは？",
          "急にちょっとしたボーナスが入ったら、まず何を買う？",
          "直したい小さなクセは？",
          "好きな季節は？理由も。",
          "最近の徹夜、何してた？",
          "自分を飲み物にたとえるなら何？",
          "無人島に三つだけ持っていけるなら何？",
          "友達によくいじられることは？",
          "理想の週末の過ごし方は？",
          "いちばん得意な料理は？",
          "自分によくつく嘘は？たとえば「あと一回スクロールしたら寝る」。",
          "生で観たい公演や試合は？",
          "この場でいちばん場を盛り上げるのは誰？",
          "よく頼むタピオカやドリンクは？甘さと氷は？",
          "明日いきなり休みになったら、まず何する？"
        ],
        "dare": [
          {
            "kind": "drink",
            "text": "自分で{n}杯飲んで、みんなに乾杯と言おう。"
          },
          {
            "kind": "drink",
            "text": "反対の手でグラスを持って、{n}杯飲もう。"
          },
          {
            "kind": "drink",
            "text": "まず全員で乾杯してから、{n}杯飲もう。"
          },
          {
            "kind": "drink",
            "text": "{n}杯飲もう。一口ごとに「今夜楽しい」と言って。"
          },
          {
            "kind": "drink",
            "text": "左の人と一緒に乾杯して、自分は{n}杯飲もう。"
          },
          {
            "kind": "drink",
            "text": "右の人と一緒に乾杯して、自分は{n}杯飲もう。"
          },
          {
            "kind": "drink",
            "text": "目を閉じて{n}杯飲もう。グラスは自分で持って。"
          },
          {
            "kind": "drink",
            "text": "{n}杯をゆっくり飲み切ろう。途中でスマホは触らない。"
          },
          {
            "kind": "drink",
            "text": "{n}杯飲んで、アナウンサー口調で「任務完了」と言おう。"
          },
          {
            "kind": "drink",
            "text": "寒いダジャレを一つ言ってから、{n}杯飲もう。"
          },
          {
            "kind": "side",
            "text": "{side}の人の、今日のいいところを一つ言おう。"
          },
          {
            "kind": "side",
            "text": "{side}の人とハイタッチを三回して、「今夜おつかれ」と言おう。"
          },
          {
            "kind": "side",
            "text": "{side}の人の話し方を十秒まねして、誰のまねか当ててもらおう。"
          },
          {
            "kind": "side",
            "text": "{side}の人に表情を出してもらい、それを五秒キープしよう。"
          },
          {
            "kind": "side",
            "text": "アナウンサー口調で{side}の人を紹介しよう。二文以上。"
          },
          {
            "kind": "side",
            "text": "{side}の人とじゃんけん一回。負けた人が一杯。"
          },
          {
            "kind": "side",
            "text": "{side}の人に「来てくれてありがとう」と言って、一緒に乾杯しよう。"
          },
          {
            "kind": "side",
            "text": "動物のまねをして、{side}の人に当ててもらおう。"
          },
          {
            "kind": "side",
            "text": "{side}の人に言葉を一つ指定してもらい、その言葉で褒め言葉を作ろう。"
          },
          {
            "kind": "side",
            "text": "{side}の人と、このラウンドだけの合図のポーズを決めよう。"
          },
          {
            "kind": "side",
            "text": "{side}の人に今夜の称号をつけて、大声で発表しよう。"
          },
          {
            "kind": "side",
            "text": "{side}の人にピースして、「今夜いちばん頼れる」と言おう。"
          },
          {
            "kind": "side",
            "text": "{side}の人に軽い質問をしてもらい、すぐ答えよう。"
          },
          {
            "kind": "side",
            "text": "{side}の人と同時に同じポーズ。三回以内に成功させよう。"
          },
          {
            "kind": "side",
            "text": "{side}の人に、今夜のオープニング一言を言おう。"
          },
          {
            "kind": "side",
            "text": "{side}の人と五から一まで数えて、一緒に乾杯と叫ぼう。"
          },
          {
            "kind": "side",
            "text": "{side}の人に曲を出してもらい、サビを二行アカペラで歌おう。"
          },
          {
            "kind": "side",
            "text": "{side}の人に、今の気分の顔をしてみせよう。"
          },
          {
            "kind": "side",
            "text": "{side}の人の今夜の服装か雰囲気を、一言で表そう。"
          },
          {
            "kind": "side",
            "text": "{side}の人に動物を指定してもらい、三秒まねしよう。"
          }
        ]
      },
      "spicy": {
        "truth": [
          "この場で、もう少し話していたい人は誰？",
          "ときめきの最初のサインって、だいたい何？",
          "誘われるのと、自分から誘うの、どっちが好き？",
          "近づきたくなる笑顔って、どんな笑顔？",
          "この場の誰かを、こっそり余計に見たことある？",
          "理想のデートはどんな感じ？",
          "どんな話し方にいちばん弱い？",
          "この場の一人に本音を一言言えるなら、何て言う？",
          "仲良くなったあと、自分はどんな付き合い方をするタイプ？",
          "どんな褒められ方がいちばん嬉しい？",
          "聞くと特定の誰かを思い出す曲はある？",
          "にぎやかなデートと、静かな散歩、どっちが好き？",
          "手をつなぐタイミング、いつがいちばんちょうどいい？",
          "誰かに会うために、いつもより身だしなみを整えたことある？",
          "この場の誰からの励ましを、いちばん聞きたい？",
          "「好き」と「惹かれる」の違い、自分の中では何？",
          "好意を言いかけて、結局言えなかったことある？",
          "いちばん安心するハグってどんなの？",
          "小さなことを覚えていてくれるのと、小さなサプライズ、どっちが大事？",
          "今夜、一人とだけ十秒見つめ合えるなら誰を選ぶ？",
          "どんな甘い言葉をもらいたい？",
          "自分がいちばん魅力的だと思うのはどんなとき？",
          "一言で、誰かの印象が変わったことある？",
          "気持ちをはっきり伝えるなら、どんな場面が理想？",
          "相手から寄ってくるのと、ゆっくり仲良くなるの、どっちが好き？",
          "この場の誰と夜景を見に行きたい？",
          "誰かのメッセージを、特別に気にしたことある？",
          "曖昧な関係で、いちばんときめく瞬間は？",
          "この場の一人に一つ質問できるなら、何を聞く？",
          "誰かに隣に座ってほしいと、こっそり思ったことある？"
        ],
        "dare": [
          {
            "kind": "drink",
            "text": "自分で{n}杯飲んで、この場の一人に「今夜あなたがいてよかった」と言おう。"
          },
          {
            "kind": "drink",
            "text": "{side}の人と乾杯して、自分は{n}杯。相手を見て乾杯と言おう。"
          },
          {
            "kind": "drink",
            "text": "{n}杯飲んで、{side}の人に三秒微笑もう。"
          },
          {
            "kind": "drink",
            "text": "今夜の気分を一言言ってから、{n}杯飲もう。"
          },
          {
            "kind": "drink",
            "text": "{n}杯飲むあいだ、{side}の人と見つめ合おう。"
          },
          {
            "kind": "drink",
            "text": "両手でグラスを持って{n}杯飲み、{side}の人にうなずこう。"
          },
          {
            "kind": "side",
            "text": "{side}の人と五秒見つめ合おう。先に笑った人がもう一口。"
          },
          {
            "kind": "side",
            "text": "{side}の人に、くどくない甘い一言を言おう。"
          },
          {
            "kind": "side",
            "text": "相手がよければ、{side}の人の手を三秒そっと握ろう。断って飲んでもいい。"
          },
          {
            "kind": "side",
            "text": "相手がよければ、{side}の人を短くハグしよう。断って飲んでもいい。"
          },
          {
            "kind": "side",
            "text": "{side}の人の、いちばん惹かれるところを一つ言おう。"
          },
          {
            "kind": "side",
            "text": "相手がよければ、{side}の人の近くに座って一緒に乾杯しよう。断って飲んでもいい。"
          },
          {
            "kind": "side",
            "text": "{side}の人の名前を、やさしい声で一度呼ぼう。"
          },
          {
            "kind": "side",
            "text": "{side}の人に「今夜あなたがいてよかった」と言おう。"
          },
          {
            "kind": "side",
            "text": "相手がよければ、{side}の人に近づいて褒め言葉をささやこう。断って飲んでもいい。"
          },
          {
            "kind": "side",
            "text": "{side}の人と一緒にハートを作って、相手を見よう。"
          },
          {
            "kind": "side",
            "text": "{side}の人にウインクして、本気の笑顔を見せよう。"
          },
          {
            "kind": "side",
            "text": "相手がよければ、{side}の人の襟か髪をそっと整えよう。断って飲んでもいい。"
          },
          {
            "kind": "side",
            "text": "相手がよければ、{side}の人と三秒指を絡めよう。断って飲んでもいい。"
          },
          {
            "kind": "side",
            "text": "{side}の人に、また誘って話したい理由を一つ言おう。"
          },
          {
            "kind": "side",
            "text": "{side}の人と見つめ合って、今日のいいところを一つ言おう。"
          },
          {
            "kind": "side",
            "text": "{side}の人に本気の褒め言葉を一つ。言い終わったら二人で乾杯。"
          },
          {
            "kind": "side",
            "text": "相手がよければ、{side}の人と手をつないで五まで数えよう。断って飲んでもいい。"
          },
          {
            "kind": "side",
            "text": "{side}の人に、普段は恥ずかしくて言えないいい言葉を一言。"
          },
          {
            "kind": "side",
            "text": "相手がよければ、{side}の人と肩を並べて十秒寄ろう。断って飲んでもいい。"
          },
          {
            "kind": "side",
            "text": "{side}の人に、今夜いちばん残したい気持ちを一言。"
          },
          {
            "kind": "side",
            "text": "みんなの前で、{side}の人の好きなところを言おう。"
          },
          {
            "kind": "side",
            "text": "{side}の人の今夜の笑顔を、甘い一言で表そう。"
          },
          {
            "kind": "side",
            "text": "相手がよければ、{side}の人と軽くグラスを合わせて見つめ合おう。断って飲んでもいい。"
          },
          {
            "kind": "side",
            "text": "{side}の人に今夜いちばん嬉しかった瞬間を聞いて、最後まで聞こう。"
          }
        ]
      },
      "bold": {
        "truth": [
          "人前で、気になる人や恋人といちゃついたことある？どういちゃついた？ある／ないだけでもいい。答えないなら{n}杯。",
          "ファーストキスはどんな場面だった？相手は言わなくていい。答えないなら{n}杯。",
          "いちばん忘れられないキスはどこだった？場所と雰囲気だけでいい。答えないなら{n}杯。",
          "いちばん大胆だったデート場所はどこ？答えないなら{n}杯。",
          "服装やスタイルを見るとき、最初に目が行くのはどこ？答えないなら{n}杯。",
          "曖昧な時期に、相手に言ってない小さな秘密を一つ。ある／ないだけでもいい。答えないなら{n}杯。",
          "同時に二人と曖昧だったことある？どう終わらせた？ある／ないだけでもいい。答えないなら{n}杯。",
          "元恋人とずるずる続いてたことある？今も連絡してる？ある／ないだけでもいい。答えないなら{n}杯。",
          "この場でいちばんセクシーなのは誰？理由を一つ。目、笑顔、服装でもいい。答えないなら{n}杯。",
          "初デートでキスしたくなったことある？ある／ないだけでもいい。答えないなら{n}杯。",
          "嫉妬してやった、いちばん大げさなことは？答えないなら{n}杯。",
          "友達の恋人に、こっそりときめいたことある？ある／ないだけでもいい。答えないなら{n}杯。",
          "元恋人にいちばん知られたくない秘密は？種類だけでもいい。答えないなら{n}杯。",
          "車や映画館でやった、いちばん大胆な親密な行動は？キスかハグまででいい。ある／ないだけでもいい。答えないなら{n}杯。",
          "友達の前で、気になる人とわざと近づいて、周りにわからせたことある？ある／ないだけでもいい。答えないなら{n}杯。",
          "相手が自分を好きか確かめる、いちばんよく使う小さな仕草は？答えないなら{n}杯。",
          "あとで恥ずかしくなった曖昧なメッセージを送ったことある？ある／ないだけでもいい。答えないなら{n}杯。",
          "自分の服装やスタイルで、人が近づきたくなるポイントはどこ？答えないなら{n}杯。",
          "パーティーで出会ったばかりの人とハグやキスをして、翌日早すぎたと思ったことある？ある／ないだけでもいい。答えないなら{n}杯。",
          "今夜この場の一人の頬にキスできるなら、誰にしたい？答えないなら{n}杯。",
          "気になる人を嫉妬させるために、わざと別の人に近づいたことある？ある／ないだけでもいい。答えないなら{n}杯。",
          "いちばん隠したい曖昧な関係、今どんな状態？ある／ないだけでもいい。答えないなら{n}杯。",
          "ほろ酔いで「キスしたい」と言ったことある？ある／ないだけでもいい。答えないなら{n}杯。",
          "大胆だけど一線は越えない、理想のデートプランは？答えないなら{n}杯。",
          "この場で、近づきたくなる目をしているのは誰？答えないなら{n}杯。",
          "恋人と人前で、手つなぎよりはっきりした親密なことをしたことある？ハグかキスまで。ある／ないだけでもいい。答えないなら{n}杯。",
          "初めて誰かにハグしたくなるほどときめいたのは、どんなとき？答えないなら{n}杯。",
          "同時に二人からアプローチされて、すぐはっきりさせなかったことある？ある／ないだけでもいい。答えないなら{n}杯。",
          "元恋人とのあいだで、きっぱり切りたいのにまだできていないことは？ある／ないだけでもいい。答えないなら{n}杯。",
          "キスの記憶を一つだけ残せるなら、どれを残す？場面だけでいい。答えないなら{n}杯。"
        ],
        "dare": [
          {
            "kind": "drink",
            "text": "自分で{n}杯飲んで、いちばん色っぽい声で全員に「今夜いちばん大胆なのは私」と言おう。"
          },
          {
            "kind": "drink",
            "text": "{side}の人と一本のストローで一杯を分け合おう。自分は{n}杯。双方が同意したときだけ。断って飲んでもいい。"
          },
          {
            "kind": "drink",
            "text": "{n}杯飲むあいだ、{side}の人と鼻先を合わせよう。双方が同意したときだけ。断って飲んでもいい。"
          },
          {
            "kind": "drink",
            "text": "{side}の人と腕を組んで{n}杯飲もう。双方が同意したときだけ。断って飲んでもいい。"
          },
          {
            "kind": "drink",
            "text": "{n}杯飲んで、吐息まじりの声で{side}の人に一言言おう。"
          },
          {
            "kind": "drink",
            "text": "今夜いちばん一緒にしたいデートを{side}の人に言ってから、{n}杯飲もう。"
          },
          {
            "kind": "drink",
            "text": "{n}杯飲むあいだ、{side}の人の隣に座って相手を見よう。双方が同意したときだけ。断って飲んでもいい。"
          },
          {
            "kind": "drink",
            "text": "自分で{n}杯飲んで、{side}の人にウインクしよう。"
          },
          {
            "kind": "side",
            "text": "{side}の人の頬にキスしよう。双方が同意したときだけ。断って飲んでもいい。"
          },
          {
            "kind": "side",
            "text": "{side}の人の手の甲にキスしよう。双方が同意したときだけ。断って飲んでもいい。"
          },
          {
            "kind": "side",
            "text": "{side}の人の膝に一ラウンド座り、次のラウンド前に降りよう。双方が同意したときだけ。断って飲んでもいい。"
          },
          {
            "kind": "side",
            "text": "{side}の人を後ろから十秒ハグしよう。双方が同意したときだけ。断って飲んでもいい。"
          },
          {
            "kind": "side",
            "text": "いちばん色っぽい声で、今言いたいことを{side}の人に一言。断って飲んでもいい。"
          },
          {
            "kind": "side",
            "text": "{side}の人と鼻先を合わせて十秒。双方が同意したときだけ。断って飲んでもいい。"
          },
          {
            "kind": "side",
            "text": "{side}の人と口から口へトランプを一枚渡そう。落とさないこと。双方が同意したときだけ。断って飲んでもいい。"
          },
          {
            "kind": "side",
            "text": "{side}の人と口から口へクッキーか小さなお菓子を渡そう。双方が同意したときだけ。断って飲んでもいい。"
          },
          {
            "kind": "side",
            "text": "{side}の人の脚の横に片足をかけて、すぐ降りよう。双方が同意したときだけ。断って飲んでもいい。"
          },
          {
            "kind": "side",
            "text": "{side}の人の前で十秒ストリートダンス、または得意なダンスを踊ろう。"
          },
          {
            "kind": "side",
            "text": "{side}の人の耳元で、いちばん一緒にしたいデートを言おう。双方が同意したときだけ。断って飲んでもいい。"
          },
          {
            "kind": "side",
            "text": "{side}の人に手・肩・頬のどれかを選んでもらい、そこをそっと触ろう。双方が同意したときだけ。断って飲んでもいい。"
          },
          {
            "kind": "side",
            "text": "{side}の人と一本のストローで一口飲もう。双方が同意したときだけ。断って飲んでもいい。"
          },
          {
            "kind": "side",
            "text": "{side}の人の耳元に顔を寄せて、吐息まじりの声で名前を一度呼ぼう。双方が同意したときだけ。断って飲んでもいい。"
          },
          {
            "kind": "side",
            "text": "{side}の人に肩が触れるまで寄ってもらい、このラウンドが終わるまでキープ。双方が同意したときだけ。断って飲んでもいい。"
          },
          {
            "kind": "side",
            "text": "{side}の人のいちばんセクシーなところを言おう。服装、笑顔、目だけ。"
          },
          {
            "kind": "side",
            "text": "{side}の人の手を取って、手の甲にキスしよう。双方が同意したときだけ。断って飲んでもいい。"
          },
          {
            "kind": "side",
            "text": "{side}の人の肩を横から十秒抱こう。双方が同意したときだけ。断って飲んでもいい。"
          },
          {
            "kind": "side",
            "text": "いちばん誘うような声で、{side}の人に「もう少し近づいて」と言おう。断って飲んでもいい。"
          },
          {
            "kind": "side",
            "text": "{side}の人と額を合わせて五秒。双方が同意したときだけ。断って飲んでもいい。"
          },
          {
            "kind": "side",
            "text": "{side}の人に頬か手の甲を指定してもらい、そこにキスしよう。双方が同意したときだけ。断って飲んでもいい。"
          },
          {
            "kind": "side",
            "text": "{side}の人の膝に座って一緒に乾杯し、すぐ降りよう。双方が同意したときだけ。断って飲んでもいい。"
          }
        ]
      }
    }
  },
  "ko": {
    "htmlLang": "ko",
    "sides": {
      "left": "왼쪽",
      "right": "오른쪽"
    },
    "text": {
      "pageTitle": "량위안 진실 혹은 도전",
      "description": "량위안 진실 혹은 도전. 2~8명이 손가락을 화면에 올리면, 한 명이 뽑혀 진실 혹은 도전을 합니다.",
      "title": "량위안 진실 혹은 도전",
      "rules": "규칙",
      "reset": "다시",
      "soundOn": "소리 켜짐",
      "soundOff": "소리 꺼짐",
      "soundLabel": "소리",
      "levelLabel": "수위",
      "levelEasy": "가볍게",
      "levelSpicy": "설렘",
      "levelBold": "대담",
      "simOn": "여러 명 시뮬: 켜짐",
      "simOff": "여러 명 시뮬: 꺼짐",
      "playersLabel": "인원",
      "playersSub": "PLAYERS",
      "play": "PLAY",
      "back": "표지",
      "countdownLabel": "카운트",
      "emptySim": "{n}명이 각자 손가락 하나씩 올려 주세요. 빈 곳을 누르면 가상 손가락이 생기고, 고리를 누르면 빠집니다.",
      "emptyTouch": "{n}명이 각자 손가락 하나씩 올려 주세요.",
      "needMore": "{n}명 더 필요해요",
      "count": "지금 손가락 {n}개",
      "settling": " · 인원이 안정되길 기다리는 중",
      "counting": " · 카운트 중. 손가락이 늘거나 빠지면 다시 셉니다",
      "scanning": " · 한 명을 고르는 중",
      "full": "이번 판은 {n}명으로 찼어요. 남는 손가락은 들어가지 않습니다.",
      "winner": "{n}번 당첨! 진실 혹은 도전을 골라 주세요",
      "truth": "진실",
      "dare": "도전",
      "cardTruth": "진실",
      "cardDare": "도전",
      "penalty": "거절하거나 안 하면: {n}잔",
      "refuseNote": "거절하고 마셔도 됩니다",
      "again": "다음 라운드",
      "drinkNote": "술은 즐겁게, 적당히. 만 19세 미만 음주 금지.",
      "rulesTitle": "게임 방법",
      "rulesSub": "HOW TO PLAY",
      "rulesSteps": [
        { "title": "인원 고르기", "body": "표지에서 2~8명을 고른 뒤 PLAY를 누르세요." },
        { "title": "손가락 올리기", "body": "한 사람당 하나씩 올리면 색깔, 고리, 번호가 생깁니다." },
        { "title": "카운트", "body": "인원이 안정되면 3초를 세고 한 명을 뽑습니다." },
        { "title": "진실 혹은 도전", "body": "뽑힌 사람이 하나를 고릅니다. 거절하면 카드대로 마십니다." },
        { "title": "세 가지 단계", "body": "가볍게, 설렘, 대담. 몸에 닿는 건 둘 다 동의해야 합니다.", "emphasis": true },
        { "title": "거절해도 됨", "body": "어떤 카드든 거절하고 대신 마실 수 있어요.", "emphasis": true }
      ],
      "rulesNote": "컴퓨터에서는 시뮬을 켜고 빈 곳을 누르세요",
      "resetTitle": "다시 시작할까요?",
      "resetBody": "이번 판의 문제 기록을 지우고 다시 섞습니다",
      "resetConfirm": "다시 시작",
      "cancel": "취소",
      "resetDone": "다시 섞었습니다",
      "close": "알겠어요",
      "langLabel": "언어",
      "playersPrev": "인원 줄이기",
      "playersNext": "인원 늘리기"
    },
    "banks": {
      "easy": {
        "truth": [
          "최근에 제일 크게 웃었던 이유가 뭐야?",
          "야식으로 제일 자주 시키는 게 뭐야?",
          "폰 앨범에 제일 많은 사진은 어떤 거야?",
          "다시 가고 싶은 곳은 어디야?",
          "어릴 때 별명이 뭐였어?",
          "제일 무서운 동물은 뭐야?",
          "오늘 나가기 전에 마지막으로 한 일이 뭐야?",
          "요즘 반복해서 듣는 노래는 뭐야?",
          "지금 당장 기술 하나를 배울 수 있다면 뭘 배울래?",
          "편의점에서 제일 자주 사는 음식은 뭐야?",
          "최근에 기분 좋았던 작은 일은 뭐야?",
          "일찍 자는 편이야, 늦게 자는 편이야?",
          "여기 있는 누구랑 하루만 인생을 바꾸고 싶어? 이유는?",
          "입버릇이 뭐야?",
          "첫 알바가 뭐였어?",
          "제일 무서운 영화 장르는 뭐야?",
          "갑자기 작은 보너스가 생기면 제일 먼저 뭘 살래?",
          "고치고 싶은 작은 습관이 뭐야?",
          "제일 좋아하는 계절은? 이유는?",
          "최근에 밤샌 날, 뭐 하고 있었어?",
          "나를 음료에 비유하면 뭐가 될까?",
          "무인도에 세 가지만 가져갈 수 있다면 뭘 가져갈래?",
          "친구들이 제일 자주 놀리는 게 뭐야?",
          "이상적인 주말은 어떻게 보내?",
          "제일 자신 있는 요리는 뭐야?",
          "나한테 제일 자주 하는 거짓말은 뭐야? 예를 들면 「한 번만 더 보고 잘게」.",
          "직접 보고 싶은 공연이나 경기는 뭐야?",
          "여기 있는 사람 중에 분위기 메이커는 누구야?",
          "제일 자주 시키는 버블티는 뭐야? 당도랑 얼음은?",
          "내일 갑자기 쉬게 되면 제일 먼저 뭐 할래?"
        ],
        "dare": [
          {
            "kind": "drink",
            "text": "혼자 {n}잔 마시고, 다 마시면 다 같이 건배라고 말해."
          },
          {
            "kind": "drink",
            "text": "반대 손으로 잔을 들고 {n}잔 마셔."
          },
          {
            "kind": "drink",
            "text": "먼저 테이블 전원과 잔을 들고, 그다음 {n}잔 마셔."
          },
          {
            "kind": "drink",
            "text": "{n}잔 마셔. 한 모금마다 「오늘 밤 재밌다」라고 말해."
          },
          {
            "kind": "drink",
            "text": "왼쪽 사람과 같이 잔을 들고, 너는 {n}잔 마셔."
          },
          {
            "kind": "drink",
            "text": "오른쪽 사람과 같이 잔을 들고, 너는 {n}잔 마셔."
          },
          {
            "kind": "drink",
            "text": "눈 감고 {n}잔 마셔. 잔은 네가 직접 잡아."
          },
          {
            "kind": "drink",
            "text": "{n}잔을 천천히 다 마셔. 중간에 폰은 보지 마."
          },
          {
            "kind": "drink",
            "text": "{n}잔 마시고, 아나운서 톤으로 「미션 완료」라고 말해."
          },
          {
            "kind": "drink",
            "text": "썰렁한 농담 하나 하고 {n}잔 마셔."
          },
          {
            "kind": "side",
            "text": "{side} 사람의 오늘 장점 하나를 말해."
          },
          {
            "kind": "side",
            "text": "{side} 사람과 하이파이브 세 번 하고 「오늘 수고했어」라고 말해."
          },
          {
            "kind": "side",
            "text": "{side} 사람 말투를 십 초 따라 하고, 누구인지 맞히게 해."
          },
          {
            "kind": "side",
            "text": "{side} 사람에게 표정을 하나 받아서 오 초 유지해."
          },
          {
            "kind": "side",
            "text": "아나운서 톤으로 {side} 사람을 소개해. 최소 두 문장."
          },
          {
            "kind": "side",
            "text": "{side} 사람과 가위바위보 한 판. 진 사람이 한 잔."
          },
          {
            "kind": "side",
            "text": "{side} 사람에게 「와 줘서 고마워」라고 하고 같이 잔을 들어."
          },
          {
            "kind": "side",
            "text": "동물 흉내를 내고 {side} 사람이 맞히게 해."
          },
          {
            "kind": "side",
            "text": "{side} 사람에게 단어 하나를 받아서, 그 단어로 칭찬 한 문장을 만들어."
          },
          {
            "kind": "side",
            "text": "{side} 사람과 이번 라운드에만 쓰는 비밀 손동작을 정해."
          },
          {
            "kind": "side",
            "text": "{side} 사람에게 오늘 밤 칭호를 붙여 주고 크게 발표해."
          },
          {
            "kind": "side",
            "text": "{side} 사람에게 브이를 하고 「오늘 네가 제일 든든해」라고 말해."
          },
          {
            "kind": "side",
            "text": "{side} 사람이 가벼운 질문을 하면 바로 대답해."
          },
          {
            "kind": "side",
            "text": "{side} 사람과 동시에 같은 손동작을 해. 세 번 안에 성공해야 해."
          },
          {
            "kind": "side",
            "text": "{side} 사람에게 오늘 밤 오프닝 한마디를 해."
          },
          {
            "kind": "side",
            "text": "{side} 사람과 오부터 일까지 세고, 같이 건배라고 외쳐."
          },
          {
            "kind": "side",
            "text": "{side} 사람에게 노래를 받아서 후렴 두 줄을 불러."
          },
          {
            "kind": "side",
            "text": "{side} 사람에게 지금 기분의 표정을 지어 보여."
          },
          {
            "kind": "side",
            "text": "{side} 사람의 오늘 옷차림이나 분위기를 한 문장으로 말해."
          },
          {
            "kind": "side",
            "text": "{side} 사람이 동물을 하나 고르면 삼 초 흉내 내."
          }
        ]
      },
      "spicy": {
        "truth": [
          "여기 있는 사람 중에 좀 더 이야기하고 싶은 사람은 누구야?",
          "설레기 시작할 때 보통 첫 신호가 뭐야?",
          "먼저 데이트 신청 받는 쪽이 좋아, 내가 먼저 하는 쪽이 좋아?",
          "다가가고 싶어지는 미소는 어떤 미소야?",
          "여기 있는 누구를 몰래 한 번 더 본 적 있어?",
          "이상적인 데이트는 어떤 모습이야?",
          "어떤 말투에 제일 약해?",
          "여기 한 사람에게 진심 한마디를 할 수 있다면 뭐라고 할래?",
          "친해진 다음에 너는 어떤 스타일로 지내?",
          "어떤 칭찬을 제일 듣고 싶어?",
          "들으면 특정한 사람이 떠오르는 노래가 있어?",
          "시끌벅적한 데이트가 좋아, 조용한 산책이 좋아?",
          "손잡는 타이밍, 언제가 제일 딱이야?",
          "누구를 만나려고 평소보다 신경 써서 꾸민 적 있어?",
          "여기 있는 누구의 응원 한마디를 제일 듣고 싶어?",
          "네 마음에서 「좋아함」이랑 「멋있다고 느낌」은 뭐가 달라?",
          "호감을 말할 뻔했다가 결국 못 한 적 있어?",
          "어떤 포옹이 제일 안심돼?",
          "작은 걸 기억해 주는 거랑, 작은 서프라이즈 중에 뭐가 더 중요해?",
          "오늘 밤 한 사람이랑만 십 초 눈을 맞출 수 있다면 누구를 고를래?",
          "어떤 달콤한 말을 제일 듣고 싶어?",
          "네가 제일 매력 있다고 느끼는 때는 언제야?",
          "한마디 때문에 누군가에 대한 생각이 바뀐 적 있어?",
          "마음을 분명히 말하기 좋은 자리는 어떤 모습이야?",
          "상대가 먼저 다가오는 게 좋아, 천천히 친해지는 게 좋아?",
          "여기 있는 누구랑 야경을 보고 싶어?",
          "누군가의 메시지를 유난히 신경 쓴 적 있어?",
          "썸에서 제일 설레는 순간은 뭐야?",
          "여기 한 사람에게 질문 하나를 할 수 있다면 뭘 물을래?",
          "누가 네 옆에 앉았으면 하고 몰래 바란 적 있어?"
        ],
        "dare": [
          {
            "kind": "drink",
            "text": "혼자 {n}잔 마시고, 여기 한 사람에게 「오늘 네가 있어서 좋다」라고 말해."
          },
          {
            "kind": "drink",
            "text": "{side} 사람과 같이 잔을 들고 너는 {n}잔 마셔. 상대를 보면서 건배라고 해."
          },
          {
            "kind": "drink",
            "text": "{n}잔 마시고 {side} 사람에게 삼 초 미소 지어."
          },
          {
            "kind": "drink",
            "text": "오늘 밤 기분을 한마디 하고 {n}잔 마셔."
          },
          {
            "kind": "drink",
            "text": "{n}잔 마시는 동안 {side} 사람과 눈을 맞춰."
          },
          {
            "kind": "drink",
            "text": "두 손으로 잔을 들고 {n}잔 마신 뒤 {side} 사람에게 고개 숙여."
          },
          {
            "kind": "side",
            "text": "{side} 사람과 오 초 눈을 맞춰. 먼저 웃는 사람이 한 모금 더."
          },
          {
            "kind": "side",
            "text": "{side} 사람에게 느끼하지 않은 달콤한 한마디를 해."
          },
          {
            "kind": "side",
            "text": "상대가 괜찮다면 {side} 사람의 손을 삼 초 살짝 잡아. 거절하고 마셔도 돼."
          },
          {
            "kind": "side",
            "text": "상대가 괜찮다면 {side} 사람을 짧게 안아. 거절하고 마셔도 돼."
          },
          {
            "kind": "side",
            "text": "{side} 사람의 제일 끌리는 점 하나를 말해."
          },
          {
            "kind": "side",
            "text": "상대가 괜찮다면 {side} 사람 쪽으로 조금 가까이 앉아 같이 잔을 들어. 거절하고 마셔도 돼."
          },
          {
            "kind": "side",
            "text": "{side} 사람의 이름을 부드러운 목소리로 한 번 불러."
          },
          {
            "kind": "side",
            "text": "{side} 사람에게 「오늘 네가 있어서 좋다」라고 말해."
          },
          {
            "kind": "side",
            "text": "상대가 괜찮다면 {side} 사람에게 다가가 칭찬을 속삭여. 거절하고 마셔도 돼."
          },
          {
            "kind": "side",
            "text": "{side} 사람과 같이 하트를 만들고 상대를 봐."
          },
          {
            "kind": "side",
            "text": "{side} 사람에게 윙크하고, 진심으로 한번 웃어."
          },
          {
            "kind": "side",
            "text": "상대가 괜찮다면 {side} 사람의 옷깃이나 머리를 살짝 정리해. 거절하고 마셔도 돼."
          },
          {
            "kind": "side",
            "text": "상대가 괜찮다면 {side} 사람과 삼 초 깍지 껴. 거절하고 마셔도 돼."
          },
          {
            "kind": "side",
            "text": "{side} 사람에게 다시 만나서 이야기하고 싶은 이유를 하나 말해."
          },
          {
            "kind": "side",
            "text": "{side} 사람과 눈을 맞추고 오늘 장점 하나를 말해."
          },
          {
            "kind": "side",
            "text": "{side} 사람에게 진심 칭찬 한마디를 해. 끝나면 둘 다 잔을 들어."
          },
          {
            "kind": "side",
            "text": "상대가 괜찮다면 {side} 사람과 손을 잡고 다섯까지 세. 거절하고 마셔도 돼."
          },
          {
            "kind": "side",
            "text": "{side} 사람에게 평소엔 쑥스러워서 못 하는 좋은 말을 한마디 해."
          },
          {
            "kind": "side",
            "text": "상대가 괜찮다면 {side} 사람과 어깨를 나란히 하고 십 초 가까이 있어. 거절하고 마셔도 돼."
          },
          {
            "kind": "side",
            "text": "{side} 사람에게 오늘 밤 제일 남기고 싶은 기분을 한마디 해."
          },
          {
            "kind": "side",
            "text": "사람들 앞에서 {side} 사람의 좋은 점을 말해."
          },
          {
            "kind": "side",
            "text": "{side} 사람의 오늘 미소를 달콤한 한마디로 표현해."
          },
          {
            "kind": "side",
            "text": "상대가 괜찮다면 {side} 사람과 잔을 살짝 부딪치고 눈을 맞춰. 거절하고 마셔도 돼."
          },
          {
            "kind": "side",
            "text": "{side} 사람에게 오늘 밤 제일 기뻤던 순간을 묻고, 끝까지 들어."
          }
        ]
      },
      "bold": {
        "truth": [
          "공공장소에서 썸이나 연인이랑 대놓고 장난친 적 있어? 어떻게 했어? 있다/없다만 해도 돼. 거절하면 {n}잔.",
          "첫키스는 어떤 상황이었어? 상대가 누군지는 안 말해도 돼. 거절하면 {n}잔.",
          "제일 기억에 남는 키스는 어디서였어? 장소랑 분위기만. 거절하면 {n}잔.",
          "가 본 데이트 장소 중에 제일 대담했던 곳은 어디야? 거절하면 {n}잔.",
          "옷차림이나 몸매를 볼 때 제일 먼저 눈이 가는 곳은 어디야? 거절하면 {n}잔.",
          "썸 탈 때 상대에게 말 안 한 작은 비밀 하나. 있다/없다만 해도 돼. 거절하면 {n}잔.",
          "동시에 두 사람이랑 썸 탄 적 있어? 어떻게 정리했어? 있다/없다만 해도 돼. 거절하면 {n}잔.",
          "전 애인이랑 질질 끈 적 있어? 지금도 연락해? 있다/없다만 해도 돼. 거절하면 {n}잔.",
          "여기 있는 사람 중에 제일 섹시한 사람은 누구야? 이유 하나. 눈빛, 미소, 옷차림도 돼. 거절하면 {n}잔.",
          "첫 데이트에 상대에게 키스하고 싶었던 적 있어? 있다/없다만 해도 돼. 거절하면 {n}잔.",
          "질투해서 한 일 중에 제일 오버했던 건 뭐야? 거절하면 {n}잔.",
          "친구의 연인에게 몰래 설렜던 적 있어? 있다/없다만 해도 돼. 거절하면 {n}잔.",
          "전 애인에게 제일 들키기 싫은 비밀은 뭐야? 종류만 말해도 돼. 거절하면 {n}잔.",
          "차 안이나 영화관에서 한 제일 대담한 친밀한 행동은 뭐야? 키스나 포옹까지만. 있다/없다만 해도 돼. 거절하면 {n}잔.",
          "친구들 앞에서 썸 상대에게 일부러 가까이 붙어서 다들 알게 한 적 있어? 있다/없다만 해도 돼. 거절하면 {n}잔.",
          "상대가 나를 좋아하는지 떠보는 작은 행동은 보통 뭐야? 거절하면 {n}잔.",
          "나중에 민망해진 썸 메시지를 보낸 적 있어? 있다/없다만 해도 돼. 거절하면 {n}잔.",
          "네 옷차림이나 몸매에서 사람이 다가오고 싶어지는 포인트는 어디야? 거절하면 {n}잔.",
          "파티에서 막 알게 된 사람이랑 포옹이나 키스를 하고, 다음 날 너무 빨랐다고 느낀 적 있어? 있다/없다만 해도 돼. 거절하면 {n}잔.",
          "오늘 밤 여기 한 사람의 볼에 키스할 수 있다면 누구한테 하고 싶어? 거절하면 {n}잔.",
          "썸 상대를 질투하게 만들려고 일부러 다른 사람에게 가까이 간 적 있어? 있다/없다만 해도 돼. 거절하면 {n}잔.",
          "제일 숨기고 싶은 썸, 지금은 어떤 상태야? 있다/없다만 해도 돼. 거절하면 {n}잔.",
          "살짝 취한 상태에서 「키스하고 싶어」라고 말한 적 있어? 있다/없다만 해도 돼. 거절하면 {n}잔.",
          "대담하지만 선은 넘지 않는 이상적인 데이트 코스는 뭐야? 거절하면 {n}잔.",
          "여기 있는 사람 중에 다가가고 싶어지는 눈빛을 가진 사람은 누구야? 거절하면 {n}잔.",
          "연인이랑 공공장소에서 손잡기보다 더 티 나는 친밀한 행동을 한 적 있어? 포옹이나 키스까지만. 있다/없다만 해도 돼. 거절하면 {n}잔.",
          "처음으로 누군가에게 안고 싶을 만큼 설렜던 건 어떤 상황이었어? 거절하면 {n}잔.",
          "동시에 두 사람에게 대시를 받고도 바로 정리하지 않은 적 있어? 있다/없다만 해도 돼. 거절하면 {n}잔.",
          "전 애인이랑 깨끗이 끊고 싶었는데 아직 못 한 일이 뭐야? 있다/없다만 해도 돼. 거절하면 {n}잔.",
          "키스 기억을 하나만 남길 수 있다면 어떤 걸 남길래? 상황만. 거절하면 {n}잔."
        ],
        "dare": [
          {
            "kind": "drink",
            "text": "혼자 {n}잔 마시고, 제일 섹시한 목소리로 테이블 전체에 「오늘 내가 제일 대담해」라고 말해."
          },
          {
            "kind": "drink",
            "text": "{side} 사람과 빨대 하나로 한 잔을 나눠 마셔. 너는 {n}잔. 둘 다 동의할 때만. 거절하고 마셔도 돼."
          },
          {
            "kind": "drink",
            "text": "{n}잔 마시는 동안 {side} 사람과 코끝을 맞춰. 둘 다 동의할 때만. 거절하고 마셔도 돼."
          },
          {
            "kind": "drink",
            "text": "{side} 사람과 팔짱 끼고 {n}잔 마셔. 둘 다 동의할 때만. 거절하고 마셔도 돼."
          },
          {
            "kind": "drink",
            "text": "{n}잔 마시고, 숨소리 섞인 목소리로 {side} 사람에게 한마디 해."
          },
          {
            "kind": "drink",
            "text": "오늘 밤 제일 같이 하고 싶은 데이트를 {side} 사람에게 말한 뒤 {n}잔 마셔."
          },
          {
            "kind": "drink",
            "text": "{n}잔 마시는 동안 {side} 사람 옆에 앉아 상대를 봐. 둘 다 동의할 때만. 거절하고 마셔도 돼."
          },
          {
            "kind": "drink",
            "text": "혼자 {n}잔 마시고 {side} 사람에게 윙크해."
          },
          {
            "kind": "side",
            "text": "{side} 사람의 볼에 키스해. 둘 다 동의할 때만. 거절하고 마셔도 돼."
          },
          {
            "kind": "side",
            "text": "{side} 사람의 손등에 키스해. 둘 다 동의할 때만. 거절하고 마셔도 돼."
          },
          {
            "kind": "side",
            "text": "{side} 사람 무릎에 한 라운드 앉아 있다가, 다음 라운드 전에 내려와. 둘 다 동의할 때만. 거절하고 마셔도 돼."
          },
          {
            "kind": "side",
            "text": "{side} 사람을 뒤에서 십 초 안아. 둘 다 동의할 때만. 거절하고 마셔도 돼."
          },
          {
            "kind": "side",
            "text": "제일 섹시한 목소리로, 지금 하고 싶은 말을 {side} 사람에게 한마디 해. 거절하고 마셔도 돼."
          },
          {
            "kind": "side",
            "text": "{side} 사람과 코끝을 맞대고 십 초. 둘 다 동의할 때만. 거절하고 마셔도 돼."
          },
          {
            "kind": "side",
            "text": "{side} 사람과 입으로 카드 한 장을 넘겨. 떨어뜨리면 안 돼. 둘 다 동의할 때만. 거절하고 마셔도 돼."
          },
          {
            "kind": "side",
            "text": "{side} 사람과 입으로 과자나 작은 간식을 넘겨. 둘 다 동의할 때만. 거절하고 마셔도 돼."
          },
          {
            "kind": "side",
            "text": "{side} 사람 다리 옆에 한쪽 다리를 걸쳤다가 바로 일어나. 둘 다 동의할 때만. 거절하고 마셔도 돼."
          },
          {
            "kind": "side",
            "text": "{side} 사람 앞에서 십 초 스트리트 댄스, 아니면 제일 자신 있는 춤을 춰."
          },
          {
            "kind": "side",
            "text": "{side} 사람 귀에 대고 제일 같이 하고 싶은 데이트를 말해. 둘 다 동의할 때만. 거절하고 마셔도 돼."
          },
          {
            "kind": "side",
            "text": "{side} 사람이 손, 어깨, 볼 중에 하나를 고르면 거기를 살짝 건드려. 둘 다 동의할 때만. 거절하고 마셔도 돼."
          },
          {
            "kind": "side",
            "text": "{side} 사람과 빨대 하나로 한 모금 마셔. 둘 다 동의할 때만. 거절하고 마셔도 돼."
          },
          {
            "kind": "side",
            "text": "{side} 사람 귀에 얼굴을 가까이 대고, 숨소리 섞인 목소리로 이름을 한 번 불러. 둘 다 동의할 때만. 거절하고 마셔도 돼."
          },
          {
            "kind": "side",
            "text": "{side} 사람이 어깨가 닿을 만큼 가까이 앉게 하고, 이번 라운드가 끝날 때까지 유지해. 둘 다 동의할 때만. 거절하고 마셔도 돼."
          },
          {
            "kind": "side",
            "text": "{side} 사람의 제일 섹시한 점 하나를 말해. 옷차림, 미소, 눈빛만."
          },
          {
            "kind": "side",
            "text": "{side} 사람의 손을 잡고 손등에 키스해. 둘 다 동의할 때만. 거절하고 마셔도 돼."
          },
          {
            "kind": "side",
            "text": "{side} 사람의 어깨를 옆에서 십 초 감싸. 둘 다 동의할 때만. 거절하고 마셔도 돼."
          },
          {
            "kind": "side",
            "text": "제일 유혹하는 말투로 {side} 사람에게 「조금만 더 가까이」라고 말해. 거절하고 마셔도 돼."
          },
          {
            "kind": "side",
            "text": "{side} 사람과 이마를 맞대고 오 초. 둘 다 동의할 때만. 거절하고 마셔도 돼."
          },
          {
            "kind": "side",
            "text": "{side} 사람이 볼이나 손등을 고르면 거기에 키스해. 둘 다 동의할 때만. 거절하고 마셔도 돼."
          },
          {
            "kind": "side",
            "text": "{side} 사람 무릎에 앉아 같이 잔을 들고 바로 내려와. 둘 다 동의할 때만. 거절하고 마셔도 돼."
          }
        ]
      }
    }
  }
};
