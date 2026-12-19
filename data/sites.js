/**
 * 下一站，府城：南鐵地下化歷史遺構互動時序地圖 — 20 處實測遺構資料庫
 *
 * 資料來源：
 * - 主資料以 tainan_railway_archaeology_20sites.csv（臺南鐵路地下化 20 處考古與歷史遺構）為主體
 * - 影像與部分文史背景補充自臺南市文化資產管理處、臺南市文化局、南科考古館、台灣糖業公司研究所、
 *   臺南式、自由時報、中時新聞網、固園黃家口述訪談文獻、臺糖關廟線路線圖與時光土場等公開參考資料
 *
 * 注意：以全域變數 window.SITES_DATA / window.RAIL_ROUTE_GEOJSON / window.ERA_TICKS / window.CORRIDOR_ZONES
 * 載入，不依賴 fetch('*.json')，確保雙擊 index.html (file://) 與 GitHub Pages 皆可直接開啟運作。
 */

window.ERA_TICKS = [
  { order: 1, label: "史前", eraGroup: "史前" },
  { order: 2, label: "清代", eraGroup: "清代" },
  { order: 3, label: "日治", eraGroup: "日治" },
  { order: 4, label: "戰後", eraGroup: "戰後" },
  { order: 5, label: "跨時代", eraGroup: "跨時代" },
  { order: 6, label: "待查證", eraGroup: "待查證" }
];

window.CORRIDOR_ZONES = [
  { order: 1, label: "北段・聖功至小東", range: "TN01–TN03、TN08" },
  { order: 2, label: "車站北側・前鋒路沿線", range: "TN04–TN07、TN09" },
  { order: 3, label: "車站區・民族路一帶", range: "TN10–TN12" },
  { order: 4, label: "南段・東門至崇明三街", range: "TN13–TN20" }
];

window.SITES_DATA = [
  {
    id: "TN01",
    name: "聖功女中遺址",
    subtitle: "消失的史前部落",
    era_group: "史前",
    era_display: "史前",
    year_label: "史前時期（距今約 2,000 年）",
    year_start: -2000,
    year_end: 0,
    era_order: 1,
    zone_order: 1,
    lat: 23.017294,
    lng: 120.222949,
    display_lat: 23.017294,
    display_lng: 120.222949,
    shared_coord_with: "",
    location_hint: "臺南鐵路地下化最北端、聖功女中旁",
    category: "史前遺址",
    depth_m: null,
    photo: "images/tn01-shengkung.jpg",
    photo_after: "",
    compare_labels: null,
    gallery: [
      {
        src: "images/tn01-shengkung.jpg",
        caption: "聖功女中遺址考古發掘現場與出土史前陶片、貝類遺留",
        credit: "臺南式"
      }
    ],
    description:
      "最北端遺址，特展展板明載為「這趟時光之旅中，最古老、也最遙遠的一站」。見證府城地區在歷史文獻記載之前即有人群長期活動的史前聚落脈絡。",
    features_artifacts: "史前文化遺留（陶罐、陶罐缽、石錛、魚卡子、陶紡輪等生活器物）",
    historical_refs: "",
    research_note: "",
    credit: "主資料：tainan_railway_archaeology_20sites.csv；影像：臺南式"
  },
  {
    id: "TN02",
    name: "小東路北側磚砌基礎遺構",
    subtitle: "廢墟上的年輪",
    era_group: "跨時代",
    era_display: "跨時代",
    year_label: "跨三百年（清代→日治→戰後）",
    year_start: 1700,
    year_end: 1990,
    era_order: 5,
    zone_order: 1,
    lat: 23.002801,
    lng: 120.214231,
    display_lat: 23.002801,
    display_lng: 120.214231,
    shared_coord_with: "",
    location_hint: "小東路地下道北側、鐵路沿線",
    category: "生活/宅園",
    depth_m: null,
    photo: "images/tn02-xiaodong-north.jpg",
    photo_after: "images/tn02-xiaodong-north-2.jpg",
    compare_labels: ["全區發掘全景", "層疊磚砌基礎"],
    gallery: [
      {
        src: "images/tn02-xiaodong-north.jpg",
        caption: "小東路北側磚砌基礎遺構全區發掘現場",
        credit: "臺南市文化資產管理處"
      },
      {
        src: "images/tn02-xiaodong-north-2.jpg",
        caption: "不同時期上下交疊之紅磚與灰漿基礎結構",
        credit: "臺南市文化資產管理處"
      },
      {
        src: "images/tn02-brick-detail.jpg",
        caption: "磚造基礎與鋪面殘跡局部特寫",
        credit: "陳文松提供（自由時報）"
      }
    ],
    description:
      "呈現三代建築層層交疊的地層脈絡：底層埋藏疑似清代「黃蘗寺」古老殘跡，中層為日治時期鐵道宿舍痕跡，上層則為戰後聚落密集的中興新城眷舍。",
    features_artifacts:
      "磚砌基礎遺構；三代建築層位交疊（疑似清代黃蘗寺殘跡、日治鐵道宿舍、戰後中興新城眷舍）。",
    historical_refs:
      "學者陳文松推測此區古名「中樓仔」，鄰近文元溪源頭、黃蘗寺與陳永華故居，底層清代磚造與庭園痕跡亦可能與早期漢人宅邸有關。",
    research_note: "",
    credit: "主資料：tainan_railway_archaeology_20sites.csv；影像：臺南市文化資產管理處、自由時報（陳文松提供）"
  },
  {
    id: "TN03",
    name: "小東路南側 府城城垣遺構",
    subtitle: "府城的邊際線",
    era_group: "清代",
    era_display: "清代",
    year_label: "清乾隆末年（約 1788–1791 年），林爽文事件後改築土城時期",
    year_start: 1788,
    year_end: 1791,
    era_order: 2,
    zone_order: 1,
    lat: 23.001302,
    lng: 120.214075,
    display_lat: 23.00137,
    display_lng: 120.21393,
    shared_coord_with: "",
    location_hint: "小東路地下道南側、鐵路沿線",
    category: "軍事防禦",
    depth_m: null,
    photo: "images/tn03-citywall-close.jpg",
    photo_after: "images/tn03-citywall-north.jpg",
    compare_labels: ["城垣夯土與土埆剖面", "小東路南側發掘全景"],
    gallery: [
      {
        src: "images/tn03-citywall-close.jpg",
        caption: "小東路南側府城城垣遺構：內填夯土、外包土埆與三合土加固結構",
        credit: "臺南市文化資產管理處"
      },
      {
        src: "images/tn03-citywall-north.jpg",
        caption: "鄰近大北門與小東路地下道南側之府城城垣發掘現勘全景",
        credit: "臺南市文化資產管理處"
      }
    ],
    description:
      "見證臺南發展為清領中期重要政治與軍事重鎮的城防邊界。清領初期因防範民變等考量對築城有所限制，府城最初以木柵構築防線並陸續以莿竹加強；林爽文事件後獲准全面改築，才逐步形成較堅固的土城防線。",
    features_artifacts:
      "採「內填夯土、外包土埆」工法（先以土埆疊砌兩側外牆，再填砂土反覆夯實），並運用三合土加固牆體。",
    historical_refs: "",
    research_note: "與 TN08 軍械集叢實測距離相近（約 7 公尺），地圖標記已微量錯開以利點選。",
    credit: "主資料：tainan_railway_archaeology_20sites.csv；影像：臺南市文化資產管理處"
  },
  {
    id: "TN04",
    name: "北轉車臺遺構",
    subtitle: "沉睡的齒輪",
    era_group: "日治",
    era_display: "日治",
    year_label: "日治時期（約 1933 年）",
    year_start: 1933,
    year_end: 1945,
    era_order: 3,
    zone_order: 2,
    lat: 23.000905,
    lng: 120.21407,
    display_lat: 23.000905,
    display_lng: 120.21407,
    shared_coord_with: "",
    location_hint: "臺南車站北側、鐵路沿線",
    category: "鐵道交通",
    depth_m: null,
    photo: "images/tn04-north-turntable.jpg",
    photo_after: "",
    compare_labels: null,
    gallery: [
      {
        src: "images/tn04-north-turntable.jpg",
        caption: "北轉車臺遺構完整圓形坑體，右側可見後期臺南工務所混凝土基礎",
        credit: "臺南市文化資產管理處"
      }
    ],
    description:
      "因應縱貫線蒸汽火車頭日益大型化、原有轉向與調度空間不足而興建。火車頭駛上轉臺後旋轉臺面即可調整方向駛回軌道。1930 年代雙線化調整軌道後，大型維修移至高雄，臺南車站北側轉以給水、給煤等日常整備設施為主。",
    features_artifacts:
      "相較僅殘存約三分之一輪廓的南轉車臺，北轉車臺保存結構相對完整；清理後照片右側可見後來「臺南工務所」留下的混凝土基礎。",
    historical_refs: "文史研究者指出日治時期轉車臺分明治、大正、昭和三種尺寸，臺南北側轉車臺屬第 2 代規格。",
    research_note: "",
    credit: "主資料：tainan_railway_archaeology_20sites.csv；影像：臺南市文化資產管理處（自由時報）"
  },
  {
    id: "TN05",
    name: "磚砌水井遺構",
    subtitle: "紅磚的秩序",
    era_group: "清代",
    era_display: "清代",
    year_label: "清領時期",
    year_start: 1683,
    year_end: 1895,
    era_order: 2,
    zone_order: 2,
    lat: 23.000498,
    lng: 120.214229,
    display_lat: 23.000565,
    display_lng: 120.21406,
    shared_coord_with: "TN06",
    location_hint: "臺南車站北側、前鋒路側鐵路沿線",
    category: "水利/排水",
    depth_m: null,
    photo: "",
    photo_after: "",
    compare_labels: null,
    gallery: [],
    description: "清領時期磚砌古井，展現傳統水井防滲與加固工藝。",
    features_artifacts:
      "古井井壁內側塗抹厚實三合土並嵌入破碎屋瓦（「水井內壁可見灰漿與黏附的碎瓦片」），可減少滲漏、維持水質並增強井壁抗壓強度。",
    historical_refs: "",
    research_note: "與 TN06 墓葬及磚砌遺構共用參考座標，地圖標記已微量錯開，卡片保留原始經緯度。",
    credit: "整理自 tainan_railway_archaeology_20sites.csv"
  },
  {
    id: "TN06",
    name: "墓葬及磚砌遺構",
    subtitle: "靜默的告白",
    era_group: "清代",
    era_display: "清代",
    year_label: "清領時期",
    year_start: 1683,
    year_end: 1895,
    era_order: 2,
    zone_order: 2,
    lat: 23.000498,
    lng: 120.214229,
    display_lat: 23.00043,
    display_lng: 120.214395,
    shared_coord_with: "TN05",
    location_hint: "臺南車站北側、前鋒路側鐵路沿線",
    category: "墓葬遺構",
    depth_m: null,
    photo: "",
    photo_after: "",
    compare_labels: null,
    gallery: [],
    description:
      "位於清代府城大北門外，非規矩嚴整的官方墓葬，而是平民與家庭安葬親人的長眠之地，呈現錯落交疊的墓塚格局。",
    features_artifacts:
      "出土「三合土槨」殘痕（木棺外層以石灰、黏土、砂石構築的套棺保護層，具防潮加固作用）；埋葬成年男女、青年與孩童遺骸，骨骼留下體力勞動與日常痕跡；周邊隨葬品含銅錢、銅鈴、玉環、銅戒。",
    historical_refs: "",
    research_note: "與 TN05 磚砌水井遺構共用參考座標，地圖標記已微量錯開，卡片保留原始經緯度。",
    credit: "整理自 tainan_railway_archaeology_20sites.csv"
  },
  {
    id: "TN07",
    name: "站體先期探勘第二階段",
    subtitle: "歷史的寶藏盒",
    era_group: "待查證",
    era_display: "待查證",
    year_label: "史前時期（尚待查證）",
    year_start: -1000,
    year_end: 1900,
    era_order: 6,
    zone_order: 2,
    lat: 23.000084,
    lng: 120.21411,
    display_lat: 23.00015,
    display_lng: 120.21394,
    shared_coord_with: "TN09",
    location_hint: "臺南車站北側、前鋒路側鐵路沿線北段",
    category: "生活/宅園",
    depth_m: null,
    photo: "",
    photo_after: "",
    compare_labels: null,
    gallery: [],
    description:
      "發現多處呈帶狀分布的「灰坑」（古人傾倒破損器皿、食物殘渣等生活廢棄物的坑穴，長期堆積分解後土壤呈暗灰黑色）。",
    features_artifacts: "多處呈帶狀分布之灰坑。",
    historical_refs: "",
    research_note:
      "時期尚待查證：特展展板內文提及清代灰坑、鐵道局簡報載為清代～日據，然同展板照片圖說箭頭標註為「史前灰坑」，本資料庫忠於 CSV 歸為「待查證」。另與 TN09 共用參考座標，地圖標記已微量錯開。",
    credit: "整理自 tainan_railway_archaeology_20sites.csv"
  },
  {
    id: "TN08",
    name: "軍械集叢",
    subtitle: "烽火的記憶",
    era_group: "待查證",
    era_display: "待查證",
    year_label: "清代晚期（未確認）",
    year_start: 1850,
    year_end: 1895,
    era_order: 6,
    zone_order: 1,
    lat: 23.001289,
    lng: 120.214141,
    display_lat: 23.00122,
    display_lng: 120.21431,
    shared_coord_with: "",
    location_hint: "臺南車站後站及小東路南側",
    category: "軍事防禦",
    depth_m: null,
    photo: "images/tn08-weapon-cluster.jpg",
    photo_after: "images/tn08-weapons-sorted.jpg",
    compare_labels: ["出土鏽塊現場", "拆解整理後槍管"],
    gallery: [
      {
        src: "images/tn08-weapon-cluster.jpg",
        caption: "剛出土之武器鏽塊與密集砲彈群現場",
        credit: "臺南市文化資產管理處／臺南市文化局"
      },
      {
        src: "images/tn08-weapons-sorted.jpg",
        caption: "拆解整理後之槍管／火槍與刀械鐵件",
        credit: "臺南市文化資產管理處"
      },
      {
        src: "images/tn08-cannons.webp",
        caption: "待整理之出土大型與小型火砲砲管（共計 28 支）",
        credit: "臺南市文化局"
      },
      {
        src: "images/tn08-helmet.webp",
        caption: "剛出土之鐵製軍盔（頭盔）遺物",
        credit: "臺南市文化局"
      },
      {
        src: "images/tn08-cannonball-clean.jpg",
        caption: "除鏽清理後之鐵質彈丸／砲彈（附 5 cm 比例尺）",
        credit: "臺南市文化資產管理處"
      }
    ],
    description:
      "大批兵器密集堆積，未見日常器物，因氧化與泥土結成巨大鏽塊。明代晚期至清代前裝兵器外型相似且鏽蝕嚴重，歸屬未定。",
    features_artifacts:
      "拆解整理出砲管 28 支（大型 8 支、小型 20 支）、砲彈／鐵質彈丸超過 2,000 顆、槍管／火槍 30 支，另有頭盔（軍盔）、疑似刀刃／刀械鐵件與除鏽後待辨識不明鐵器；未見日常器物。",
    historical_refs:
      "沈葆楨〈報明臺郡城工完竣片〉（清光緒元年，1875 年）：「又臺地向無軍裝火藥局，上年辦理防務購買洋礮、洋槍以及軍火器械等項，必須慎為存儲，方不虛麋；因於小東門內擇出空地，委員同洋匠按照洋式起造火藥局一所」（1874 年興建、1875 年報竣）。另據 1875 年《臺灣府城全圖》套繪衛星影像標註出土地點，推測火藥庫即火藥局、軍械或運至大北門附近暫存。",
    research_note:
      "歸屬尚待查證，目前研究主要提出「清代官方火藥局軍事部署」與「反清勢力秘密武力」兩種假說。另與 TN03 實測位置極近，地圖標記已微量錯開。",
    credit: "主資料：tainan_railway_archaeology_20sites.csv；影像：臺南市文化局、臺南市文化資產管理處"
  },
  {
    id: "TN09",
    name: "站體先期探勘第一階段",
    subtitle: "歷史的寶藏盒",
    era_group: "待查證",
    era_display: "待查證",
    year_label: "史前時期（尚待查證）",
    year_start: -1000,
    year_end: 1900,
    era_order: 6,
    zone_order: 2,
    lat: 23.000084,
    lng: 120.21411,
    display_lat: 23.000018,
    display_lng: 120.21428,
    shared_coord_with: "TN07",
    location_hint: "臺南車站北側、前鋒路側鐵路沿線",
    category: "生活/宅園",
    depth_m: null,
    photo: "",
    photo_after: "",
    compare_labels: null,
    gallery: [],
    description:
      "發現多處呈帶狀分布的「灰坑」（古人傾倒破損器皿、食物殘渣等生活廢棄物的坑穴，長期堆積分解後土壤呈暗灰黑色）。",
    features_artifacts: "多處呈帶狀分布之灰坑。",
    historical_refs: "",
    research_note:
      "時期尚待查證：特展展板內文提及清代灰坑、鐵道局簡報載為清代～日據，然同展板照片圖說箭頭標註為「史前灰坑」，本資料庫忠於 CSV 歸為「待查證」。另與 TN07 共用參考座標，地圖標記已微量錯開。",
    credit: "整理自 tainan_railway_archaeology_20sites.csv"
  },
  {
    id: "TN10",
    name: "機關維修車庫",
    subtitle: "巨獸的診斷室",
    era_group: "日治",
    era_display: "日治",
    year_label: "日治初期興建，1930 年代退役",
    year_start: 1900,
    year_end: 1933,
    era_order: 3,
    zone_order: 3,
    lat: 22.995883,
    lng: 120.212924,
    display_lat: 22.99586,
    display_lng: 120.21285,
    shared_coord_with: "",
    location_hint: "臺南車站站區、前鋒路側",
    category: "鐵道交通",
    depth_m: null,
    photo: "images/tn10-depot-wide.jpg",
    photo_after: "images/tn10-depot-pit.jpg",
    compare_labels: ["站區全區俯拍", "檢修溝磚砌特寫"],
    gallery: [
      {
        src: "images/tn10-depot-wide.jpg",
        caption: "臺南車站旁機關維修車庫全區俯拍與鐵道相對位置",
        credit: "臺南式"
      },
      {
        src: "images/tn10-depot-pit.jpg",
        caption: "日治初期機關車庫地基與磚砌檢修溝特寫（2022 攝）",
        credit: "時光土場"
      },
      {
        src: "images/tn10-depot-site.jpg",
        caption: "臺南車站區發掘現場與車庫構件整理情形",
        credit: "自由時報（王俊忠攝）"
      }
    ],
    description:
      "日治初期臺南車站「第一代的動力與維修心臟」，原配合南轉車臺運作，火車頭完成轉向後直接駛入檢修。1930 年代鐵路雙線化調整軌道後，南轉車臺退出功能，機關庫因失去軌道連通隨之退役，大型維修轉移至高雄，北側轉以給水、給煤日常整備為主。",
    features_artifacts: "占地 179 坪；出土檢修溝（技師站立於溝槽內從下方檢修與保養火車底盤）。",
    historical_refs: "",
    research_note: "",
    credit: "主資料：tainan_railway_archaeology_20sites.csv；影像：臺南式、時光土場、自由時報"
  },
  {
    id: "TN11",
    name: "南轉車臺遺構",
    subtitle: "調度的殘影",
    era_group: "日治",
    era_display: "日治",
    year_label: "日治初期興建，1930 年代退役",
    year_start: 1900,
    year_end: 1933,
    era_order: 3,
    zone_order: 3,
    lat: 22.9959,
    lng: 120.21318,
    display_lat: 22.99593,
    display_lng: 120.21326,
    shared_coord_with: "",
    location_hint: "臺南車站站區、前鋒路側",
    category: "鐵道交通",
    depth_m: null,
    photo: "images/tn11-south-turntable.jpg",
    photo_after: "",
    compare_labels: null,
    gallery: [
      {
        src: "images/tn11-south-turntable.jpg",
        caption: "臺南車站南轉車臺遺構出土現況，呈約三分之一圓弧輪廓",
        credit: "臺南市文化資產管理處"
      }
    ],
    description:
      "縱貫線通車初期興建的火車頭轉向設施，原搭配機關維修車庫使用。隨運量增加、蒸汽火車頭大型化及單線走向雙線化調整空間配置，約於 1933 年前後退場，改於北側興建規模更大的北轉車臺。",
    features_artifacts: "出土時僅殘存約三分之一輪廓。",
    historical_refs: "文史研究者指出臺南車站南側轉車臺為臺灣第 1 代轉車臺，同規格轉車臺全臺僅存此處。",
    research_note: "",
    credit: "主資料：tainan_railway_archaeology_20sites.csv；影像：臺南市文化資產管理處（自由時報）"
  },
  {
    id: "TN12",
    name: "清代墓塋磚砌遺構",
    subtitle: "歲歲年年的終點",
    era_group: "清代",
    era_display: "清代",
    year_label: "清領時期",
    year_start: 1683,
    year_end: 1895,
    era_order: 2,
    zone_order: 3,
    lat: 22.994222,
    lng: 120.212639,
    display_lat: 22.994222,
    display_lng: 120.212639,
    shared_coord_with: "",
    location_hint: "臺南車站南側、民族路附近鐵路沿線",
    category: "墓葬遺構",
    depth_m: null,
    photo: "",
    photo_after: "",
    compare_labels: null,
    gallery: [],
    description:
      "位於緩坡上，呈現較完整而講究的墓葬格局，不僅是安葬先人的地點，也是具備完整祭祀功能的墓園空間（為本案 20 處中唯一明確具磚砌曲手、墓埕與圓形金爐完整格局的清代墓園）。",
    features_artifacts:
      "出土曲手（一般指傳統漢人墓塚兩側向外彎折護牆）、墓埕（墓前平坦祭拜空間）等弧形磚砌結構，以及一座少見的圓形磚砌金爐。",
    historical_refs: "",
    research_note: "",
    credit: "整理自 tainan_railway_archaeology_20sites.csv"
  },
  {
    id: "TN13",
    name: "新樓醫院前糖業聚落遺構",
    subtitle: "被凝固的甜度",
    era_group: "清代",
    era_display: "清代",
    year_label: "清領時期",
    year_start: 1750,
    year_end: 1895,
    era_order: 2,
    zone_order: 4,
    lat: 22.989932,
    lng: 120.212201,
    display_lat: 22.99000,
    display_lng: 120.21203,
    shared_coord_with: "TN14",
    location_hint: "東門路一帶、新樓醫院周邊與清代「祝三多境」附近鐵路沿線",
    category: "產業/製糖",
    depth_m: null,
    photo: "images/tn13-sugar-roadbed.jpg",
    photo_after: "images/tn13-1875-overlay.jpg",
    compare_labels: ["夯實古道路基剖面", "1875古地圖與空拍對照"],
    gallery: [
      {
        src: "images/tn13-sugar-roadbed.jpg",
        caption: "厚約 2 公尺之糖漏碎塊、磚瓦與灰漿分層夯實古道路基剖面",
        credit: "臺南市文化資產管理處"
      },
      {
        src: "images/tn13-1875-overlay.jpg",
        caption: "1875 年《臺灣府城街道全圖》「祝三多境／牛車路」與空拍遺構對照",
        credit: "臺南市文化資產管理處"
      },
      {
        src: "images/tn13-sugar-mold-ref.jpg",
        caption: "參考文物：修復後之清代精煉白糖陶器「糖漏」完整器形",
        credit: "國立臺灣史前文化博物館南科考古館"
      },
      {
        src: "images/tn13-sugar-mill-pano.jpg",
        caption: "參考史料：城外製菜糖之臺灣傳統舊式糖廍全景老照",
        credit: "台灣糖業公司研究所"
      },
      {
        src: "images/tn13-sugar-mill-inside.jpg",
        caption: "參考史料：糖廍內部牛曳石車壓榨甘蔗歷史影像",
        credit: "台灣糖業公司研究所"
      },
      {
        src: "images/tn13-sugar-boiling.jpg",
        caption: "參考史料：傳統熬糖鍋（孔明鼎）煮煉蔗汁作業場景",
        credit: "台灣糖業公司研究所"
      }
    ],
    description:
      "古道路（牛車路）東西兩側以三合土為界，路基以糖漏碎塊、瓷器與磚瓦殘片等分層夯實厚達約 2 公尺。當時城外糖廍製成菜糖後送入府城糖間，以糖漏搭配漏罐經「行水→壓泥→倒漏→分餅」精煉為白糖。",
    features_artifacts:
      "出土 15 件糖漏整齊排成一列、綿延逾 5 公尺；厚達約 2 公尺之分層夯實古道路基（糖漏碎塊、瓷器磚瓦、灰漿、三合土面）。周邊另出土「張家古井」等多處磚砌水井（腰子磚、梯形弧形磚疊砌，部分深達 10 公尺，有些井底以牛車木輪墊底）。",
    historical_refs:
      "《臺灣采訪冊》（清代）：「凡白糖行碾碎及舊污泥多遺棄其間」（另載道光年間夏日大東門鄰近道路空地曾「煙氣蒸騰」）；出土清代墓碑紀年（道光十六年／1836 年）；1875 年《臺灣府城街道全圖》標示「牛車路」、「祝三多境」、「大人廟」、「彌陀寺」、「龍泉井」、「崙仔頂」、「土地」等地標。",
    research_note: "與 TN14 三合土牆共用參考座標，地圖標記已微量錯開，卡片保留原始經緯度。",
    credit: "主資料：tainan_railway_archaeology_20sites.csv；影像：臺南市文化資產管理處、南科考古館、台灣糖業公司研究所"
  },
  {
    id: "TN14",
    name: "三合土牆",
    subtitle: "被凝固的甜度",
    era_group: "清代",
    era_display: "清代",
    year_label: "清領時期",
    year_start: 1750,
    year_end: 1895,
    era_order: 2,
    zone_order: 4,
    lat: 22.989932,
    lng: 120.212201,
    display_lat: 22.989865,
    display_lng: 120.21237,
    shared_coord_with: "TN13",
    location_hint: "新樓醫院周邊、鐵路沿線",
    category: "產業/製糖",
    depth_m: null,
    photo: "images/tn14-sanhetu-wall.jpg",
    photo_after: "images/tn14-aerial.jpg",
    compare_labels: ["大型三合土牆基", "遺構全區空拍"],
    gallery: [
      {
        src: "images/tn14-sanhetu-wall.jpg",
        caption: "新樓醫院周邊出土之大型三合土牆基遺構",
        credit: "臺南市文化資產管理處"
      },
      {
        src: "images/tn14-aerial.jpg",
        caption: "古道路東西兩側三合土界牆全區空拍視角",
        credit: "臺南市文化資產管理處"
      }
    ],
    description:
      "出土大型三合土牆與厚實牆基，推測可能用於區隔糖間與外部道路，或與製糖過程中的排水設施有關，真正用途仍待研究；牆體外側另見厚達約 2 公尺、歷經多次修整的古道（牛車路）地層。",
    features_artifacts: "大型三合土牆基；對照新聞稿顯示古道路東西兩側皆以三合土結構作為邊界。",
    historical_refs:
      "清代《臺灣采訪冊》、道光十六年（1836 年）墓碑紀年與 1875 年《臺灣府城街道全圖》「牛車路／祝三多境」脈絡。",
    research_note: "與 TN13 新樓醫院前糖業聚落遺構共用參考座標，地圖標記已微量錯開，卡片保留原始經緯度。",
    credit: "主資料：tainan_railway_archaeology_20sites.csv；影像：臺南市文化資產管理處新聞稿（2025/10/30）"
  },
  {
    id: "TN15",
    name: "近東門路磚砌遺構",
    subtitle: "跨越兩百年的空間接力賽",
    era_group: "跨時代",
    era_display: "跨時代",
    year_label: "清代晚期至戰後（錦祥記糖間→固園洋樓庭園→1978 拆除）",
    year_start: 1890,
    year_end: 1978,
    era_order: 5,
    zone_order: 4,
    lat: 22.987311,
    lng: 120.213239,
    display_lat: 22.98739,
    display_lng: 120.21306,
    shared_coord_with: "TN16",
    location_hint: "東門路附近、鐵路沿線",
    category: "生活/宅園",
    depth_m: null,
    photo: "images/tn15-guyuan-1953.jpg",
    photo_after: "images/tn15-guyuan-3d.jpg",
    compare_labels: ["固園洋樓老照（1953）", "3D 模擬復原圖"],
    gallery: [
      {
        src: "images/tn15-guyuan-1953.jpg",
        caption: "1953 年固園黃溪泉洋樓前家族合影老照",
        credit: "黃天橫先生提供"
      },
      {
        src: "images/tn15-guyuan-3d.jpg",
        caption: "固園洋樓 3D 電腦模擬復原圖（同視角對照）",
        credit: "黃天橫先生提供"
      },
      {
        src: "images/tn15-guyuan-1937.png",
        caption: "1937 年固園洋樓剛落成時之東門路街景外觀",
        credit: "黃天橫先生提供"
      },
      {
        src: "images/tn15-guyuan-plan.jpg",
        caption: "固園前院洋樓、後院錦鯉池、大土池與小南門城牆手繪平面圖",
        credit: "莊黃家族文獻"
      }
    ],
    description:
      "俗稱「固園」遺構，為臺南望族黃欣、黃溪泉兄弟所建私人宅邸園林。1900 年前黃家在此經營「錦祥記」糖間；1900 年鐵道興建穿越縮減用地；1907–1908 年府中街住家遭市區改正徵收後遷入；1913–1937 年改建洋樓、日式住宅與庭園成為藝文交流場所；1945 年遭臺南大空襲毀損木造日本厝並波及兩側洋樓，戰後修復；1978 年轉售拆除改建大樓、道路與停車場。",
    features_artifacts: "磚砌結構上下交疊，呈現老宅歷經多次改建的層位痕跡。",
    historical_refs:
      "日治地址為「東門町二丁目九十五番地」（戰後改編東門路 58、60 號，清代祝三多街一帶）。據《固園黃家：黃天橫先生訪談錄》與家族史記載，前庭堆土丘置硓𥑮石，先後落成黃欣洋樓（1921）與黃溪泉洋樓（1937），後院設有錦鯉池直抵小南門城牆，為南社詩人與臺南仕紳常聚之地。",
    research_note: "與 TN16 近府東街糖漏密集堆積共用參考座標，地圖標記已微量錯開，卡片保留原始經緯度。",
    credit: "主資料：tainan_railway_archaeology_20sites.csv；影像：黃天橫先生提供、莊黃家族文獻"
  },
  {
    id: "TN16",
    name: "近府東街糖漏密集堆積",
    subtitle: "產業的遺留",
    era_group: "清代",
    era_display: "清代",
    year_label: "清領時期",
    year_start: 1750,
    year_end: 1895,
    era_order: 2,
    zone_order: 4,
    lat: 22.987311,
    lng: 120.213239,
    display_lat: 22.98727,
    display_lng: 120.21343,
    shared_coord_with: "TN15",
    location_hint: "府東街附近、鐵路沿線",
    category: "產業/製糖",
    depth_m: null,
    photo: "images/tn16-sugar-molds.jpg",
    photo_after: "images/tn13-sugar-mold-ref.jpg",
    compare_labels: ["糖漏出土現場", "完整修復糖漏器形"],
    gallery: [
      {
        src: "images/tn16-sugar-molds.jpg",
        caption: "清代糖間糖漏與煉糖硬陶殘片出土現場",
        credit: "自由時報（王俊忠攝）"
      },
      {
        src: "images/tn13-sugar-mold-ref.jpg",
        caption: "參考文物：完整修復之清代漏斗狀製糖陶器「糖漏」",
        credit: "國立臺灣史前文化博物館南科考古館"
      }
    ],
    description:
      "地底自然凹地中密集堆積大量煉糖硬陶殘片（疑似糖漏等製糖器具），推測為破損後集中棄置、經年累積形成厚實堆積層，反映清領時期製糖活動興衰。這批糖漏可能來自「錦祥記」糖間，也可能包含周邊糖業活動所棄置的器具。",
    features_artifacts:
      "密集堆積之煉糖硬陶殘片（含口沿殘片、器身殘片、疑似糖漏底部殘片與殘片）；考古學者主要依口沿形狀、器身弧度、陶質、厚度與器形特徵辨識。",
    historical_refs: "",
    research_note: "與 TN15 近東門路磚砌遺構共用參考座標，地圖標記已微量錯開，卡片保留原始經緯度。",
    credit: "主資料：tainan_railway_archaeology_20sites.csv；影像：自由時報（王俊忠攝）、南科考古館"
  },
  {
    id: "TN17",
    name: "近光華街府城城垣遺構",
    subtitle: "另一段邊際線",
    era_group: "清代",
    era_display: "清代",
    year_label: "清領時期（推測清乾隆年間）",
    year_start: 1788,
    year_end: 1791,
    era_order: 2,
    zone_order: 4,
    lat: 22.98687,
    lng: 120.213212,
    display_lat: 22.98695,
    display_lng: 120.21338,
    shared_coord_with: "",
    location_hint: "光華街附近、鐵路沿線",
    category: "軍事防禦",
    depth_m: null,
    photo: "",
    photo_after: "",
    compare_labels: null,
    gallery: [],
    description:
      "比對歷史文獻與地理位置推測為清乾隆年間修築之府城城牆南段，清楚勾勒昔日府城防禦邊界。",
    features_artifacts: "緊密土層與三合土城牆根基，材料融合黏土、石灰與蚵殼灰。",
    historical_refs: "",
    research_note: "與 TN18、TN20 鄰近光華街／樹林街一帶，地圖標記已微量錯開以利辨識點選。",
    credit: "整理自 tainan_railway_archaeology_20sites.csv"
  },
  {
    id: "TN18",
    name: "五分車南北橋墩磚砌遺構",
    subtitle: "撐起時代的立柱",
    era_group: "戰後",
    era_display: "戰後",
    year_label: "戰後初期（1948 年臺糖鋪設）",
    year_start: 1948,
    year_end: 1972,
    era_order: 4,
    zone_order: 4,
    lat: 22.986826,
    lng: 120.213154,
    display_lat: 22.98681,
    display_lng: 120.21296,
    shared_coord_with: "",
    location_hint: "光華街附近、鐵路沿線",
    category: "鐵道交通",
    depth_m: null,
    photo: "images/tn18-sugar-rail-tainan.jpg",
    photo_after: "images/tn18-sugar-rail-guanmiao.jpg",
    compare_labels: ["糖廠－臺南新站（經光華街）", "糖廠－關廟線全圖"],
    gallery: [
      {
        src: "images/tn18-sugar-rail-tainan.jpg",
        caption: "臺糖小火車糖廠至臺南新站路線圖（標示光華街交會點）",
        credit: "台糖子弟聯誼會參考資料"
      },
      {
        src: "images/tn18-sugar-rail-guanmiao.jpg",
        caption: "臺糖小火車關廟線（車路墘糖廠至關廟）路線示意圖",
        credit: "台糖子弟聯誼會參考資料"
      },
      {
        src: "images/tn18-rende-route.jpg",
        caption: "仁德糖廠（原車路墘糖廠）糖業鐵道路線圖",
        credit: "糖業鐵道參考圖資"
      },
      {
        src: "images/tn18-cheluqian-map.jpg",
        caption: "總爺區各糖廠鐵道佈置總圖（車路墘段）",
        credit: "糖業鐵道歷史圖資"
      }
    ],
    description:
      "臺糖於 1948 年應地方需求鋪設，以高架橋跨越光華街，形成「五分車走橋上、車輛行人走橋下」互不干擾的通行方式。除運送物資外，亦承載仁德、關廟一帶居民進城通勤、採買與辦事的城鄉生活軌跡。",
    features_artifacts: "五分車南北兩側磚砌橋墩遺構。",
    historical_refs:
      "臺糖車路墘糖廠（今仁德糖廠）經營之關廟線五分車（軌距 76.2 公分、全長約 17.2 公里），1948 年 10 月通車至東門站，1954 年 6 月延伸至臺南新站，並於光華街（現樹林街）附近與臺鐵縱貫線並行交會，1972 年 8 月停運。",
    research_note: "與 TN17、TN20 鄰近光華街／樹林街一帶，地圖標記已微量錯開以利辨識點選。",
    credit: "主資料：tainan_railway_archaeology_20sites.csv；路線圖：台糖子弟聯誼會與糖業鐵道參考圖資"
  },
  {
    id: "TN19",
    name: "磚砌涵洞遺構",
    subtitle: "地下血管的演進",
    era_group: "日治",
    era_display: "日治",
    year_label: "日治初期",
    year_start: 1900,
    year_end: 1920,
    era_order: 3,
    zone_order: 4,
    lat: 22.980364,
    lng: 120.215185,
    display_lat: 22.980364,
    display_lng: 120.215185,
    shared_coord_with: "",
    location_hint: "崇明三街附近、鐵路沿線",
    category: "水利/排水",
    depth_m: null,
    photo: "images/tn19-culvert-1.jpg",
    photo_after: "images/tn19-culvert-2.jpg",
    compare_labels: ["出土原貌", "清整與結構支撐"],
    gallery: [
      {
        src: "images/tn19-culvert-1.jpg",
        caption: "日治初期紅磚拱形排水涵洞初出土原貌（附比例尺）",
        credit: "中時新聞網"
      },
      {
        src: "images/tn19-culvert-2.jpg",
        caption: "涵洞完全清出後之拱券結構與內部鋼構支撐保護",
        credit: "中時新聞網"
      }
    ],
    description:
      "日治初期興建的紅磚拱形排水涵洞，讓原有水流自鐵路下方通過，維持「車走上面、水走下面」互不干擾的排水工程。疊圖觀察到竹溪經過崇明三街一帶，與先前文獻提及的「崇明三街磚砌涵洞」互相呼應。",
    features_artifacts: "保存完整之紅磚拱形排水涵洞；展板載明內部高約 3.57 公尺、寬約 2.4 公尺。",
    historical_refs: "歷史地圖疊合竹溪流域經崇明三街一帶之水道脈絡。",
    research_note: "",
    credit: "主資料：tainan_railway_archaeology_20sites.csv；影像：中時新聞網"
  },
  {
    id: "TN20",
    name: "樹林街墓葬現象",
    subtitle: "歲月的對白",
    era_group: "清代",
    era_display: "1904年前",
    year_label: "早於 1904 年地圖標示前",
    year_start: 1750,
    year_end: 1904,
    era_order: 2,
    zone_order: 4,
    lat: 22.98663,
    lng: 120.213265,
    display_lat: 22.98653,
    display_lng: 120.21335,
    shared_coord_with: "",
    location_hint: "樹林街附近、鐵路沿線",
    category: "墓葬遺構",
    depth_m: null,
    photo: "",
    photo_after: "",
    compare_labels: null,
    gallery: [],
    description:
      "早在 1904 年地圖標示以前此處已形成墓葬區；補查兩期日治地圖發現土地利用由 1904 年「墓地」轉變為 1921～1928 年「荒地」，呈現舊墓區在都市擴張前淡出地表的變化。",
    features_artifacts:
      "受發掘範圍限制僅出土骨盆以下部位；依骨骼位置推測可能仰身下葬、頭朝南方；無法判定性別，依骨骼生長情形判斷至少已滿 18 歲。",
    historical_refs:
      "對照 1904 年《臺灣堡圖》（標示墓地）與 1921～1928 年地形圖（轉變為荒地），見證南門外地景變遷。",
    research_note: "CSV 原始時期標記為「1904年前」，地圖篩選歸併於「清代」以便檢索，並保留原始標籤顯示。",
    credit: "整理自 tainan_railway_archaeology_20sites.csv"
  }
];

/**
 * 南鐵地下化廊道示意軸線（GeoJSON）
 * 依 20 處實測遺構沿線經緯度順接臺南鐵路地下化南北廊道（全長約 8.23 公里，綠園道約 6 公里）
 */
window.RAIL_ROUTE_GEOJSON = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: {
        name: "臺南鐵路地下化歷史廊道（綠園道沿線）",
        length_km: 8.23,
        greenway_km: 6.15,
        note: "串聯聖功女中（TN01）至崇明三街（TN19）20 處實測遺構之南北鐵道軸線"
      },
      geometry: {
        type: "LineString",
        coordinates: [
          [120.2248, 23.0206],
          [120.222949, 23.017294], // TN01 聖功女中遺址
          [120.2194, 23.0112],
          [120.2165, 23.0064],
          [120.214231, 23.002801], // TN02 小東路北側
          [120.214108, 23.001296], // TN03/TN08 小東路南側
          [120.21407, 23.000905],  // TN04 北轉車臺
          [120.214229, 23.000498], // TN05/TN06 水井與墓葬
          [120.21411, 23.000084],  // TN07/TN09 站體先期探勘
          [120.21305, 22.99589],   // TN10/TN11 機關維修車庫與南轉車臺
          [120.212639, 22.994222], // TN12 清代墓塋
          [120.212201, 22.989932], // TN13/TN14 新樓醫院前糖業聚落
          [120.213239, 22.987311], // TN15/TN16 固園與糖漏堆積
          [120.213183, 22.986848], // TN17/TN18 光華街城垣與五分車橋墩
          [120.213265, 22.98663],  // TN20 樹林街墓葬
          [120.215185, 22.980364], // TN19 磚砌涵洞
          [120.2173, 22.9742],
          [120.2192, 22.9685]
        ]
      }
    }
  ]
};
