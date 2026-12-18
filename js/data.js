/* ==========================================================================
   Centralized Multi-Store Data — 通庵 × POWER BEEF × 伊禾白湯 × 竣師父牛肉麵
   ========================================================================== */

(function () {
  const STORES = {
    tongan: {
      id: "tongan",
      name: "通庵",
      fullName: "通庵熟成咖哩",
      enName: "TONG AN CURRY",
      ticketPrefix: "TA",
      tagline: "28 DAYS SPICE AGING · 台北熟成咖哩",
      logo: "PNG/202612032347.png",
      logoStyle: "transparent",
      accent: "#dc3f2f",
      branches: [
        {
          id: "tongan-zhongshan",
          name: "中山店",
          phone: "02 2536 8550",
          address: "臺北市中山區中山北路二段77巷3號",
          mapUrl: "https://www.google.com/maps/search/?api=1&query=%E9%80%9A%E5%BA%B5%E7%86%9F%E6%88%90%E5%92%96%E5%93%A9+%E8%87%BA%E5%8C%97%E5%B8%82%E4%B8%AD%E5%B1%B1%E5%8D%80%E4%B8%AD%E5%B1%B1%E5%8C%97%E8%B7%AF%E4%BA%8C%E6%AE%B577%E5%B7%B73%E8%99%9F",
          hours: ["11:30-14:30", "17:00-20:00"],
          mapImage: "PNG/store-map.png",
          storefrontImage: "PNG/storefront.jpg",
          calendar: {
            monthNumber: "12",
            monthEn: "DECEMBER",
            daysInMonth: 31,
            startWeekday: 2,
            closedDays: [7, 14, 21, 28],
            defaultDay: 13
          }
        },
        {
          id: "tongan-tongan",
          name: "信義安和創始店",
          phone: "02 2700 8550",
          address: "臺北市大安區通安街115號",
          mapUrl: "https://www.google.com/maps/search/?api=1&query=%E9%80%9A%E5%BA%B5%E7%86%9F%E6%88%90%E5%92%96%E5%93%A9+%E9%80%9A%E5%AE%89%E8%A1%97115%E8%99%9F",
          hours: ["12:00-14:30", "17:30-21:00"],
          mapImage: "PNG/store-map.png",
          storefrontImage: "PNG/storefront.jpg",
          calendar: {
            monthNumber: "12",
            monthEn: "DECEMBER",
            daysInMonth: 31,
            startWeekday: 2,
            closedDays: [7, 14, 21, 28],
            defaultDay: 13
          }
        }
      ],
      story: {
        heroTitle: "通庵",
        heroBg: "PNG/storefront.jpg",
        manifestoTitle: "通庵",
        manifestoSlogan: "熟成，才是美味的關鍵。十年，成就一碗咖哩飯",
        manifestoDesc:
          "在時間裡慢釀香料的深邃，於火候中凝縮蔬果的甘甜。通庵熟成咖哩揉合印度辛香與日式醇厚，以兩階段熟成工藝，重新定義你對日常咖哩的想像。",
        chapters: [
          {
            id: "chapter-shop",
            dotTitle: "店的故事",
            index: "CHAPTER 01 · THE ORIGIN",
            title: "店的故事",
            text:
              "誕生於台北信義安和通安街巷弄，通庵創始店以素雅的木質外觀與僅有八席的吧台空間，低調開啟了台北的熟成咖哩風潮。為了將每一碗咖哩做到極致，店內化繁為簡，只專注呈現牛肉、雞肉與綜合三款定食。從排隊名店一路走來，這座藏身街角的小庵，始終堅持現點現做，以最純粹的溫度款待每位專程而來的食客。",
            image: "PNG/storefront.jpg",
            alt: "通庵熟成咖哩創始店木質門面"
          },
          {
            id: "chapter-founder",
            dotTitle: "老闆的故事",
            index: "CHAPTER 02 · THE FOUNDER",
            title: "老闆的故事",
            text:
              "作為深耕台北餐飲界近十年的 VG 餐飲集團旗下品牌，共同創辦人陳柏翰與團隊始終秉持「不盲從主流、走出獨特市場定位」的創業初衷。面對餐飲環境變遷與疫情考驗，團隊跳脫傳統餐酒館框架，思考如何讓職人級美味更貼近日常生活，因而順勢催生出兼顧內用儀式感與外帶便利性的「通庵熟成咖哩」，成功在逆勢中開拓出嶄新的品牌版圖。",
            image: "PNG/20220115700073.jpg",
            alt: "VG 餐飲集團共同創辦人陳柏翰"
          },
          {
            id: "chapter-chef",
            dotTitle: "主廚的故事",
            index: "CHAPTER 03 · THE CHEF",
            title: "主廚的故事",
            text:
              "由 VG 集團行政主廚陳子洋親自操刀規劃，他曾奪下 2017 年聖沛黎洛年輕廚師競賽（S.Pellegrino Young Chef）東北亞區域賽冠軍。西餐出身的他性格「不安分」，對創業與料理始終堅持不做和別人一樣的作品。他將高端餐飲對細節的苛求、法式焦糖化火候與國際賽事汲取的創新視野，毫無保留地傾注在一碗看似平凡的家常料理之中。",
            image: "PNG/aE6_a88_aAA_aE5_a9C_a96-2022-06-16-17.55.31.png",
            alt: "VG 集團行政主廚陳子洋"
          },
          {
            id: "chapter-curry",
            dotTitle: "為什麼做咖哩",
            index: "CHAPTER 04 · THE PHILOSOPHY",
            title: "為什麼做咖哩",
            text:
              "受到日本咖哩大師水野仁甫對「熟成」概念的啟發，主廚反覆實驗靜置一週、兩週、三週的變化，最終在 28 天找到了最溫潤迷人的黃金平衡。將 13 種以上辛香料經過曝曬、乾煸與研磨後靜置熟成 28 天，再結合大量慢炒焦糖化的新鮮蔬果細火熬煮，並二次熟成 48 小時讓風味完全融合。起鍋後淋上一匙以大紅袍與多種辛香料煉製的自製花椒油，搭配以日本炊飯技術烹煮的台灣頂級越光米，就是為了證明：越是熟悉的家常味，越值得用三十天的等待，將它雕琢成令人上癮的經典。",
            image: "PNG/20210828155328_67.jpg",
            alt: "通庵熟成咖哩濃郁醬汁與燉肉特寫"
          }
        ],
        ctaTitle: "用三十天的等待，換取一口難忘",
        ctaDesc: "親臨八席吧台，感受剛起鍋的熟成辛香與現炸半熟蛋的黃金瞬間。"
      },
      menu: {
        slides: [
          {
            image: "PNG/螢幕擷取畫面 2026-12-04 000037.png",
            tag: "28 DAYS SPICE AGING",
            title: "通庵熟成咖哩",
            subtitle: "熟成，才是美味的關鍵。半熟流心炸蛋與28天深邃咖哩的黃金平衡。"
          },
          {
            image: "PNG/20210828155321_96.jpg",
            tag: "SIGNATURE SET MEAL",
            title: "職人定食・儀式感",
            subtitle: "現點現做越光米、自製大紅袍花椒油、爽口醃蘿蔔與暖胃味噌湯。"
          },
          {
            image: "PNG/20210828155307_39.jpg",
            tag: "HANDCRAFTED DAILY",
            title: "現淋慢熬・火候美學",
            subtitle: "13種以上辛香料曝曬乾煸後靜置28天，再經48小時二次熟成。"
          },
          {
            image: "PNG/20210828155309_89.jpg",
            tag: "TAIWAN KOSHIHIKARI",
            title: "台灣頂級越光米",
            subtitle: "以日本炊飯工藝呈現粒粒分明的飽滿米香，完美承接濃郁熟成醬汁。"
          }
        ],
        editorial: {
          eyebrow: "CURRY ARTISANS · 靈魂職人",
          title: "通庵",
          image: "PNG/storefront.jpg",
          alt: "通庵熟成咖哩台北門市外觀",
          paragraphs: [
            "我們的靈魂人物：咖哩職人<br />嗨！我是通庵熟成咖哩，但如果沒有這群職人，我就什麼都不是！",
            "他們不只是廚師，而是「咖哩的雕刻家」。每天清晨，當城市還在沉睡，他們已經在為咖哩做準備——從挑選最好的食材、控制火候，到 28 天的熟成等待，每一個細節都不敢馬虎。",
            "這不是工作，這是一場與時間的對話，只為讓你吃下這一口最完美的熟成咖哩。"
          ]
        },
        filterLabel: "SIGNATURE MENU · 熟成定食",
        filters: [
          { key: "all", label: "全部定食（3）" },
          { key: "beef", label: "牛肉熟成咖哩" },
          { key: "pork", label: "豬肉熟成咖哩" },
          { key: "mixed", label: "綜合熟成咖哩" }
        ],
        dishes: [
          {
            id: "beef",
            category: "beef",
            name: "牛肉熟成咖哩",
            enName: "AGED BEEF CURRY",
            price: "NT$ 260",
            image: "PNG/螢幕擷取畫面 2026-12-03 234507.png",
            tags: ["28天熟成", "慢燉牛肋條", "大紅袍花椒油"],
            spiceLevel: 3,
            richness: 5,
            paragraphs: [
              "以時間為佐料，將十餘種香料慢火炒製、歷經 28 天靜置熟成，只為換取一口圓潤深邃的靈魂醬汁。嚴選軟嫩入味的燉煮牛肉，搭配外酥內綿的馬鈴薯與半熟炸蛋，濃郁辛香中透出蔬果甘甜，每一匙都是歲月醞釀出的極致風味。",
              "入口先是溫潤果香與微辛香料在舌尖散開，隨後是慢燉牛肉與熟成醬汁交織出的濃厚尾韻。劃開金黃流心蛋黃拌入熱騰騰的白飯，再佐以清脆蔥絲點綴解膩，讓濃郁、甘甜與清爽在口中達成完美平衡。"
            ],
            notes: "建議吃法：先品嚐原味熟成醬汁與牛肉脂香，吃到一半再劃破半熟炸蛋並拌入脆口洋蔥與蒜苗，最後淋上少許自製花椒油提升尾韻層次。"
          },
          {
            id: "pork",
            category: "pork",
            name: "豬肉熟成咖哩",
            enName: "AGED PORK CURRY",
            price: "NT$ 240",
            image: "PNG/螢幕擷取畫面 2026-12-04 000037.png",
            tags: ["28天熟成", "油花勻稱豚肉", "流心半熟炸蛋"],
            spiceLevel: 2,
            richness: 4,
            paragraphs: [
              "嚴選油花勻稱的豬肉慢火細燉，讓豐潤脂香完全融進歷經 28 天靜置熟成的特製咖哩醬中。肉質軟嫩中帶著紮實微彈的口感，搭配半熟炸蛋與清香蔥絲，將辛香、果甜與肉汁層層堆疊，呈現溫厚耐吃的日式熟成風味。",
              "咬下吸滿濃郁醬汁的厚實豬肉，鮮甜肉汁與溫潤香料瞬間在口中化開。劃開流心蛋黃拌入粒粒分明的熱白飯，再由爽脆蔥絲點亮尾韻，讓濃郁醬香與清爽口感完美交織，每一口都醇厚而不膩口。"
            ],
            notes: "建議吃法：豬肉脂香較溫潤甘甜，搭配隨餐附贈的柚香醃蘿蔔更能中和濃郁感，適合喜愛平衡醇厚風味的食客。"
          },
          {
            id: "mixed",
            category: "mixed",
            name: "綜合熟成咖哩",
            enName: "SIGNATURE MIXED CURRY",
            price: "NT$ 280",
            image: "PNG/20210828155321_96.jpg",
            tags: ["招牌首選", "牛雞雙重口感", "48小時二次熟成"],
            spiceLevel: 3,
            richness: 5,
            paragraphs: [
              "不必在兩種美味間妥協，一次收服牛、雞雙重口感的招牌首選。歷經 28 天香料熟成與 48 小時醬汁靜置，濃郁醇厚的咖哩同時包覆慢燉軟嫩牛肉與鮮嫩多汁雞腿肉，交織出豐富飽滿的雙重肉香。",
              "淋上靈魂自製花椒辣油，拌入粒粒分明的越光米、脆口生洋蔥與蒜苗，再劃開半熟炸蛋讓蛋液裹上醬汁。佐以爽口醃蘿蔔與暖胃味噌湯，在辛香微麻與蔬果甘甜之間，品嚐最圓滿的職人饗宴。"
            ],
            notes: "招牌必點：一次體驗軟嫩燉牛肉與多汁雞腿肉兩種質地，搭配限量自製花椒油與花椒香氣，層次最為豐富。"
          }
        ]
      }
    },

    powerbeef: {
      id: "powerbeef",
      name: "POWERBEEF",
      fullName: "POWER BEEF",
      enName: "POWER BEEF BISTRO",
      ticketPrefix: "PB",
      tagline: "ROAST BEEF & BISTRO · 日式烤牛肉小酒館",
      logo: "PNG/power-beef-logo.png",
      logoStyle: "transparent",
      accent: "#cf2e22",
      branches: [
        {
          id: "powerbeef-zhongxiao",
          name: "忠孝新生本店",
          phone: "02 2395 2583",
          address: "臺北市中正區金山南路一段50號",
          mapUrl: "https://www.google.com/maps/search/?api=1&query=POWER+BEEF+%E9%87%91%E5%B1%B1%E5%8D%97%E8%B7%AF%E4%B8%80%E6%AE%B550%E8%99%9F",
          hours: ["11:30-14:30", "17:30-22:00"],
          mapImage: "PNG/store-map.png",
          storefrontImage: "PNG/taipeifood-powerbeef-8.jpg",
          calendar: {
            monthNumber: "12",
            monthEn: "DECEMBER",
            daysInMonth: 31,
            startWeekday: 2,
            closedDays: [7, 14, 21, 28],
            defaultDay: 13
          }
        },
        {
          id: "powerbeef-daan",
          name: "大安微醺館",
          phone: "02 2708 9988",
          address: "臺北市大安區安和路一段（預約分店）",
          mapUrl: "https://www.google.com/maps/search/?api=1&query=POWER+BEEF",
          hours: ["17:30-23:00", "週六日 11:30-23:00"],
          mapImage: "PNG/store-map.png",
          storefrontImage: "PNG/taipeifood-powerbeef-8.jpg",
          calendar: {
            monthNumber: "12",
            monthEn: "DECEMBER",
            daysInMonth: 31,
            startWeekday: 2,
            closedDays: [1, 8, 15, 22, 29],
            defaultDay: 13
          }
        }
      ],
      story: {
        heroTitle: "POWER BEEF",
        heroBg: "PNG/taipeifood-powerbeef-8.jpg",
        manifestoTitle: "POWER BEEF",
        manifestoSlogan: "低溫熟成炙燒烤牛肉，肉食者的 POWER BEEF",
        manifestoDesc:
          "把東京街頭最讓人著迷的烤牛肉丼飯帶回台北，POWER BEEF 以精準低溫舒肥鎖住粉嫩肉汁，結合日式丼飯的豪邁與小酒館的微醺氣息，讓每一口牛肉都成為值得舉杯的儀式。",
        chapters: [
          {
            id: "chapter-shop",
            dotTitle: "店的故事",
            index: "CHAPTER 01 · THE ORIGIN",
            title: "店的故事",
            text:
              "坐落於台北中正區金山南路一段的街角，POWER BEEF 從一間專賣日式烤牛肉飯的小酒館起步。推開暖簾，迎面而來的是熱鬧的炭火香氣與吧台歡笑聲。店內將「POWER BEEF」化為日常餐桌風景，白天是上班族大口扒飯的能量基地，入夜則搖身一變成為佐酒吃肉的微醺殿堂。",
            image: "PNG/taipeifood-powerbeef-8.jpg",
            alt: "POWER BEEF 店面外觀"
          },
          {
            id: "chapter-founder",
            dotTitle: "老闆的故事",
            index: "CHAPTER 02 · THE FOUNDER",
            title: "老闆的故事",
            text:
              "創辦團隊在東京旅行時，被當地排隊名店的粉嫩烤牛肉山深深震撼，決心在台北打造一個不輸日本、甚至更懂台灣味蕾的烤牛肉專門店。從精選肉品部位到與在地清酒、精釀啤酒的搭配，老闆希望來這裡的每一位客人，都能毫無拘束地享受「大口吃肉、大口喝酒」的純粹快樂。",
            image: "PNG/POWER BEEF 老闆.jpg",
            alt: "POWER BEEF 創辦人"
          },
          {
            id: "chapter-chef",
            dotTitle: "主廚的故事",
            index: "CHAPTER 03 · THE CHEF",
            title: "主廚的故事",
            text:
              "主廚堅持每一塊牛肉都必須經過兩段式溫控料理：先以低溫慢烤將中心溫度控制在最理想的粉紅狀態，靜置醒肉讓肉汁回流後，上桌前再以大火快速炙燒鎖香。薄切如花瓣般的烤牛肉片與厚切高湯玉子燒，正是他對肉食火候最直白的執著。",
            image: "PNG/images (5).jpg",
            alt: "POWER BEEF 厚切玉子燒烤牛三明治"
          },
          {
            id: "chapter-curry",
            dotTitle: "為什麼做烤牛肉丼",
            index: "CHAPTER 04 · THE PHILOSOPHY",
            title: "為什麼做烤牛肉丼",
            text:
              "牛排館太正式、燒肉店又容易沾滿油煙，我們想做的是一種介於日常與奢華之間的「肉食提案」。把低溫熟成的頂級烤牛肉鋪滿熱騰騰的白飯，點綴海膽、鮭魚卵與一顆金黃蛋黃，讓一碗丼飯同時擁有法式料理的細膩熟度與日式居酒屋的澎湃爽感。",
            image: "PNG/images (2).jpg",
            alt: "POWER BEEF 烤牛肉丼飯特寫"
          }
        ],
        ctaTitle: "大口吃肉，享受 POWER BEEF 的奢華",
        ctaDesc: "立即探索招牌土豪牛丼與厚切玉子燒三明治，或預約你的微醺座席。"
      },
      menu: {
        slides: [
          {
            image: "PNG/0183ef9c-282c-4ad9-87c1-f7759e2d9f0b_i_image.jpg",
            tag: "LUXURY ROAST BEEF",
            title: "土豪烤牛肉丼",
            subtitle: "金箔海膽、爆漿鮭魚卵與低溫熟成烤牛肉的極致堆疊。"
          },
          {
            image: "PNG/taipeifood-powerbeef-8.jpg",
            tag: "MEAT BISTRO",
            title: "POWER BEEF・小酒館",
            subtitle: "入夜微醺的烤牛肉專門店，職人手作每道肉食逸品。"
          },
          {
            image: "PNG/images (5).jpg",
            tag: "SIGNATURE SANDWICH",
            title: "厚切玉子燒烤牛三明治",
            subtitle: "鬆軟厚蛋燒與多汁烤牛肉的雙重口感享受。"
          },
          {
            image: "PNG/images (2).jpg",
            tag: "CLASSIC ROAST BEEF",
            title: "經典日式烤牛肉丼",
            subtitle: "粉嫩翼板牛肉佐特製照燒醬與現磨山葵，清爽耐吃。"
          }
        ],
        editorial: {
          eyebrow: "MEAT CRAFTSMANSHIP · 精肉職人",
          title: "POWER BEEF",
          image: "PNG/taipeifood-powerbeef-8.jpg",
          alt: "POWER BEEF 門市外觀",
          paragraphs: [
            "對精肉的執著，從精準溫控與靜置醒肉開始。",
            "在 POWER BEEF，每一片烤牛肉都在時間與溫度的精密計算下誕生——外緣微焦帶香、內裡柔嫩多汁，無論單吃配酒或鋪滿越光米飯，都讓人欲罷不能。"
          ]
        },
        filterLabel: "SIGNATURE MENU · POWER BEEF 招牌",
        filters: [
          { key: "all", label: "全部料理（3）" },
          { key: "don", label: "烤牛肉丼飯" },
          { key: "sandwich", label: "厚切三明治" }
        ],
        dishes: [
          {
            id: "pb-tuhao",
            category: "don",
            name: "招牌土豪烤牛肉丼",
            enName: "UNI & IKURA ROAST BEEF DON",
            price: "NT$ 580",
            image: "PNG/0183ef9c-282c-4ad9-87c1-f7759e2d9f0b_i_image.jpg",
            tags: ["日本海膽", "鮭魚卵", "金箔點綴"],
            spiceLevel: 1,
            richness: 5,
            paragraphs: [
              "將低溫烘烤的粉嫩烤牛肉片層層堆疊成肉山，豪邁鋪上濃郁鮮甜的馬糞海膽、晶瑩剔透的鮭魚卵與奢華金箔，海陸雙鮮在口中一次爆發。",
              "劃開頂端蛋黃讓金黃蛋液順著肉片流進熱飯裡，每一匙都能同時吃到烤牛的脂香、海膽的綿密與鮭魚卵的鹹鮮。"
            ],
            notes: "建議吃法：先單吃原味烤牛肉搭配海膽，再將蛋黃與特製丼飯醬汁拌勻大口享用。"
          },
          {
            id: "pb-classic",
            category: "don",
            name: "經典日式烤牛肉丼",
            enName: "CLASSIC ROAST BEEF DON",
            price: "NT$ 320",
            image: "PNG/images (2).jpg",
            tags: ["低溫烤牛肉", "生食級蛋黃", "特製照燒醬"],
            spiceLevel: 1,
            richness: 4,
            paragraphs: [
              "精選翼板牛肉低溫慢烤後薄切鋪滿整碗，淋上特製微甜照燒醬與清爽優格白醬，搭配滑嫩生蛋黃與現磨山葵，清爽耐吃。",
              "肉片軟嫩完全不帶筋，醬汁滲入粒粒分明的熱飯中，是初訪 POWER BEEF 最經典的入門首選。"
            ],
            notes: "推薦拌入少許現磨山葵，微嗆清香能更凸顯牛肉本身的甜度。"
          },
          {
            id: "pb-sandwich",
            category: "sandwich",
            name: "厚切玉子燒烤牛三明治",
            enName: "TAMAGOYAKI BEEF SANDO",
            price: "NT$ 360",
            image: "PNG/images (5).jpg",
            tags: ["厚切玉子燒", "酥烤吐司", "肉汁滿溢"],
            spiceLevel: 1,
            richness: 4,
            paragraphs: [
              "現煎厚實日式高湯玉子燒，夾入大量粉嫩多汁烤牛肉與酥脆烤吐司，外酥內嫩、蛋香與肉香在口中交織。",
              "無論當作午間主餐或晚上搭配啤酒與清酒的下酒菜，都是桌桌必點的招牌人氣逸品。"
            ],
            notes: "小酒館聚餐必點，切成四等份方便與朋友分食享用。"
          }
        ]
      }
    },

    yihe: {
      id: "yihe",
      name: "伊禾白湯",
      fullName: "伊禾白湯ラーメン製麺所",
      enName: "YI HE RAMEN",
      ticketPrefix: "YH",
      tagline: "信義板前拉麵・每日限量醇厚白湯",
      logo: "PNG/伊禾白湯LOGO.jpg",
      logoStyle: "light-card",
      accent: "#d93b2b",
      branches: [
        {
          id: "yihe-xinyi",
          name: "信義本店",
          phone: "02 2720 0000",
          address: "臺北市信義區光復南路519巷9號",
          mapUrl: "https://www.google.com/maps/search/?api=1&query=%E4%BC%8A%E7%A6%BE%E7%99%BD%E6%B9%AF+%E5%8F%B0%E5%8C%97%E5%B8%82%E4%BF%A1%E7%BE%A9%E5%8D%80%E5%85%89%E5%BE%A9%E5%8D%97%E8%B7%AF519%E5%B7%B79%E8%99%9F",
          hours: ["12:00-13:30", "17:30-19:00"],
          mapImage: "PNG/store-map.png",
          storefrontImage: "PNG/伊禾白湯店門口.jpg",
          calendar: {
            monthNumber: "12",
            monthEn: "DECEMBER",
            daysInMonth: 31,
            startWeekday: 2,
            closedDays: [6, 7, 13, 14, 20, 21, 27, 28],
            defaultDay: 13
          }
        },
        {
          id: "yihe-branch2",
          name: "忠孝二店（預留）",
          phone: "02 2720 1111",
          address: "臺北市大安區忠孝東路四段（預留分店）",
          mapUrl: "https://www.google.com/maps/search/?api=1&query=%E4%BC%8A%E7%A6%BE%E7%99%BD%E6%B9%AF",
          hours: ["12:00-14:00", "17:30-20:30"],
          mapImage: "PNG/store-map.png",
          storefrontImage: "PNG/伊禾白湯店門口.jpg",
          calendar: {
            monthNumber: "12",
            monthEn: "DECEMBER",
            daysInMonth: 31,
            startWeekday: 2,
            closedDays: [7, 14, 21, 28],
            defaultDay: 13
          }
        }
      ],
      story: {
        heroTitle: "伊禾白湯",
        heroBg: "PNG/伊禾白湯店門口.jpg",
        manifestoTitle: "伊禾白湯",
        manifestoSlogan: "一杯試飲確認當日溫度，板前一人作業的限量白湯拉麵",
        manifestoDesc:
          "隱身台北信義區巷弄的「伊禾白湯ラーメン製麺所」，從熬湯、備料到出餐皆由職人親自把關。每日限量供應、依季節調整湯頭與配料，入座先奉上一小杯當日湯頭試飲，邀你細細品味濃淡恰到好處的純粹滋味。",
        chapters: [
          {
            id: "chapter-shop",
            dotTitle: "店的故事",
            index: "CHAPTER 01 · THE ORIGIN",
            title: "店的故事",
            text:
              "藏身台北信義區光復南路巷弄裡，夜色亮起時，「伊禾白湯」藍色暖簾與白色燈籠靜靜迎接著每位拉麵愛好者。店內採精緻板前座位設計，每日午晚餐僅限量供應約四十碗，沒有繁複排場，只把所有空間留給熱氣蒸騰的湯碗與專注吃麵的時刻。",
            image: "PNG/伊禾白湯店門口.jpg",
            alt: "伊禾白湯藍色暖簾與白燈籠店門口"
          },
          {
            id: "chapter-founder",
            dotTitle: "老闆的故事",
            index: "CHAPTER 02 · THE FOUNDER",
            title: "老闆的故事",
            text:
              "堅持一人當家作業的老闆，從湯頭火候、低溫舒肥肉品到擺盤溫度都親力親為。每天營業前在吧台後反覆確認高湯濃醇度，只為讓端上木托盤的每一碗拉麵，都能維持穩定且令人記憶深刻的質感與溫度。",
            image: "PNG/伊禾白湯老闆.jpg",
            alt: "伊禾白湯老闆於板前專注備餐"
          },
          {
            id: "chapter-chef",
            dotTitle: "主廚的故事",
            index: "CHAPTER 03 · THE CHEF",
            title: "主廚的故事",
            text:
              "入座點餐後，板前職人都會先貼心招待一小杯「湯頭試喝杯」，讓客人先確認當日湯底的濃度與鹹度並微調客製。整齊排開的木質托盤上，搭配半熟溏心蛋、嫩豆腐小菜與特製佐醬，甚至連免費加麵都藏著碗底肉燥與角邊肉的小驚喜。",
            image: "PNG/伊禾白湯置換頁2.jpg",
            alt: "伊禾白湯板前備餐實景"
          },
          {
            id: "chapter-curry",
            dotTitle: "為什麼做拉麵",
            index: "CHAPTER 04 · THE PHILOSOPHY",
            title: "為什麼做拉麵",
            text:
              "「好湯頭不需要千篇一律，而是隨季節與食材對話。」無論是醇厚溫潤的雞白湯、牛白湯，或是佐以鮮甜干貝、炙燒肉片與清爽柑橘香氣的限定風味，每一碗拉麵都是與時間和食材反覆磨合後的成果，只為讓你在忙碌城市裡吃上一碗真正滿足的麵。",
            image: "PNG/為什麼做拉麵.jpg",
            alt: "伊禾白湯拉麵撈麵特寫"
          }
        ],
        ctaTitle: "每日限量四十碗，品嚐板前的溫度",
        ctaDesc: "探索伊禾白湯當季精選拉麵，或立即預約你的板前席次。"
      },
      menu: {
        slides: [
          {
            image: "PNG/伊禾白湯食物1.png",
            tag: "SIGNATURE PAITAN",
            title: "伊禾白湯・雙肉盛合拉麵",
            subtitle: "舒肥雞叉燒、炙燒嫩牛肉與炙烤豚叉燒，一次滿足三重肉香。"
          },
          {
            image: "PNG/伊禾白湯食物2.png",
            tag: "GOLDEN CHICKEN SOUP",
            title: "黃金濃醇雞白湯干貝拉麵",
            subtitle: "濃郁金黃雞白湯搭配生食級干貝、紅葉麩與流心溏心蛋。"
          },
          {
            image: "PNG/伊禾白湯食物3.png",
            tag: "SEASONAL SPECIAL",
            title: "海藍干貝鮭魚卵限定拉麵",
            subtitle: "視覺與味覺兼具的季節創作，鮮甜干貝與爆漿鮭魚卵在舌尖綻放。"
          },
          {
            image: "PNG/伊禾白湯置換頁3.jpg",
            tag: "COUNTER EXPERIENCE",
            title: "一人板前・現點現煮",
            subtitle: "入座先喝湯頭試飲 shot，客製你的專屬濃淡比例。"
          }
        ],
        editorial: {
          eyebrow: "RAMEN ARTISANS · 板前職人",
          title: "伊禾白湯",
          image: "PNG/伊禾白湯置換頁1.jpg",
          alt: "伊禾白湯店內日式稻穗與溫暖空間",
          paragraphs: [
            "隱身信義巷弄的板前小店，每天只專注把當日那鍋白湯煮到剛剛好。",
            "上桌前先送上一杯濃縮湯頭試喝確認鹹度與濃郁度，配料從舒肥雞胸、炙燒肉片到生食級干貝都經過細心火候處理，佐以嫩豆腐與溏心蛋，讓每一口都是完整且誠意滿滿的儀式感。"
          ]
        },
        filterLabel: "SIGNATURE MENU · 伊禾精選拉麵",
        filters: [
          { key: "all", label: "全部拉麵（3）" },
          { key: "classic", label: "經典雙肉白湯" },
          { key: "golden", label: "黃金濃厚干貝" },
          { key: "special", label: "季節限定海味" }
        ],
        dishes: [
          {
            id: "yihe-classic",
            category: "classic",
            name: "特製雙肉盛合白湯拉麵",
            enName: "SIGNATURE DOUBLE MEAT PAITAN RAMEN",
            price: "NT$ 310",
            image: "PNG/伊禾白湯食物1.png",
            tags: ["舒肥雞胸", "炙燒紅肉", "特製沾醬與嫩豆腐"],
            spiceLevel: 1,
            richness: 4,
            paragraphs: [
              "清鮮卻富含膠質的經典白湯為底，碗中鋪滿滑嫩多汁的舒肥雞胸、鎖住肉汁的厚切粉嫩炙燒肉片與焦香豚叉燒，搭配烤番茄與爽脆蔥絲洋蔥絲，層次清爽又飽滿。",
              "隨餐附上流心溏心蛋、冰涼嫩豆腐與特製風味沾醬，可依喜好沾肉或拌入湯中變換風味，吃到最後一口都不顯厚重。"
            ],
            notes: "建議吃法：先喝一口原味白湯感受溫潤甜味，肉片可搭配小碟特製醬汁享用，想吃更飽還可免費加麵一次。"
          },
          {
            id: "yihe-golden",
            category: "golden",
            name: "黃金濃醇雞白湯干貝拉麵",
            enName: "GOLDEN PAITAN SCALLOP RAMEN",
            price: "NT$ 340",
            image: "PNG/伊禾白湯食物2.png",
            tags: ["金黃濃郁湯底", "生食級干貝", "紅葉麩與溏心蛋"],
            spiceLevel: 1,
            richness: 5,
            paragraphs: [
              "長時間慢熬乳化出的金黃雞白湯，質感滑順濃郁、入口帶有自然雞骨鮮甜與膠原感。碗內放入飽滿軟嫩的生食級大干貝、舒肥雞叉燒與繽紛日式紅葉麩，視覺與口感雙重享受。",
              "將吸滿金黃濃湯的麵條大口吸起，搭配金黃流心溏心蛋與清爽蘿蔔絲、水菜平衡味蕾，最後再吃上一口涼拌豆腐，濃郁而溫柔。"
            ],
            notes: "建議吃法：干貝建議在湯熱時先品嚐半生熟的鮮甜口感，再將溏心蛋黃微拌進金黃雞湯中。"
          },
          {
            id: "yihe-ocean",
            category: "special",
            name: "季節限定・海藍干貝鮭魚卵拉麵",
            enName: "OCEAN BLUE SCALLOP & IKURA RAMEN",
            price: "NT$ 380",
            image: "PNG/伊禾白湯食物3.png",
            tags: ["季節限定創作", "雙顆炙煎干貝", "爆漿鮭魚卵"],
            spiceLevel: 1,
            richness: 4,
            paragraphs: [
              "伊禾白湯極具代表性的季節創意之作！以天然蝶豆花勾勒出夢幻湛藍湯色，看似清澈卻依然保有溫潤厚實的湯底底蘊，一上桌便令人驚豔。",
              "豪氣放上兩顆表面微沾彩蔬碎的鮮嫩大干貝與晶瑩飽滿的鮭魚卵，佐以紫洋蔥絲、紫蘇葉與食用花瓣點綴，海味鹹鮮與清香紫蘇交織出獨一無二的板前記憶。"
            ],
            notes: "限定提醒：海藍系列屬於不定期限定驚喜口味，每日數量有限，建議提早到店品嚐。"
          }
        ]
      }
    },

    junshifu: {
      id: "junshifu",
      name: "竣師父牛肉麵",
      fullName: "竣師父牛肉麵 MASTER JIM",
      enName: "MASTER JIM BEEF NOODLES",
      ticketPrefix: "JM",
      tagline: "職人慢燉・台北精品牛肉麵",
      logo: "PNG/竣師傅LOGO.png",
      logoStyle: "bw-invert",
      accent: "#b82025",
      branches: [
        {
          id: "junshifu-main",
          name: "台北本店",
          phone: "0905-888-123",
          address: "臺北市大安區大安路一段52巷24號1樓",
          mapUrl: "https://www.google.com/maps/search/?api=1&query=%E7%AB%A3%E5%B8%AB%E7%88%B6%E7%89%9B%E8%82%89%E9%BA%B5+%E8%87%BA%E5%8C%97%E5%B8%82%E5%A4%A7%E5%AE%89%E5%8D%80%E5%A4%A7%E5%AE%89%E8%B7%AF%E4%B8%80%E6%AE%B552%E5%B7%B724%E8%99%9F1%E6%A8%93",
          hours: ["11:30-14:30", "17:00-20:30"],
          mapImage: "PNG/store-map.png",
          storefrontImage: "PNG/竣師傅店門口.jpg",
          calendar: {
            monthNumber: "12",
            monthEn: "DECEMBER",
            daysInMonth: 31,
            startWeekday: 2,
            closedDays: [7, 14, 21, 28],
            defaultDay: 13
          }
        },
        {
          id: "junshifu-branch2",
          name: "二號分店",
          phone: "02 2999 4444",
          address: "臺北市（竣師父牛肉麵二店）",
          mapUrl: "https://www.google.com/maps/search/?api=1&query=%E7%AB%A3%E5%B8%AB%E7%88%B6%E7%89%9B%E8%82%89%E9%BA%B5",
          hours: ["11:30-14:30", "17:00-20:30"],
          mapImage: "PNG/store-map.png",
          storefrontImage: "PNG/竣師傅店門口.jpg",
          calendar: {
            monthNumber: "12",
            monthEn: "DECEMBER",
            daysInMonth: 31,
            startWeekday: 2,
            closedDays: [1, 8, 15, 22, 29],
            defaultDay: 13
          }
        }
      ],
      story: {
        heroTitle: "竣師父",
        heroBg: "PNG/竣師傅店門口.jpg",
        manifestoTitle: "竣師父牛肉麵",
        manifestoSlogan: "一碗牛肉麵的極致講究，從牛骨慢熬到油條酥香的火候功夫",
        manifestoDesc:
          "把台灣人最熟悉的牛肉麵，用精品餐飲的標準重新雕琢。竣師父堅持每日以大量牛骨與蔬果慢火熬湯，搭配厚切軟嫩牛腱、清燉牛肋與濃醇白湯三種截然不同的湯頭性格，讓每一口湯與肉都成為暖心又難忘的匠心之作。",
        chapters: [
          {
            id: "chapter-shop",
            dotTitle: "店的故事",
            index: "CHAPTER 01 · THE ORIGIN",
            title: "店的故事",
            text:
              "走進竣師父牛肉麵，沉穩俐落的門面與溫潤木質空間，打破傳統麵店給人的嘈雜印象。在這裡，吃一碗牛肉麵也可以很有儀式感——印著書法字樣的白瓷大碗盛滿熱氣與肉香，桌上搭配酥脆老油條與特製佐料，讓每位進門的客人都能專心把一碗好麵吃到見底。",
            image: "PNG/竣師傅店門口.jpg",
            alt: "竣師父牛肉麵店門口外觀"
          },
          {
            id: "chapter-founder",
            dotTitle: "老闆的故事",
            index: "CHAPTER 02 · THE FOUNDER",
            title: "老闆的故事",
            text:
              "深信「越是國民美食，越值得用最高標準對待」，老闆在籌備竣師父時花費數月試遍不同產地的牛肉部位與中藥香料比例，寧可每日限量備湯，也不願用速成濃縮高湯取代時間的累積，只為守住品牌端上桌的每一份底氣。",
            image: "PNG/竣師父老闆.jpg",
            alt: "竣師父牛肉麵創辦人"
          },
          {
            id: "chapter-chef",
            dotTitle: "主廚的故事",
            index: "CHAPTER 03 · THE CHEF",
            title: "主廚的故事",
            text:
              "站在滾燙湯鍋前的竣師父，對火候與燉煮時間有著近乎苛求的堅持：牛腱心需先煎香鎖汁再慢滷入味，牛肋條講究恰到好處的油花與嚼勁，就連麵條起鍋的秒數也分毫不差，讓厚實肉塊與彈牙麵體在碗裡完美會合。",
            image: "PNG/竣師傅置換頁2.jpg",
            alt: "竣師父於廚房專注烹調"
          },
          {
            id: "chapter-curry",
            dotTitle: "為什麼做牛肉麵",
            index: "CHAPTER 04 · THE PHILOSOPHY",
            title: "為什麼做牛肉麵",
            text:
              "牛肉麵承載著台灣人最溫暖的日常記憶。我們想做的不只是一碗能吃飽的紅燒湯麵，而是透過紅燒、清燉與濃醇白湯三種不同火候的演繹，證明傳統台灣牛肉麵也能展現出宛如精品湯品般的深邃層次與細膩回甘。",
            image: "PNG/為什麼做牛肉麵.jpg",
            alt: "竣師父牛肉麵湯頭與燉肉特寫"
          }
        ],
        ctaTitle: "真材實料，只做一碗難忘的牛肉麵",
        ctaDesc: "探索招牌紅燒、清燉牛肋與濃醇白湯牛肉麵，或立即預約座席。"
      },
      menu: {
        slides: [
          {
            image: "PNG/竣師傅食物1.jpg",
            tag: "MASTER BRAISED BEEF",
            title: "招牌紅燒牛肉麵",
            subtitle: "甘醇紅燒湯頭配厚切牛腱心與酥脆老油條，經典不敗。"
          },
          {
            image: "PNG/竣師傅食物2.jpg",
            tag: "CLEAR BROTH RIBS",
            title: "清燉牛肋牛肉麵",
            subtitle: "清澈牛骨湯底襯托整條軟嫩牛肋的鮮甜肉香。"
          },
          {
            image: "PNG/竣師傅食物3.jpg",
            tag: "RICH WHITE BROTH",
            title: "濃醇白湯牛肉麵",
            subtitle: "乳白濃郁牛骨精華湯底，滿滿膠質溫潤回甘。"
          },
          {
            image: "PNG/竣師傅置換頁3.png",
            tag: "ARTISAN NOODLES",
            title: "竣師父・匠心湯底",
            subtitle: "每日慢火熬製、限量供應的精品台灣牛肉麵。"
          }
        ],
        editorial: {
          eyebrow: "NOODLE ARTISAN · 竣師父手藝",
          title: "竣師父牛肉麵",
          image: "PNG/竣師傅置換頁1.jpg",
          alt: "竣師父牛肉麵店內空間與料理",
          paragraphs: [
            "一碗好牛肉麵的靈魂，一半在湯頭的時間累積，另一半在牛肉的火候拿捏。",
            "無論是濃郁醇厚的紅燒、清雅甘甜的清燉，或是膠質飽滿的濃醇白湯，竣師父用三種性格鮮明的湯底，款待每一位懂吃的牛肉麵饕客。"
          ]
        },
        filterLabel: "SIGNATURE MENU · 招牌牛肉麵",
        filters: [
          { key: "all", label: "全部餐點（3）" },
          { key: "braised", label: "紅燒系列" },
          { key: "clear", label: "清燉系列" },
          { key: "white", label: "濃醇白湯" }
        ],
        dishes: [
          {
            id: "jun-braised",
            category: "braised",
            name: "招牌紅燒牛肉麵",
            enName: "SIGNATURE BRAISED BEEF NOODLES",
            price: "NT$ 250",
            image: "PNG/竣師傅食物1.jpg",
            tags: ["厚切牛腱心", "甘醇紅燒", "酥脆老油條"],
            spiceLevel: 2,
            richness: 5,
            paragraphs: [
              "以牛骨、豆瓣與天然辛香料慢火熬煮出的紅燒湯底，色澤紅亮、入喉甘醇而不死鹹。碗內鋪滿滷至軟嫩入味的厚切牛腱心，肉筋交錯的紋理在口中化開。",
              "一旁附上吸飽紅燒湯汁依然微脆的老油條與青翠時蔬、蔥花，每一口都是濃香滿足的經典滋味。"
            ],
            notes: "建議吃法：老油條建議先咬一口酥脆原味，再浸入紅燒湯頭 3 秒享用半酥半軟的口感。"
          },
          {
            id: "jun-clear",
            category: "clear",
            name: "清燉牛肋牛肉麵",
            enName: "CLEAR BROTH BEEF RIB NOODLES",
            price: "NT$ 260",
            image: "PNG/竣師傅食物2.jpg",
            tags: ["清甜牛骨湯", "整條厚切牛肋", "老油條佐搭"],
            spiceLevel: 1,
            richness: 4,
            paragraphs: [
              "金黃透亮的清燉牛骨湯底，喝得出牛骨與蔬果慢熬後的自然甘甜，清爽不油膩卻保有厚實肉香。",
              "嚴選油脂與瘦肉比例絕佳的帶油花牛肋條燉煮至筷子一夾即散，保留完整肉汁甜味，適合喜愛純粹湯頭的食客。"
            ],
            notes: "建議吃法：先喝一口清燉原湯感受甘甜，再品嚐多汁牛肋與滑順麵條。"
          },
          {
            id: "jun-mixed",
            category: "white",
            name: "濃醇白湯牛肉麵",
            enName: "RICH COLLAGEN WHITE BROTH NOODLES",
            price: "NT$ 290",
            image: "PNG/竣師傅食物3.jpg",
            tags: ["乳白膠質濃湯", "精選嫩肉片", "溫潤回甘"],
            spiceLevel: 1,
            richness: 5,
            paragraphs: [
              "歷經長時間大火滾煮乳化而成的乳白色精華湯底，濃醇滑順、富含天然膠質，喝完嘴唇微微帶黏卻絲毫不覺膩口。",
              "搭配軟嫩肉片與鮮菇時蔬點綴蔥花，將傳統牛肉麵做出宛如精品濃湯般的細膩質感，暖心又暖胃。"
            ],
            notes: "人氣必點：濃醇白湯每日熬煮數量有限，建議趁熱喝完第一口乳白精華原湯。"
          }
        ]
      }
    }
  };

  const STORE_ORDER = ["tongan", "powerbeef", "yihe", "junshifu"];

  window.TONGAN_DATA = {
    storeOrder: STORE_ORDER,
    stores: STORES,

    brand: {
      name: STORES.tongan.name,
      fullName: STORES.tongan.fullName,
      enName: STORES.tongan.enName,
      logo: STORES.tongan.logo,
      phone: STORES.tongan.branches[0].phone,
      address: STORES.tongan.branches[0].address,
      mapUrl: STORES.tongan.branches[0].mapUrl,
      hours: STORES.tongan.branches[0].hours,
      mapImage: STORES.tongan.branches[0].mapImage,
      storefrontImage: STORES.tongan.branches[0].storefrontImage
    },
    navLinks: [
      { id: "story", label: "story", zh: "品牌故事", href: "story.html", loaderEn: "STORY", loaderZh: "品牌故事" },
      { id: "menu", label: "menu", zh: "精選菜單", href: "menu.html", loaderEn: "MENU", loaderZh: "精選菜單" },
      { id: "reservation", label: "reservation", zh: "線上訂位", href: "reservation.html", loaderEn: "RESERVATION", loaderZh: "線上預約" }
    ],
    pageLabels: {
      "index.html": { en: "BRANDS", zh: "通庵 × POWER BEEF × 伊禾白湯 × 竣師父" },
      "menu.html": { en: "MENU", zh: "品牌專屬菜單" },
      "story.html": { en: "STORY", zh: "品牌故事" },
      "reservation.html": { en: "RESERVATION", zh: "線上座席預約" },
      "login.html": { en: "MEMBER", zh: "會員專區" }
    },
    menuSlides: STORES.tongan.menu.slides,
    curries: STORES.tongan.menu.dishes,
    calendar: STORES.tongan.branches[0].calendar
  };
})();