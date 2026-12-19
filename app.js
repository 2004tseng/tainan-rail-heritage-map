/**
 * 下一站，府城：南鐵地下化歷史遺構互動時序地圖 — 主應用程式邏輯
 * 純前端 Vanilla JS，相容本機雙擊 (file://) 與 GitHub Pages 靜態託管。
 */
(function () {
  "use strict";

  // =========================================================================
  // 1. 常數與視覺編碼定義
  // =========================================================================
  const SITES = Array.isArray(window.SITES_DATA) ? window.SITES_DATA : [];
  const ERA_TICKS = Array.isArray(window.ERA_TICKS)
    ? window.ERA_TICKS
    : [
        { order: 1, label: "史前", eraGroup: "史前" },
        { order: 2, label: "清代", eraGroup: "清代" },
        { order: 3, label: "日治", eraGroup: "日治" },
        { order: 4, label: "戰後", eraGroup: "戰後" },
        { order: 5, label: "跨時代", eraGroup: "跨時代" },
        { order: 6, label: "待查證", eraGroup: "待查證" }
      ];

  const CORRIDOR_ZONES = Array.isArray(window.CORRIDOR_ZONES)
    ? window.CORRIDOR_ZONES
    : [
        { order: 1, label: "北段・聖功至小東" },
        { order: 2, label: "車站北側・前鋒路沿線" },
        { order: 3, label: "車站區・民族路一帶" },
        { order: 4, label: "南段・東門至崇明三街" }
      ];

  const ERA_COLORS = {
    史前: "#C96A3B",   // 陶土橘
    清代: "#A63D33",   // 城磚紅（含 1904年前）
    日治: "#2E6F7E",   // 鐵道青
    戰後: "#5C6670",   // 石板灰
    跨時代: "#7A5A8C", // 層疊紫
    待查證: "#9E7B3B"  // 考古赭
  };

  const CATEGORIES = [
    "史前遺址",
    "軍事防禦",
    "產業/製糖",
    "鐵道交通",
    "生活/宅園",
    "墓葬遺構",
    "水利/排水"
  ];

  const BASE_LAYERS = {
    NLSC_GRAY: {
      name: "臺灣通用電子地圖（灰階）",
      url: "https://wmts.nlsc.gov.tw/wmts/EMAP01/default/GoogleMapsCompatible/{z}/{y}/{x}",
      maxNativeZoom: 18,
      attribution: '&copy; <a href="https://maps.nlsc.gov.tw/" target="_blank" rel="noopener">內政部國土測繪中心</a>'
    },
    NLSC_COLOR: {
      name: "臺灣通用電子地圖（標準）",
      url: "https://wmts.nlsc.gov.tw/wmts/EMAP/default/GoogleMapsCompatible/{z}/{y}/{x}",
      maxNativeZoom: 18,
      attribution: '&copy; <a href="https://maps.nlsc.gov.tw/" target="_blank" rel="noopener">內政部國土測繪中心</a>'
    },
    OSM: {
      name: "OpenStreetMap 標準底圖",
      url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      maxNativeZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
    },
    CARTO_LIGHT: {
      name: "CartoDB Positron（極簡淺灰）",
      url: "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
      subdomains: "abcd",
      maxNativeZoom: 19,
      attribution: "&copy; OpenStreetMap &copy; CARTO"
    }
  };

  // 中研院臺灣百年歷史地圖官方 RESTful WMTS ResourceURL（經 GetCapabilities 實測）
  const HISTORICAL_LAYERS = {
    JM20K_1904: {
      name: "1904 日治臺灣堡圖（明治版）",
      url: "https://gis.sinica.edu.tw/tileserver/file-exists.php?img=JM20K_1904-jpg-{z}-{x}-{y}",
      maxNativeZoom: 17,
      attribution: "&copy; 中央研究院 GIS 中心（1904 臺灣堡圖）"
    },
    Tainan_1935: {
      name: "1935 臺南市街圖（日治昭和版）",
      url: "https://gis.sinica.edu.tw/tainan/file-exists.php?img=Tainan_1935-png-{z}-{x}-{y}",
      maxNativeZoom: 17,
      attribution: "&copy; 中央研究院 GIS 中心（1935 臺南市街圖）"
    },
    JM25K_1921: {
      name: "1921 日治二萬五千分之一地形圖（大正版）",
      url: "https://gis.sinica.edu.tw/tileserver/file-exists.php?img=JM25K_1921-jpg-{z}-{x}-{y}",
      maxNativeZoom: 16,
      attribution: "&copy; 中央研究院 GIS 中心（1921 臺灣地形圖）"
    },
    Tainan_10K_1959: {
      name: "1959 臺南市街圖（戰後版）",
      url: "https://gis.sinica.edu.tw/tainan/file-exists.php?img=Tainan_10K_1959-png-{z}-{x}-{y}",
      maxNativeZoom: 17,
      attribution: "&copy; 中央研究院 GIS 中心（1959 臺南市街圖）"
    }
  };

  const DEFAULT_VIEW = { center: [22.9965, 120.2145], zoom: 14 };

  // =========================================================================
  // 2. 應用程式狀態
  // =========================================================================
  const state = {
    eraPill: "ALL",              // "ALL" | "史前" | "清代" | "日治" | "戰後" | "跨時代" | "待查證"
    timelineActive: false,       // false = 全部顯示；true = 套用時間軸刻度
    timeMode: "cumulative",      // "cumulative" | "single"
    orderMode: "era",            // "era" | "zone"
    timelineIndex: ERA_TICKS.length - 1,
    isPlaying: false,
    playTimer: null,

    selectedCategories: new Set(CATEGORIES),
    searchQuery: "",

    sortKey: "id",
    sortDir: "asc",

    selectedSiteId: null,
    selectedPhotoIdx: 0,
    visibleSites: [],

    // 燈箱狀態
    lightboxGallery: [],
    lightboxIndex: 0,
    lightboxCanCompare: false,
    lightboxMode: "gallery",     // "gallery" | "compare"

    // 圖層狀態
    baseLayerKey: "NLSC_GRAY",
    showCorridor: true,
    showCityWall: true,
    histEnabled: false,
    histLayerKey: "JM20K_1904",
    histMode: "overlay",         // "overlay" | "swipe"
    histOpacity: 0.75,
    wmtsTileErrors: 0,
    wmtsTileLoads: 0,
    wmtsWarned: false,

    // StoryMap 導覽狀態
    storyActive: false,
    storySites: [],
    storyIndex: 0,
    storyAutoPlay: false,
    storyTimer: null
  };

  // =========================================================================
  // 3. DOM 參照
  // =========================================================================
  const dom = {
    app: document.getElementById("app"),
    eraPills: Array.from(document.querySelectorAll(".era-pill")),
    btnStartStory: document.getElementById("btnStartStory"),
    btnToggleLayers: document.getElementById("btnToggleLayers"),
    btnToggleLegend: document.getElementById("btnToggleLegend"),
    btnToggleTable: document.getElementById("btnToggleTable"),
    siteCountBadge: document.getElementById("siteCountBadge"),

    mapToast: document.getElementById("mapToast"),
    mapToastText: document.getElementById("mapToastText"),
    btnCloseToast: document.getElementById("btnCloseToast"),

    legendPanel: document.getElementById("legendPanel"),
    layersPanel: document.getElementById("layersPanel"),
    categoryFilters: document.getElementById("categoryFilters"),
    btnResetFilters: document.getElementById("btnResetFilters"),

    selBaseLayer: document.getElementById("selBaseLayer"),
    chkRailCorridor: document.getElementById("chkRailCorridor"),
    chkCityWall: document.getElementById("chkCityWall"),
    chkHistMap: document.getElementById("chkHistMap"),
    histMapControls: document.getElementById("histMapControls"),
    selHistLayer: document.getElementById("selHistLayer"),
    btnModeOverlay: document.getElementById("btnModeOverlay"),
    btnModeSwipe: document.getElementById("btnModeSwipe"),
    opacityControlBox: document.getElementById("opacityControlBox"),
    rngHistOpacity: document.getElementById("rngHistOpacity"),
    lblHistOpacity: document.getElementById("lblHistOpacity"),
    swipeHintBox: document.getElementById("swipeHintBox"),
    wmtsStatusBox: document.getElementById("wmtsStatusBox"),

    storyBar: document.getElementById("storyBar"),
    storyProgress: document.getElementById("storyProgress"),
    storyStationName: document.getElementById("storyStationName"),
    storyProgressFill: document.getElementById("storyProgressFill"),
    btnStoryPrev: document.getElementById("btnStoryPrev"),
    btnStoryPlayPause: document.getElementById("btnStoryPlayPause"),
    btnStoryNext: document.getElementById("btnStoryNext"),
    btnStoryExit: document.getElementById("btnStoryExit"),

    detailDrawer: document.getElementById("detailDrawer"),
    btnCloseDetail: document.getElementById("btnCloseDetail"),
    detailIdBadge: document.getElementById("detailIdBadge"),
    detailEraBadge: document.getElementById("detailEraBadge"),
    detailCategoryBadge: document.getElementById("detailCategoryBadge"),
    detailTitle: document.getElementById("detailTitle"),
    detailSubtitle: document.getElementById("detailSubtitle"),
    detailYearLabel: document.getElementById("detailYearLabel"),
    btnOpenLightbox: document.getElementById("btnOpenLightbox"),
    detailPhoto: document.getElementById("detailPhoto"),
    detailPhotoBadge: document.getElementById("detailPhotoBadge"),
    detailGallery: document.getElementById("detailGallery"),
    detailPhotoCaption: document.getElementById("detailPhotoCaption"),
    detailCategory: document.getElementById("detailCategory"),
    detailEraText: document.getElementById("detailEraText"),
    detailLocationHint: document.getElementById("detailLocationHint"),
    detailDescription: document.getElementById("detailDescription"),
    detailFeaturesSection: document.getElementById("detailFeaturesSection"),
    detailFeatures: document.getElementById("detailFeatures"),
    detailRefsSection: document.getElementById("detailRefsSection"),
    detailRefs: document.getElementById("detailRefs"),
    detailNoteSection: document.getElementById("detailNoteSection"),
    detailNote: document.getElementById("detailNote"),
    detailDepthTag: document.getElementById("detailDepthTag"),
    stratigraphyContainer: document.getElementById("stratigraphyContainer"),
    detailCoords: document.getElementById("detailCoords"),
    detailCredit: document.getElementById("detailCredit"),

    timelineSlider: document.getElementById("timelineSlider"),
    timelineTicks: document.getElementById("timelineTicks"),
    timelineStatusText: document.getElementById("timelineStatusText"),
    btnTimelinePlay: document.getElementById("btnTimelinePlay"),
    iconPlay: document.getElementById("iconPlay"),
    iconPause: document.getElementById("iconPause"),
    lblTimelinePlay: document.getElementById("lblTimelinePlay"),
    btnModeCumulative: document.getElementById("btnModeCumulative"),
    btnModeSingle: document.getElementById("btnModeSingle"),
    btnOrderEra: document.getElementById("btnOrderEra"),
    btnOrderZone: document.getElementById("btnOrderZone"),

    tableDrawer: document.getElementById("tableDrawer"),
    tableResultCount: document.getElementById("tableResultCount"),
    tableSearchInput: document.getElementById("tableSearchInput"),
    btnExportCsv: document.getElementById("btnExportCsv"),
    btnCloseTable: document.getElementById("btnCloseTable"),
    sitesTableBody: document.getElementById("sitesTableBody"),
    sortHeaders: Array.from(document.querySelectorAll(".sites-table thead th[data-sort]")),

    lightbox: document.getElementById("lightbox"),
    lightboxTitle: document.getElementById("lightboxTitle"),
    lightboxSubtitle: document.getElementById("lightboxSubtitle"),
    lightboxModeSwitch: document.getElementById("lightboxModeSwitch"),
    btnLbGalleryMode: document.getElementById("btnLbGalleryMode"),
    btnLbCompareMode: document.getElementById("btnLbCompareMode"),
    lightboxSingle: document.getElementById("lightboxSingle"),
    lightboxSingleImg: document.getElementById("lightboxSingleImg"),
    btnLbPrev: document.getElementById("btnLbPrev"),
    btnLbNext: document.getElementById("btnLbNext"),
    lightboxThumbs: document.getElementById("lightboxThumbs"),
    lightboxCompare: document.getElementById("lightboxCompare"),
    lightboxBeforeImg: document.getElementById("lightboxBeforeImg"),
    lightboxAfterImg: document.getElementById("lightboxAfterImg"),
    compareLabelLeft: document.getElementById("compareLabelLeft"),
    compareLabelRight: document.getElementById("compareLabelRight"),
    compareRange: document.getElementById("compareRange"),
    lightboxCredit: document.getElementById("lightboxCredit"),
    btnCloseLightbox: document.getElementById("btnCloseLightbox")
  };

  // =========================================================================
  // 4. Leaflet 地圖與圖層初始化
  // =========================================================================
  const map = L.map("map", {
    center: DEFAULT_VIEW.center,
    zoom: DEFAULT_VIEW.zoom,
    minZoom: 11,
    maxZoom: 19,
    zoomControl: false
  });

  L.control.zoom({ position: "topleft" }).addTo(map);

  // 現代底圖、歷史地圖與捲簾實例
  let modernBaseLayer = null;
  let historicalLayer = null;
  let sideBySideControl = null;
  let customSwipeState = null;

  function setModernBaseLayer(layerKey) {
    const cfg = BASE_LAYERS[layerKey] || BASE_LAYERS.NLSC_GRAY;
    state.baseLayerKey = layerKey;
    if (dom.selBaseLayer) dom.selBaseLayer.value = layerKey;

    if (typeof removeSwipeControl === "function") {
      removeSwipeControl();
    }

    if (modernBaseLayer) {
      map.removeLayer(modernBaseLayer);
      modernBaseLayer = null;
    }

    let baseErrors = 0;
    let baseLoads = 0;
    let switchedFallback = false;

    const opts = {
      maxZoom: 19,
      maxNativeZoom: cfg.maxNativeZoom || 18,
      attribution: cfg.attribution
    };
    if (cfg.subdomains) opts.subdomains = cfg.subdomains;

    modernBaseLayer = L.tileLayer(cfg.url, opts);
    modernBaseLayer.on("tileload", () => {
      baseLoads += 1;
    });
    modernBaseLayer.on("tileerror", () => {
      baseErrors += 1;
      if (baseErrors >= 4 && baseLoads === 0 && !switchedFallback && layerKey !== "OSM") {
        switchedFallback = true;
        showToast(`「${cfg.name}」暫時無法連線，已自動切換為 OpenStreetMap 備援底圖。`, 6000);
        setModernBaseLayer("OSM");
      }
    });

    modernBaseLayer.addTo(map);
    modernBaseLayer.bringToBack();

    if (state.histEnabled) {
      applyHistoricalMap();
    }
  }

  // 南鐵地下化廊道軸線圖層（雙層線條呈現鐵道綠園道質感）
  const corridorGroup = L.layerGroup().addTo(map);
  if (window.RAIL_ROUTE_GEOJSON) {
    L.geoJSON(window.RAIL_ROUTE_GEOJSON, {
      style: {
        color: "#3F7A70",
        weight: 9,
        opacity: 0.24,
        lineCap: "round",
        lineJoin: "round"
      },
      interactive: false
    }).addTo(corridorGroup);

    L.geoJSON(window.RAIL_ROUTE_GEOJSON, {
      style: {
        color: "#2E6F7E",
        weight: 2.6,
        opacity: 0.85,
        dashArray: "7 6",
        lineCap: "round"
      },
      onEachFeature: function (feature, layer) {
        const props = feature.properties || {};
        layer.bindTooltip(
          `<strong>${escapeHtml(props.name || "南鐵地下化廊道")}</strong><span>${escapeHtml(props.note || "20 處實測遺構沿線軸線")}</span>`,
          { sticky: true, className: "heritage-tooltip" }
        );
      }
    }).addTo(corridorGroup);
  }

  // 清代臺灣府城城垣、外城牆、城門與砲臺獨立圖層（可由古今地圖面板開關）
  const cityWallGroup = L.layerGroup().addTo(map);
  if (window.CITY_WALL_GEOJSON) {
    // 1. 城牆底層柔光暈線（先繪製主城牆光暈）
    L.geoJSON(window.CITY_WALL_GEOJSON, {
      filter: (feature) =>
        feature.geometry &&
        feature.geometry.type === "LineString" &&
        feature.properties &&
        feature.properties.kind === "main_wall",
      style: {
        color: "#9E372D",
        weight: 8,
        opacity: 0.18,
        lineCap: "round",
        lineJoin: "round"
      },
      interactive: false
    }).addTo(cityWallGroup);

    // 2. 主城牆與外城牆線段
    L.geoJSON(window.CITY_WALL_GEOJSON, {
      filter: (feature) => feature.geometry && feature.geometry.type === "LineString",
      style: (feature) => {
        const isMain = feature.properties && feature.properties.kind === "main_wall";
        return isMain
          ? {
              color: "#9E372D",
              weight: 3,
              opacity: 0.86,
              lineCap: "round",
              lineJoin: "round"
            }
          : {
              color: "#A25B34",
              weight: 2.4,
              opacity: 0.82,
              dashArray: "6 5",
              lineCap: "round",
              lineJoin: "round"
            };
      },
      onEachFeature: (feature, layer) => {
        const props = feature.properties || {};
        const lenTxt = props.length_km ? `・全長約 ${props.length_km} 公里` : "";
        layer.bindTooltip(
          `<strong>${escapeHtml(props.name || "清代府城城牆")}</strong><span>${escapeHtml(props.category_label || "清代城垣")}${escapeHtml(lenTxt)}</span>`,
          { sticky: true, className: "heritage-tooltip" }
        );
      }
    }).addTo(cityWallGroup);

    // 3. 15 座城門與 2 座砲臺點位
    L.geoJSON(window.CITY_WALL_GEOJSON, {
      filter: (feature) => feature.geometry && feature.geometry.type === "Point",
      pointToLayer: (feature, latlng) => {
        const props = feature.properties || {};
        const kind = props.kind || "main_gate";
        const kindCls = kind === "fort" ? "is-fort" : kind === "outer_gate" ? "is-outer" : "is-main";
        const label = escapeHtml(props.short_name || props.name || "城門");
        const icon = L.divIcon({
          html: `
            <div class="city-gate-marker ${kindCls}">
              <span class="city-gate-diamond"></span>
              <span class="city-gate-label">${label}</span>
            </div>
          `,
          className: "city-gate-wrap",
          iconSize: [12, 12],
          iconAnchor: [6, 6]
        });
        const m = L.marker(latlng, { icon, zIndexOffset: -200 });
        m.bindTooltip(
          `<strong>${escapeHtml(props.name || label)}</strong><span>${escapeHtml(props.category_label || "府城城門")}｜${latlng.lat.toFixed(5)}, ${latlng.lng.toFixed(5)}</span>`,
          { direction: "top", className: "heritage-tooltip" }
        );
        return m;
      }
    }).addTo(cityWallGroup);
  }

  // 共點／鄰近偏移導引線圖層 + 遺構點位圖層群組
  const connectorsLayer = L.layerGroup().addTo(map);
  const markersLayer = L.layerGroup().addTo(map);
  const markerById = new Map();

  // 影像載入快取（區分真實圖檔與佔位圖）
  const imageValidityCache = new Map();

  // =========================================================================
  // 5. 工具函式：跳脫 HTML、優雅 SVG 佔位圖、標記 SVG、地層剖面 SVG
  // =========================================================================
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message, durationMs) {
    dom.mapToastText.textContent = message;
    dom.mapToast.hidden = false;
    clearTimeout(showToast._timer);
    if (durationMs !== 0) {
      showToast._timer = setTimeout(() => {
        dom.mapToast.hidden = true;
      }, durationMs || 6000);
    }
  }

  function getSiteDisplayLatLng(site) {
    return [
      typeof site.display_lat === "number" ? site.display_lat : site.lat,
      typeof site.display_lng === "number" ? site.display_lng : site.lng
    ];
  }

  function isSiteOffset(site) {
    const [dLat, dLng] = getSiteDisplayLatLng(site);
    return Math.abs(dLat - site.lat) > 1e-6 || Math.abs(dLng - site.lng) > 1e-6;
  }

  /**
   * 產生策展風格的 SVG 佔位圖 Data URI（當照片路徑缺失或載入失敗時使用）
   */
  function buildPlaceholderSvg(site) {
    const color = ERA_COLORS[site.era_group] || "#5C6670";
    const safeName = escapeHtml(site.name);
    const safeId = escapeHtml(site.id);
    const safeSub = escapeHtml(site.subtitle ? `「${site.subtitle}」` : `${site.era_display || site.era_group}・${site.category}`);
    const safeMeta = escapeHtml(`${site.era_display || site.era_group}｜${site.category}`);
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#F5EFE5"/>
            <stop offset="100%" stop-color="#E7DDD0"/>
          </linearGradient>
          <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.2" fill="${color}" fill-opacity="0.16"/>
          </pattern>
        </defs>
        <rect width="800" height="500" fill="url(#bg)"/>
        <rect width="800" height="500" fill="url(#dots)"/>
        <rect x="26" y="26" width="748" height="448" rx="14" fill="none" stroke="${color}" stroke-opacity="0.32" stroke-width="2" stroke-dasharray="8 6"/>
        <path d="M60 365 Q240 342 410 362 T740 352" fill="none" stroke="${color}" stroke-opacity="0.24" stroke-width="3"/>
        <path d="M60 390 Q240 370 410 388 T740 378" fill="none" stroke="${color}" stroke-opacity="0.16" stroke-width="2"/>
        <circle cx="400" cy="168" r="44" fill="${color}" fill-opacity="0.14" stroke="${color}" stroke-width="2.5"/>
        <text x="400" y="177" text-anchor="middle" fill="${color}" font-family="sans-serif" font-size="22" font-weight="700">${safeId}</text>
        <text x="400" y="252" text-anchor="middle" fill="#2B2520" font-family="serif" font-size="28" font-weight="700">${safeName}</text>
        <text x="400" y="286" text-anchor="middle" fill="${color}" font-family="serif" font-size="17" font-weight="600">${safeSub}</text>
        <rect x="265" y="312" width="270" height="32" rx="16" fill="#2B2520" fill-opacity="0.08"/>
        <text x="400" y="333" text-anchor="middle" fill="#5B5148" font-family="sans-serif" font-size="13">${safeMeta}・暫無公開現場影像</text>
      </svg>
    `.trim();
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  function probeImage(src) {
    if (!src) return Promise.resolve(false);
    if (imageValidityCache.has(src)) {
      return Promise.resolve(imageValidityCache.get(src));
    }
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        imageValidityCache.set(src, true);
        resolve(true);
      };
      img.onerror = () => {
        imageValidityCache.set(src, false);
        resolve(false);
      };
      img.src = src;
    });
  }

  /**
   * 繪製自訂策展 SVG 地圖標記（填色＝時期，編號直觀顯示 01–20）
   */
  function createHeritageIcon(site, isSelected) {
    const fill = ERA_COLORS[site.era_group] || "#5C6670";
    const ringStroke = isSelected ? "#D9A441" : "#FAF7F2";
    const outerStroke = site.era_group === "待查證"
      ? `stroke="${fill}" stroke-width="2.2" stroke-dasharray="3.5 2.5"`
      : site.era_group === "跨時代"
      ? `stroke="#D9A441" stroke-width="2.4"`
      : `stroke="${fill}" stroke-opacity="0.45" stroke-width="2"`;

    const shortNum = escapeHtml(site.id.replace(/^TN/i, ""));
    const html = `
      <div class="heritage-marker ${isSelected ? "is-selected" : ""}" data-site-id="${escapeHtml(site.id)}">
        <span class="pulse-ring"></span>
        <svg viewBox="0 0 38 38" width="38" height="38" aria-hidden="true">
          <circle cx="19" cy="19" r="15" fill="rgba(250,247,242,0.92)" ${outerStroke}/>
          <circle cx="19" cy="19" r="11.2" fill="${fill}" stroke="${ringStroke}" stroke-width="${isSelected ? "2.2" : "1.4"}"/>
          <text x="19" y="22.8" text-anchor="middle" fill="#FAF7F2" font-family="Noto Sans TC, sans-serif" font-size="9.5" font-weight="700">${shortNum}</text>
        </svg>
      </div>
    `;

    return L.divIcon({
      html,
      className: "heritage-marker-wrap",
      iconSize: [38, 38],
      iconAnchor: [19, 19],
      tooltipAnchor: [0, -18]
    });
  }

  /**
   * 繪製地層文化層位與埋藏深度垂直示意 SVG
   * - 有實測 depth_m 時精確標示地表下深度
   * - depth_m 為 null 時高亮對應文化層位並誠實標註「深度待補充」
   */
  function renderStratigraphySvg(site) {
    const hasDepth = typeof site.depth_m === "number" && !Number.isNaN(site.depth_m);
    const maxScaleM = hasDepth && site.depth_m > 4.2 ? Math.ceil(site.depth_m + 0.8) : 4.5;
    const topY = 24;
    const bottomY = 204;
    const plotH = bottomY - topY;
    const yForDepth = (m) => topY + (Math.min(Math.max(m, 0), maxScaleM) / maxScaleM) * plotH;

    const strata = [
      { key: "地表", label: "現代地表／綠園道", from: 0, to: 0.45, color: "#D6CFC3", text: "#4F463E" },
      { key: "戰後", label: "戰後文化層", from: 0.45, to: 1.15, color: "#9EA6AE", text: "#23282E" },
      { key: "日治", label: "日治時期層", from: 1.15, to: 1.85, color: "#6F9BA6", text: "#163038" },
      { key: "清代", label: "清代文化層", from: 1.85, to: 3.1, color: "#C57C73", text: "#3E1B17" },
      { key: "史前", label: "史前文化層", from: 3.1, to: maxScaleM, color: "#D9946B", text: "#422110" }
    ];

    function isStratumHighlighted(layerKey) {
      if (site.era_group === "跨時代") {
        return layerKey === "清代" || layerKey === "日治" || layerKey === "戰後";
      }
      return layerKey === site.era_group;
    }

    const highlightedLayers = strata.filter((s) => isStratumHighlighted(s.key));

    const strataRects = strata
      .map((layer) => {
        const y1 = yForDepth(layer.from);
        const y2 = yForDepth(layer.to);
        const h = Math.max(y2 - y1, 0);
        const midY = y1 + h / 2 + 4;
        const active = isStratumHighlighted(layer.key);
        const opacity = hasDepth ? "0.9" : active ? "0.95" : "0.42";
        return `
          <rect x="52" y="${y1.toFixed(1)}" width="166" height="${h.toFixed(1)}" fill="${layer.color}" fill-opacity="${opacity}" stroke="${active ? "#2B2520" : "#FAF7F2"}" stroke-width="${active ? "1.6" : "1"}"/>
          ${h >= 16 ? `<text x="62" y="${midY.toFixed(1)}" fill="${layer.text}" font-size="10.5" font-weight="${active ? "700" : "500"}" font-family="Noto Sans TC, sans-serif">${layer.label}</text>` : ""}
        `;
      })
      .join("");

    const tickCount = Math.floor(maxScaleM);
    let ticksSvg = "";
    for (let m = 0; m <= tickCount; m += 1) {
      const y = yForDepth(m);
      ticksSvg += `
        <line x1="44" y1="${y.toFixed(1)}" x2="52" y2="${y.toFixed(1)}" stroke="#6F6459" stroke-width="1.2"/>
        <text x="40" y="${(y + 3.5).toFixed(1)}" text-anchor="end" fill="#6F6459" font-size="10" font-family="ui-monospace, monospace">${m}m</text>
      `;
    }

    let markerOverlay = "";
    const pinColor = ERA_COLORS[site.era_group] || "#A63D33";
    if (hasDepth) {
      const markerY = yForDepth(site.depth_m);
      const labelY = Math.min(Math.max(markerY, topY + 14), bottomY - 12);
      markerOverlay = `
        <line x1="52" y1="${markerY.toFixed(1)}" x2="226" y2="${markerY.toFixed(1)}" stroke="#2B2520" stroke-width="1.8" stroke-dasharray="4 3"/>
        <circle cx="218" cy="${markerY.toFixed(1)}" r="5.5" fill="${pinColor}" stroke="#FAF7F2" stroke-width="2"/>
        <path d="M225 ${markerY.toFixed(1)} L233 ${(markerY - 4.5).toFixed(1)} L233 ${(markerY + 4.5).toFixed(1)} Z" fill="#2B2520"/>
        <rect x="233" y="${(labelY - 15).toFixed(1)}" width="106" height="30" rx="6" fill="#2B2520"/>
        <text x="286" y="${(labelY - 2).toFixed(1)}" text-anchor="middle" fill="#E8C684" font-size="9.5" font-family="Noto Sans TC, sans-serif">約地表下</text>
        <text x="286" y="${(labelY + 11).toFixed(1)}" text-anchor="middle" fill="#FAF7F2" font-size="11.5" font-weight="700" font-family="Noto Sans TC, sans-serif">${site.depth_m} 公尺</text>
      `;
    } else if (highlightedLayers.length > 0) {
      const yTop = yForDepth(highlightedLayers[0].from);
      const yBot = yForDepth(highlightedLayers[highlightedLayers.length - 1].to);
      const midY = (yTop + yBot) / 2;
      const boxY = Math.min(Math.max(midY, topY + 24), bottomY - 24);
      const titleLine =
        site.era_group === "跨時代"
          ? "清代～戰後疊層"
          : `${site.era_display || site.era_group}層位`;
      markerOverlay = `
        <line x1="221" y1="${(yTop + 3).toFixed(1)}" x2="227" y2="${(yTop + 3).toFixed(1)}" stroke="${pinColor}" stroke-width="2"/>
        <line x1="227" y1="${(yTop + 3).toFixed(1)}" x2="227" y2="${(yBot - 3).toFixed(1)}" stroke="${pinColor}" stroke-width="2"/>
        <line x1="221" y1="${(yBot - 3).toFixed(1)}" x2="227" y2="${(yBot - 3).toFixed(1)}" stroke="${pinColor}" stroke-width="2"/>
        <line x1="227" y1="${midY.toFixed(1)}" x2="235" y2="${boxY.toFixed(1)}" stroke="${pinColor}" stroke-width="1.6"/>
        <rect x="235" y="${(boxY - 22).toFixed(1)}" width="105" height="44" rx="8" fill="#2B2520" stroke="${pinColor}" stroke-width="1.2"/>
        <text x="287.5" y="${(boxY - 4).toFixed(1)}" text-anchor="middle" fill="#E8C684" font-size="10.5" font-weight="700" font-family="Noto Sans TC, sans-serif">${escapeHtml(titleLine)}</text>
        <text x="287.5" y="${(boxY + 12).toFixed(1)}" text-anchor="middle" fill="#D5C8B6" font-size="9.5" font-family="Noto Sans TC, sans-serif">實測深度待補充</text>
      `;
    } else {
      markerOverlay = `
        <rect x="233" y="88" width="108" height="48" rx="8" fill="#2B2520" stroke="#9E7B3B" stroke-width="1.2"/>
        <text x="287" y="108" text-anchor="middle" fill="#E8C684" font-size="10.5" font-weight="700" font-family="Noto Sans TC, sans-serif">時期層位待查證</text>
        <text x="287" y="124" text-anchor="middle" fill="#D5C8B6" font-size="9.5" font-family="Noto Sans TC, sans-serif">實測深度待補充</text>
      `;
    }

    return `
      <svg viewBox="0 0 346 222" role="img" aria-label="${hasDepth ? `埋藏深度約地表下 ${site.depth_m} 公尺` : `${site.era_display || site.era_group}文化層位示意（實測深度待補充）`}">
        <line x1="48" y1="${topY}" x2="48" y2="${bottomY}" stroke="#8C7E70" stroke-width="1.2"/>
        <text x="52" y="14" fill="#5B5148" font-size="10.5" font-weight="600" font-family="Noto Sans TC, sans-serif">▼ 地表基準線 (0.0 m・概念層位)</text>
        ${ticksSvg}
        ${strataRects}
        <rect x="52" y="${topY}" width="166" height="${plotH}" fill="none" stroke="#6F6459" stroke-opacity="0.45" stroke-width="1.2"/>
        ${markerOverlay}
      </svg>
    `;
  }

  // =========================================================================
  // 6. 篩選、排序與同步更新引擎
  // =========================================================================
  function getActiveTicks() {
    if (state.orderMode === "zone") {
      return CORRIDOR_ZONES.map((z, idx) => ({
        index: idx,
        value: z.order,
        label: z.label
      }));
    }
    return ERA_TICKS.map((t, idx) => ({
      index: idx,
      value: t.order,
      label: t.label,
      eraGroup: t.eraGroup
    }));
  }

  function sitePassesFilters(site) {
    // 1. 類型篩選
    if (!state.selectedCategories.has(site.category)) return false;

    // 2. 關鍵字搜尋（連動資料表與地圖）
    const q = state.searchQuery.trim().toLowerCase();
    if (q) {
      const haystack = [
        site.id,
        site.name,
        site.subtitle,
        site.era_group,
        site.era_display,
        site.year_label,
        site.category,
        site.location_hint,
        site.description,
        site.features_artifacts,
        site.historical_refs
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    // 3. 上方時期膠囊按鈕（若非 ALL 且未啟用時間軸細部刻度）
    if (state.eraPill !== "ALL" && !state.timelineActive) {
      if (site.era_group !== state.eraPill) return false;
    }

    // 4. 底部非線性時間軸過濾
    if (state.timelineActive) {
      const ticks = getActiveTicks();
      const clampedIdx = Math.min(state.timelineIndex, ticks.length - 1);
      const targetVal = ticks[clampedIdx]?.value;
      const siteVal = state.orderMode === "zone" ? site.zone_order : site.era_order;

      if (state.timeMode === "single") {
        if (siteVal !== targetVal) return false;
      } else {
        if (siteVal > targetVal) return false;
      }
    }

    return true;
  }

  function sortSites(list) {
    const dir = state.sortDir === "desc" ? -1 : 1;
    const key = state.sortKey;

    return [...list].sort((a, b) => {
      const va = a[key];
      const vb = b[key];

      if (typeof va === "number" && typeof vb === "number") {
        if (va !== vb) return (va - vb) * dir;
        return a.id.localeCompare(b.id);
      }

      const cmp = String(va ?? "").localeCompare(String(vb ?? ""), "zh-Hant");
      if (cmp !== 0) return cmp * dir;
      return a.id.localeCompare(b.id);
    });
  }

  function renderAll() {
    const filtered = SITES.filter(sitePassesFilters);
    state.visibleSites = sortSites(filtered);

    dom.siteCountBadge.textContent = `${state.visibleSites.length}/${SITES.length}`;
    dom.tableResultCount.textContent = `顯示 ${state.visibleSites.length} / ${SITES.length} 筆`;

    renderMarkers();
    renderTable();
    renderTimelineUi();
    syncEraPillsUi();
  }

  function renderMarkers() {
    const visibleIds = new Set(state.visibleSites.map((s) => s.id));

    // 重繪偏移導引線（只繪製目前可見且有微量錯開的點位）
    connectorsLayer.clearLayers();
    state.visibleSites.forEach((site) => {
      if (!isSiteOffset(site)) return;
      const color = ERA_COLORS[site.era_group] || "#5C6670";
      const [dLat, dLng] = getSiteDisplayLatLng(site);
      L.polyline(
        [
          [site.lat, site.lng],
          [dLat, dLng]
        ],
        {
          color,
          weight: 1.5,
          opacity: 0.65,
          dashArray: "3 3",
          interactive: false
        }
      ).addTo(connectorsLayer);

      L.circleMarker([site.lat, site.lng], {
        radius: 3,
        color: "#FAF7F2",
        weight: 1.2,
        fillColor: "#2B2520",
        fillOpacity: 0.85,
        interactive: false
      }).addTo(connectorsLayer);
    });

    // 移除不在篩選內的標記
    for (const [id, marker] of markerById.entries()) {
      if (!visibleIds.has(id)) {
        markersLayer.removeLayer(marker);
        markerById.delete(id);
      }
    }

    // 新增或更新可見標記
    state.visibleSites.forEach((site) => {
      const isSelected = site.id === state.selectedSiteId;
      const existing = markerById.get(site.id);
      const [dLat, dLng] = getSiteDisplayLatLng(site);
      const eraBadgeText = site.era_display || site.era_group;
      const subtitlePart = site.subtitle ? `・${site.subtitle}` : "";

      if (!existing) {
        const marker = L.marker([dLat, dLng], {
          icon: createHeritageIcon(site, isSelected),
          zIndexOffset: isSelected ? 400 : 0
        });
        marker.bindTooltip(
          `<strong>${escapeHtml(site.id)}・${escapeHtml(site.name)}</strong><span>${escapeHtml(eraBadgeText)}｜${escapeHtml(site.category)}${escapeHtml(subtitlePart)}</span>`,
          { direction: "top", className: "heritage-tooltip" }
        );
        marker.on("click", () => {
          selectSite(site.id, { flyTo: true });
        });
        marker.addTo(markersLayer);
        markerById.set(site.id, marker);
      } else {
        existing.setIcon(createHeritageIcon(site, isSelected));
        existing.setZIndexOffset(isSelected ? 400 : 0);
      }
    });
  }

  function renderTable() {
    dom.sortHeaders.forEach((th) => {
      const arrow = th.querySelector(".sort-arrow");
      if (!arrow) return;
      if (th.dataset.sort === state.sortKey) {
        arrow.textContent = state.sortDir === "asc" ? "▲" : "▼";
      } else {
        arrow.textContent = "";
      }
    });

    if (state.visibleSites.length === 0) {
      dom.sitesTableBody.innerHTML = `
        <tr>
          <td colspan="6" class="table-empty-cell">目前篩選條件下無符合的遺構資料，請放寬時期、類型或搜尋關鍵字。</td>
        </tr>
      `;
      return;
    }

    dom.sitesTableBody.innerHTML = state.visibleSites
      .map((site) => {
        const selectedClass = site.id === state.selectedSiteId ? "is-selected" : "";
        const eraColor = ERA_COLORS[site.era_group] || "#5C6670";
        const eraLabel = site.era_display || site.era_group;
        return `
          <tr class="${selectedClass}" data-site-id="${escapeHtml(site.id)}">
            <td><strong>${escapeHtml(site.id)}</strong></td>
            <td>${escapeHtml(site.name)}</td>
            <td>${escapeHtml(site.subtitle || "—")}</td>
            <td><span class="table-era-pill" style="background:${eraColor}">${escapeHtml(eraLabel)}</span></td>
            <td>${escapeHtml(site.category)}</td>
            <td>${escapeHtml(site.location_hint || "—")}</td>
          </tr>
        `;
      })
      .join("");
  }

  // =========================================================================
  // 7. 遺構選取、地圖飛翔與右側詳情卡片
  // =========================================================================
  function selectSite(siteId, options = {}) {
    const site = SITES.find((s) => s.id === siteId);
    if (!site) return;

    state.selectedSiteId = site.id;
    renderMarkers();
    renderTable();
    openDetailDrawer(site);

    if (options.flyTo) {
      const [dLat, dLng] = getSiteDisplayLatLng(site);
      const targetZoom = options.zoom || Math.max(map.getZoom(), isSiteOffset(site) ? 17 : 16);
      map.flyTo([dLat, dLng], targetZoom, {
        duration: 1.0,
        easeLinearity: 0.25
      });
    }
  }

  function getSiteGalleryItems(site) {
    if (Array.isArray(site.gallery) && site.gallery.length > 0) {
      return site.gallery;
    }
    const items = [];
    if (site.photo) {
      items.push({ src: site.photo, caption: site.name, credit: site.credit });
    }
    if (site.photo_after && site.photo_after !== site.photo) {
      items.push({ src: site.photo_after, caption: `${site.name}（對照圖）`, credit: site.credit });
    }
    return items;
  }

  function renderDetailHeroPhoto(site, validGallery, hasCompare) {
    const placeholderUri = buildPlaceholderSvg(site);
    dom.detailPhoto.onerror = function () {
      this.onerror = null;
      this.src = placeholderUri;
    };

    if (validGallery.length === 0) {
      dom.detailPhoto.src = placeholderUri;
      dom.detailPhoto.alt = site.name;
      dom.detailGallery.hidden = true;
      dom.detailGallery.innerHTML = "";
      dom.detailPhotoBadge.textContent = "策展示意圖・點擊檢視";
      dom.detailPhotoCaption.textContent = "本處暫未收錄現場照片（已自動顯示策展 SVG 佔位圖）。";
      return;
    }

    const idx = Math.min(Math.max(state.selectedPhotoIdx, 0), validGallery.length - 1);
    state.selectedPhotoIdx = idx;
    const item = validGallery[idx];

    dom.detailPhoto.src = item.src;
    dom.detailPhoto.alt = item.caption || site.name;

    if (validGallery.length > 1) {
      dom.detailPhotoBadge.textContent = hasCompare
        ? `共 ${validGallery.length} 張・點擊放大／對照`
        : `共 ${validGallery.length} 張・點擊放大瀏覽`;
      dom.detailGallery.hidden = false;
      dom.detailGallery.innerHTML = validGallery
        .map(
          (g, i) => `
            <button type="button" class="detail-thumb-btn ${i === idx ? "is-active" : ""}" data-thumb-idx="${i}" aria-label="檢視第 ${i + 1} 張照片：${escapeHtml(g.caption || site.name)}">
              <img src="${escapeHtml(g.src)}" alt="" />
            </button>
          `
        )
        .join("");
    } else {
      dom.detailPhotoBadge.textContent = "點擊放大檢視";
      dom.detailGallery.hidden = true;
      dom.detailGallery.innerHTML = "";
    }

    const creditSuffix = item.credit ? `（影像來源：${item.credit}）` : "";
    dom.detailPhotoCaption.textContent = `${item.caption || site.name}${creditSuffix}`;
  }

  async function openDetailDrawer(site) {
    state.selectedPhotoIdx = 0;
    const eraLabel = site.era_display || site.era_group;
    dom.detailIdBadge.textContent = site.id;
    dom.detailEraBadge.textContent = eraLabel;
    dom.detailEraBadge.style.background = ERA_COLORS[site.era_group] || "#5C6670";
    dom.detailCategoryBadge.textContent = site.category;

    dom.detailTitle.textContent = site.name;
    if (site.subtitle) {
      dom.detailSubtitle.textContent = `「${site.subtitle}」`;
      dom.detailSubtitle.hidden = false;
    } else {
      dom.detailSubtitle.hidden = true;
    }
    dom.detailYearLabel.textContent = site.year_label;

    dom.detailCategory.textContent = site.category;
    dom.detailEraText.textContent =
      site.era_display && site.era_display !== site.era_group
        ? `${site.era_display}（歸併於${site.era_group}）`
        : eraLabel;
    dom.detailLocationHint.textContent = site.location_hint || "—";

    dom.detailDescription.textContent = site.description;

    if (site.features_artifacts) {
      dom.detailFeatures.textContent = site.features_artifacts;
      dom.detailFeaturesSection.hidden = false;
    } else {
      dom.detailFeaturesSection.hidden = true;
    }

    if (site.historical_refs) {
      dom.detailRefs.textContent = site.historical_refs;
      dom.detailRefsSection.hidden = false;
    } else {
      dom.detailRefsSection.hidden = true;
    }

    if (site.research_note) {
      dom.detailNote.textContent = `※ ${site.research_note}`;
      dom.detailNoteSection.hidden = false;
    } else {
      dom.detailNoteSection.hidden = true;
    }

    dom.detailDepthTag.textContent =
      typeof site.depth_m === "number" ? `約 -${site.depth_m} m` : "深度待補充";
    dom.stratigraphyContainer.innerHTML = renderStratigraphySvg(site);

    const sharedSuffix = site.shared_coord_with ? `（與 ${site.shared_coord_with} 共用座標）` : "";
    dom.detailCoords.textContent = `${site.lat.toFixed(6)}, ${site.lng.toFixed(6)}${sharedSuffix}`;
    dom.detailCredit.textContent = `資料與影像來源：${site.credit}`;

    const rawGallery = getSiteGalleryItems(site);
    const [galleryFlags, hasPhoto, hasAfter] = await Promise.all([
      Promise.all(rawGallery.map((g) => probeImage(g.src))),
      probeImage(site.photo),
      probeImage(site.photo_after)
    ]);

    if (state.selectedSiteId !== site.id) return;

    const validGallery = rawGallery.filter((_, i) => galleryFlags[i]);
    const hasCompare = hasPhoto && hasAfter;
    site._validGallery = validGallery;
    site._hasCompare = hasCompare;

    renderDetailHeroPhoto(site, validGallery, hasCompare);

    dom.detailDrawer.classList.add("is-open");
    dom.detailDrawer.setAttribute("aria-hidden", "false");
    dom.app.classList.add("has-detail");
  }

  function closeDetailDrawer() {
    dom.detailDrawer.classList.remove("is-open");
    dom.detailDrawer.setAttribute("aria-hidden", "true");
    dom.app.classList.remove("has-detail");
    state.selectedSiteId = null;
    renderMarkers();
    renderTable();
  }

  // =========================================================================
  // 8. 非線性時間軸與自動播放
  // =========================================================================
  function renderTimelineUi() {
    const ticks = getActiveTicks();
    dom.timelineSlider.min = "0";
    dom.timelineSlider.max = String(Math.max(ticks.length - 1, 0));
    if (state.timelineIndex > ticks.length - 1) {
      state.timelineIndex = ticks.length - 1;
    }
    dom.timelineSlider.value = String(state.timelineIndex);
    dom.timelineSlider.classList.toggle("is-all-mode", !state.timelineActive);

    dom.timelineTicks.innerHTML = ticks
      .map((tick, idx) => {
        let cls = "tick-btn";
        if (state.timelineActive) {
          if (idx === state.timelineIndex) cls += " is-current";
          else if (state.timeMode === "cumulative" && idx < state.timelineIndex) cls += " is-included";
        }
        return `<button type="button" class="${cls}" data-tick-index="${idx}">${escapeHtml(tick.label)}</button>`;
      })
      .join("");

    if (!state.timelineActive) {
      const eraLabel = state.eraPill === "ALL" ? "全部時期" : `「${state.eraPill}」`;
      dom.timelineStatusText.textContent = `${eraLabel}顯示（目前 ${state.visibleSites.length} 處遺構）`;
    } else {
      const currentTick = ticks[state.timelineIndex];
      const prefix =
        state.timeMode === "cumulative"
          ? state.orderMode === "zone"
            ? `由北向南累積至「${currentTick.label}」`
            : `累積顯示至「${currentTick.label}」`
          : `僅顯示「${currentTick.label}」`;
      dom.timelineStatusText.textContent = `${prefix}（${state.visibleSites.length} 處遺構）`;
    }

    dom.btnTimelinePlay.classList.toggle("is-playing", state.isPlaying);
    dom.iconPlay.hidden = state.isPlaying;
    dom.iconPause.hidden = !state.isPlaying;
    dom.lblTimelinePlay.textContent = state.isPlaying ? "暫停播放" : "自動播放";

    dom.btnModeCumulative.classList.toggle("is-active", state.timeMode === "cumulative");
    dom.btnModeSingle.classList.toggle("is-active", state.timeMode === "single");
    dom.btnOrderEra.classList.toggle("is-active", state.orderMode === "era");
    dom.btnOrderZone.classList.toggle("is-active", state.orderMode === "zone");
  }

  function syncEraPillsUi() {
    dom.eraPills.forEach((pill) => {
      const isActive = !state.timelineActive && pill.dataset.era === state.eraPill;
      pill.classList.toggle("is-active", isActive);
    });
  }

  function stopTimelinePlay() {
    state.isPlaying = false;
    clearInterval(state.playTimer);
    state.playTimer = null;
    renderTimelineUi();
  }

  function toggleTimelinePlay() {
    if (state.isPlaying) {
      stopTimelinePlay();
      return;
    }

    const ticks = getActiveTicks();
    if (ticks.length === 0) return;

    state.isPlaying = true;
    state.eraPill = "ALL";
    if (!state.timelineActive || state.timelineIndex >= ticks.length - 1) {
      state.timelineActive = true;
      state.timelineIndex = 0;
    }
    renderAll();

    state.playTimer = setInterval(() => {
      const activeTicks = getActiveTicks();
      if (state.timelineIndex >= activeTicks.length - 1) {
        stopTimelinePlay();
        return;
      }
      state.timelineIndex += 1;
      renderAll();
    }, 1500);
  }

  // =========================================================================
  // 9. 中研院百年歷史地圖 WMTS + 透明度與左右捲簾
  // =========================================================================
  function setWmtsStatus(type, text) {
    if (!text) {
      dom.wmtsStatusBox.hidden = true;
      return;
    }
    dom.wmtsStatusBox.hidden = false;
    dom.wmtsStatusBox.className = `wmts-status ${type === "warn" ? "is-warn" : "is-ok"}`;
    dom.wmtsStatusBox.textContent = text;
  }

  function removeSwipeControl() {
    if (sideBySideControl) {
      try {
        map.removeControl(sideBySideControl);
      } catch (_err) {
        // ignore cleanup error
      }
      sideBySideControl = null;
    }

    if (customSwipeState) {
      customSwipeState.destroy();
      customSwipeState = null;
    }

    if (historicalLayer && historicalLayer.getContainer()) {
      historicalLayer.getContainer().style.clip = "";
      historicalLayer.getContainer().style.clipPath = "";
    }
    if (modernBaseLayer && modernBaseLayer.getContainer()) {
      modernBaseLayer.getContainer().style.clip = "";
      modernBaseLayer.getContainer().style.clipPath = "";
    }
  }

  function createFallbackSwipe(leftLayer) {
    let ratio = 0.5;
    const container = map.getContainer();
    const divider = document.createElement("div");
    divider.className = "custom-swipe-divider";
    divider.innerHTML = `
      <div class="custom-swipe-handle" role="slider" aria-label="古今地圖左右捲簾" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
          <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
    `;
    container.appendChild(divider);
    const handle = divider.querySelector(".custom-swipe-handle");

    function updateClip() {
      const size = map.getSize();
      const splitX = Math.round(size.x * ratio);
      divider.style.left = `${splitX}px`;
      handle.setAttribute("aria-valuenow", String(Math.round(ratio * 100)));
      const layerEl = leftLayer.getContainer();
      if (!layerEl) return;
      const nw = map.containerPointToLayerPoint([0, 0]);
      const se = map.containerPointToLayerPoint([splitX, size.y]);
      layerEl.style.clip = `rect(${nw.y}px, ${se.x}px, ${se.y}px, ${nw.x}px)`;
    }

    let dragging = false;
    function onPointerMove(e) {
      if (!dragging) return;
      const rect = container.getBoundingClientRect();
      const x = Math.min(Math.max(e.clientX - rect.left, 24), rect.width - 24);
      ratio = x / rect.width;
      updateClip();
    }
    function onPointerUp() {
      if (!dragging) return;
      dragging = false;
      map.dragging.enable();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    }
    function onPointerDown(e) {
      e.preventDefault();
      e.stopPropagation();
      dragging = true;
      map.dragging.disable();
      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);
    }

    handle.addEventListener("pointerdown", onPointerDown);
    map.on("move zoom resize", updateClip);
    updateClip();

    return {
      destroy() {
        handle.removeEventListener("pointerdown", onPointerDown);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        map.off("move zoom resize", updateClip);
        divider.remove();
      }
    };
  }

  function applyHistoricalMap() {
    removeSwipeControl();

    if (historicalLayer) {
      map.removeLayer(historicalLayer);
      historicalLayer = null;
    }

    state.wmtsTileErrors = 0;
    state.wmtsTileLoads = 0;
    state.wmtsWarned = false;

    dom.histMapControls.classList.toggle("is-disabled", !state.histEnabled);
    dom.btnModeOverlay.classList.toggle("is-active", state.histMode === "overlay");
    dom.btnModeSwipe.classList.toggle("is-active", state.histMode === "swipe");
    dom.opacityControlBox.hidden = state.histMode !== "overlay";
    dom.swipeHintBox.hidden = state.histMode !== "swipe";

    if (!state.histEnabled) {
      setWmtsStatus("", "");
      return;
    }

    const cfg = HISTORICAL_LAYERS[state.histLayerKey] || HISTORICAL_LAYERS.JM20K_1904;
    setWmtsStatus("ok", `正在載入中研院 WMTS：${cfg.name}…`);

    historicalLayer = L.tileLayer(cfg.url, {
      maxZoom: 19,
      maxNativeZoom: cfg.maxNativeZoom,
      opacity: state.histMode === "swipe" ? 1 : state.histOpacity,
      attribution: cfg.attribution,
      crossOrigin: false
    });

    historicalLayer.on("tileload", () => {
      state.wmtsTileLoads += 1;
      if (state.wmtsTileLoads === 1 && !state.wmtsWarned) {
        setWmtsStatus("ok", `已連線中研院 WMTS：${cfg.name}`);
      }
    });

    historicalLayer.on("tileerror", () => {
      state.wmtsTileErrors += 1;
      if (state.wmtsTileErrors >= 3 && state.wmtsTileLoads === 0 && !state.wmtsWarned) {
        state.wmtsWarned = true;
        const msg =
          "中研院歷史地圖 WMTS 圖磚暫時無法載入（可能因網路離線、圖層參數變動或存取限制）。已保留現代底圖，您仍可正常瀏覽遺構資料。";
        setWmtsStatus("warn", msg);
        showToast(msg, 7500);
      }
    });

    historicalLayer.addTo(map);

    if (state.histMode === "swipe") {
      if (typeof L.control.sideBySide === "function") {
        try {
          sideBySideControl = L.control.sideBySide(historicalLayer, modernBaseLayer).addTo(map);
        } catch (_err) {
          customSwipeState = createFallbackSwipe(historicalLayer);
        }
      } else {
        customSwipeState = createFallbackSwipe(historicalLayer);
      }
    }
  }

  // =========================================================================
  // 10. 「時空列車」StoryMap 一鍵導覽模式
  // =========================================================================
  function getStorySequence() {
    const baseList = state.visibleSites.length > 0 ? [...state.visibleSites] : [...SITES];
    if (state.orderMode === "zone") {
      return baseList.sort((a, b) => b.lat - a.lat || a.id.localeCompare(b.id));
    }
    return baseList.sort(
      (a, b) => a.era_order - b.era_order || a.year_start - b.year_start || a.id.localeCompare(b.id)
    );
  }

  function startStoryTour() {
    stopTimelinePlay();

    if (state.visibleSites.length === 0) {
      resetAllFilters();
    }

    state.storySites = getStorySequence();
    if (state.storySites.length === 0) return;

    state.storyActive = true;
    state.storyIndex = 0;
    state.storyAutoPlay = false;

    dom.legendPanel.hidden = true;
    dom.layersPanel.hidden = true;
    dom.btnToggleLegend.classList.remove("is-active");
    dom.btnToggleLayers.classList.remove("is-active");

    dom.storyBar.hidden = false;
    goToStoryStation(0);
  }

  function goToStoryStation(index) {
    if (!state.storyActive || state.storySites.length === 0) return;
    const total = state.storySites.length;
    state.storyIndex = ((index % total) + total) % total;
    const site = state.storySites[state.storyIndex];

    dom.storyProgress.textContent = `${state.storyIndex + 1} / ${total}`;
    dom.storyStationName.textContent = `${site.id}・${site.name}`;
    dom.storyProgressFill.style.width = `${((state.storyIndex + 1) / total) * 100}%`;
    dom.btnStoryPlayPause.textContent = state.storyAutoPlay ? "暫停巡覽" : "自動巡覽";

    selectSite(site.id, { flyTo: true, zoom: isSiteOffset(site) ? 17 : 16 });
  }

  function stopStoryAutoPlay() {
    state.storyAutoPlay = false;
    clearInterval(state.storyTimer);
    state.storyTimer = null;
    dom.btnStoryPlayPause.textContent = "自動巡覽";
  }

  function toggleStoryAutoPlay() {
    if (state.storyAutoPlay) {
      stopStoryAutoPlay();
      return;
    }
    state.storyAutoPlay = true;
    dom.btnStoryPlayPause.textContent = "暫停巡覽";
    state.storyTimer = setInterval(() => {
      if (state.storyIndex >= state.storySites.length - 1) {
        stopStoryAutoPlay();
        return;
      }
      goToStoryStation(state.storyIndex + 1);
    }, 4800);
  }

  function exitStoryTour() {
    stopStoryAutoPlay();
    state.storyActive = false;
    dom.storyBar.hidden = true;
    map.flyTo(DEFAULT_VIEW.center, DEFAULT_VIEW.zoom, { duration: 0.9 });
  }

  // =========================================================================
  // 11. 照片燈箱放大 ＋ 多圖畫廊 ＋ 左右對照拉桿
  // =========================================================================
  function renderLightboxView(site) {
    const gallery = state.lightboxGallery;
    const labels =
      Array.isArray(site.compare_labels) && site.compare_labels.length === 2
        ? site.compare_labels
        : ["出土現場", "對照影像"];

    dom.lightboxTitle.textContent = `${site.id}・${site.name}`;
    dom.lightboxModeSwitch.hidden = !state.lightboxCanCompare;
    dom.btnLbGalleryMode.classList.toggle("is-active", state.lightboxMode === "gallery");
    dom.btnLbCompareMode.classList.toggle("is-active", state.lightboxMode === "compare");

    if (state.lightboxMode === "compare" && state.lightboxCanCompare) {
      dom.lightboxSingle.hidden = true;
      dom.lightboxThumbs.hidden = true;
      dom.lightboxCompare.hidden = false;
      dom.lightboxBeforeImg.src = site.photo;
      dom.lightboxAfterImg.src = site.photo_after;
      dom.compareLabelLeft.textContent = labels[0];
      dom.compareLabelRight.textContent = labels[1];
      dom.compareRange.value = "50";
      dom.lightboxCompare.style.setProperty("--compare-pos", "50%");
      dom.lightboxSubtitle.textContent = `左右拖曳中央拉桿，比較「${labels[0]}」與「${labels[1]}」`;
      dom.lightboxCredit.textContent = `資料與影像來源：${site.credit}`;
      return;
    }

    dom.lightboxCompare.hidden = true;
    dom.lightboxSingle.hidden = false;

    if (gallery.length === 0) {
      dom.lightboxSingleImg.src = buildPlaceholderSvg(site);
      dom.lightboxSingleImg.alt = site.name;
      dom.btnLbPrev.hidden = true;
      dom.btnLbNext.hidden = true;
      dom.lightboxThumbs.hidden = true;
      dom.lightboxSubtitle.textContent = `${site.year_label}｜${site.category}`;
      dom.lightboxCredit.textContent = `資料與影像來源：${site.credit}`;
      return;
    }

    const total = gallery.length;
    state.lightboxIndex = ((state.lightboxIndex % total) + total) % total;
    const item = gallery[state.lightboxIndex];

    dom.lightboxSingleImg.src = item.src;
    dom.lightboxSingleImg.alt = item.caption || site.name;
    dom.btnLbPrev.hidden = total <= 1;
    dom.btnLbNext.hidden = total <= 1;

    const countPrefix = total > 1 ? `（${state.lightboxIndex + 1} / ${total}）` : "";
    dom.lightboxSubtitle.textContent = `${countPrefix}${item.caption || site.name}`;
    dom.lightboxCredit.textContent = item.credit
      ? `影像來源：${item.credit}｜資料來源：${site.credit}`
      : `資料與影像來源：${site.credit}`;

    if (total > 1) {
      dom.lightboxThumbs.hidden = false;
      dom.lightboxThumbs.innerHTML = gallery
        .map(
          (g, i) => `
            <button type="button" class="lb-thumb-btn ${i === state.lightboxIndex ? "is-active" : ""}" data-lb-idx="${i}" aria-label="切換至第 ${i + 1} 張">
              <img src="${escapeHtml(g.src)}" alt="" />
            </button>
          `
        )
        .join("");
    } else {
      dom.lightboxThumbs.hidden = true;
      dom.lightboxThumbs.innerHTML = "";
    }
  }

  async function openLightboxForCurrentSite() {
    const site = SITES.find((s) => s.id === state.selectedSiteId);
    if (!site) return;

    const rawGallery = getSiteGalleryItems(site);
    const [galleryFlags, hasPhoto, hasAfter] = await Promise.all([
      Promise.all(rawGallery.map((g) => probeImage(g.src))),
      probeImage(site.photo),
      probeImage(site.photo_after)
    ]);

    state.lightboxGallery = rawGallery.filter((_, i) => galleryFlags[i]);
    state.lightboxCanCompare = hasPhoto && hasAfter;
    state.lightboxIndex = Math.min(state.selectedPhotoIdx, Math.max(state.lightboxGallery.length - 1, 0));

    // 若使用者正在預覽第 1 張且有左右對照（2 張），開啟對照或畫廊皆可一鍵切換
    state.lightboxMode =
      state.lightboxCanCompare && state.lightboxGallery.length === 2 && state.selectedPhotoIdx === 0
        ? "compare"
        : "gallery";

    renderLightboxView(site);
    dom.lightbox.hidden = false;
    dom.btnCloseLightbox.focus();
  }

  function closeLightbox() {
    dom.lightbox.hidden = true;
  }

  // =========================================================================
  // 12. 匯出目前篩選結果為 CSV（含 UTF-8 BOM \uFEFF）
  // =========================================================================
  function csvCell(val) {
    const str = String(val ?? "");
    if (/[",\r\n]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  }

  function exportFilteredCsv() {
    if (state.visibleSites.length === 0) {
      showToast("目前沒有可匯出的篩選結果。", 3500);
      return;
    }

    const headers = [
      "編號",
      "遺構名稱",
      "副標題",
      "時期",
      "年代說明",
      "類型",
      "位置線索",
      "緯度(WGS84)",
      "經度(WGS84)",
      "共用座標點位",
      "簡介",
      "特徵與出土文物",
      "歷史文獻對照",
      "資料與影像來源"
    ];

    const rows = state.visibleSites.map((s) =>
      [
        s.id,
        s.name,
        s.subtitle || "",
        s.era_display || s.era_group,
        s.year_label,
        s.category,
        s.location_hint || "",
        s.lat,
        s.lng,
        s.shared_coord_with || "",
        s.description,
        s.features_artifacts || "",
        s.historical_refs || "",
        s.credit
      ]
        .map(csvCell)
        .join(",")
    );

    const csvContent = "\uFEFF" + [headers.map(csvCell).join(","), ...rows].join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `南鐵地下化歷史遺構_${state.visibleSites.length}筆.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    showToast(`已匯出 ${state.visibleSites.length} 筆遺構 CSV（UTF-8 BOM 格式，Excel 開啟不亂碼）。`, 4000);
  }

  // =========================================================================
  // 13. 篩選核取方塊初始化與重設
  // =========================================================================
  function buildFilterChips() {
    dom.categoryFilters.innerHTML = CATEGORIES.map(
      (cat) => `
        <label class="check-chip is-checked">
          <input type="checkbox" value="${escapeHtml(cat)}" checked />
          <span>${escapeHtml(cat)}</span>
        </label>
      `
    ).join("");

    dom.categoryFilters.addEventListener("change", (e) => {
      if (e.target.tagName !== "INPUT") return;
      const val = e.target.value;
      if (e.target.checked) state.selectedCategories.add(val);
      else state.selectedCategories.delete(val);
      e.target.closest(".check-chip").classList.toggle("is-checked", e.target.checked);
      renderAll();
    });
  }

  function resetAllFilters() {
    stopTimelinePlay();
    state.eraPill = "ALL";
    state.timelineActive = false;
    state.searchQuery = "";
    dom.tableSearchInput.value = "";
    state.selectedCategories = new Set(CATEGORIES);

    dom.categoryFilters.querySelectorAll("input").forEach((inp) => {
      inp.checked = true;
      inp.closest(".check-chip").classList.add("is-checked");
    });

    renderAll();
  }

  // =========================================================================
  // 14. 事件繫結
  // =========================================================================
  function bindEvents() {
    dom.eraPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        stopTimelinePlay();
        state.timelineActive = false;
        state.eraPill = pill.dataset.era;
        renderAll();
      });
    });

    dom.btnToggleLegend.addEventListener("click", () => {
      const opening = dom.legendPanel.hidden;
      dom.legendPanel.hidden = !opening;
      dom.btnToggleLegend.classList.toggle("is-active", opening);
      dom.btnToggleLegend.setAttribute("aria-expanded", String(opening));
    });

    dom.btnToggleLayers.addEventListener("click", () => {
      const opening = dom.layersPanel.hidden;
      dom.layersPanel.hidden = !opening;
      dom.btnToggleLayers.classList.toggle("is-active", opening);
      dom.btnToggleLayers.setAttribute("aria-expanded", String(opening));
    });

    document.querySelectorAll("[data-close]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.dataset.close;
        const panel = document.getElementById(targetId);
        if (panel) panel.hidden = true;
        if (targetId === "legendPanel") {
          dom.btnToggleLegend.classList.remove("is-active");
          dom.btnToggleLegend.setAttribute("aria-expanded", "false");
        }
        if (targetId === "layersPanel") {
          dom.btnToggleLayers.classList.remove("is-active");
          dom.btnToggleLayers.setAttribute("aria-expanded", "false");
        }
      });
    });

    function setTableOpen(open) {
      dom.tableDrawer.classList.toggle("is-open", open);
      dom.tableDrawer.setAttribute("aria-hidden", String(!open));
      dom.app.classList.toggle("has-table", open);
      dom.btnToggleTable.classList.toggle("is-active", open);
      dom.btnToggleTable.setAttribute("aria-expanded", String(open));
    }

    dom.btnToggleTable.addEventListener("click", () => {
      setTableOpen(!dom.tableDrawer.classList.contains("is-open"));
    });
    dom.btnCloseTable.addEventListener("click", () => setTableOpen(false));

    dom.btnResetFilters.addEventListener("click", resetAllFilters);

    dom.timelineSlider.addEventListener("input", (e) => {
      stopTimelinePlay();
      state.eraPill = "ALL";
      state.timelineActive = true;
      state.timelineIndex = Number(e.target.value);
      renderAll();
    });

    dom.timelineTicks.addEventListener("click", (e) => {
      const btn = e.target.closest(".tick-btn");
      if (!btn) return;
      stopTimelinePlay();
      state.eraPill = "ALL";
      state.timelineActive = true;
      state.timelineIndex = Number(btn.dataset.tickIndex);
      renderAll();
    });

    dom.btnTimelinePlay.addEventListener("click", toggleTimelinePlay);

    dom.btnModeCumulative.addEventListener("click", () => {
      state.timeMode = "cumulative";
      if (!state.timelineActive) state.timelineActive = true;
      renderAll();
    });

    dom.btnModeSingle.addEventListener("click", () => {
      state.timeMode = "single";
      if (!state.timelineActive) state.timelineActive = true;
      renderAll();
    });

    dom.btnOrderEra.addEventListener("click", () => {
      stopTimelinePlay();
      state.orderMode = "era";
      state.sortKey = "era_order";
      state.sortDir = "asc";
      state.timelineIndex = Math.min(state.timelineIndex, ERA_TICKS.length - 1);
      renderAll();
    });

    dom.btnOrderZone.addEventListener("click", () => {
      stopTimelinePlay();
      state.orderMode = "zone";
      state.sortKey = "id";
      state.sortDir = "asc";
      state.timelineIndex = Math.min(state.timelineIndex, CORRIDOR_ZONES.length - 1);
      renderAll();
    });

    dom.selBaseLayer.addEventListener("change", (e) => {
      setModernBaseLayer(e.target.value);
    });

    dom.chkRailCorridor.addEventListener("change", (e) => {
      state.showCorridor = e.target.checked;
      if (state.showCorridor) corridorGroup.addTo(map);
      else map.removeLayer(corridorGroup);
    });

    if (dom.chkCityWall) {
      dom.chkCityWall.addEventListener("change", (e) => {
        state.showCityWall = e.target.checked;
        if (state.showCityWall) cityWallGroup.addTo(map);
        else map.removeLayer(cityWallGroup);
      });
    }

    dom.chkHistMap.addEventListener("change", (e) => {
      state.histEnabled = e.target.checked;
      applyHistoricalMap();
    });

    dom.selHistLayer.addEventListener("change", (e) => {
      state.histLayerKey = e.target.value;
      if (state.histEnabled) applyHistoricalMap();
    });

    dom.btnModeOverlay.addEventListener("click", () => {
      state.histMode = "overlay";
      applyHistoricalMap();
    });

    dom.btnModeSwipe.addEventListener("click", () => {
      state.histMode = "swipe";
      applyHistoricalMap();
    });

    dom.rngHistOpacity.addEventListener("input", (e) => {
      const pct = Number(e.target.value);
      state.histOpacity = pct / 100;
      dom.lblHistOpacity.textContent = `${pct}%`;
      if (historicalLayer && state.histMode === "overlay") {
        historicalLayer.setOpacity(state.histOpacity);
      }
    });

    dom.btnStartStory.addEventListener("click", startStoryTour);
    dom.btnStoryPrev.addEventListener("click", () => {
      stopStoryAutoPlay();
      goToStoryStation(state.storyIndex - 1);
    });
    dom.btnStoryNext.addEventListener("click", () => {
      stopStoryAutoPlay();
      goToStoryStation(state.storyIndex + 1);
    });
    dom.btnStoryPlayPause.addEventListener("click", toggleStoryAutoPlay);
    dom.btnStoryExit.addEventListener("click", exitStoryTour);

    dom.btnCloseDetail.addEventListener("click", closeDetailDrawer);
    dom.btnOpenLightbox.addEventListener("click", openLightboxForCurrentSite);
    dom.detailGallery.addEventListener("click", (e) => {
      const btn = e.target.closest(".detail-thumb-btn");
      if (!btn) return;
      const site = SITES.find((s) => s.id === state.selectedSiteId);
      if (!site || !Array.isArray(site._validGallery)) return;
      state.selectedPhotoIdx = Number(btn.dataset.thumbIdx);
      renderDetailHeroPhoto(site, site._validGallery, Boolean(site._hasCompare));
    });

    dom.btnCloseLightbox.addEventListener("click", closeLightbox);
    dom.btnLbGalleryMode.addEventListener("click", () => {
      const site = SITES.find((s) => s.id === state.selectedSiteId);
      if (!site) return;
      state.lightboxMode = "gallery";
      renderLightboxView(site);
    });
    dom.btnLbCompareMode.addEventListener("click", () => {
      const site = SITES.find((s) => s.id === state.selectedSiteId);
      if (!site || !state.lightboxCanCompare) return;
      state.lightboxMode = "compare";
      renderLightboxView(site);
    });
    dom.btnLbPrev.addEventListener("click", () => {
      const site = SITES.find((s) => s.id === state.selectedSiteId);
      if (!site) return;
      state.lightboxIndex -= 1;
      renderLightboxView(site);
    });
    dom.btnLbNext.addEventListener("click", () => {
      const site = SITES.find((s) => s.id === state.selectedSiteId);
      if (!site) return;
      state.lightboxIndex += 1;
      renderLightboxView(site);
    });
    dom.lightboxThumbs.addEventListener("click", (e) => {
      const btn = e.target.closest(".lb-thumb-btn");
      if (!btn) return;
      const site = SITES.find((s) => s.id === state.selectedSiteId);
      if (!site) return;
      state.lightboxIndex = Number(btn.dataset.lbIdx);
      renderLightboxView(site);
    });

    dom.lightbox.addEventListener("click", (e) => {
      if (e.target.hasAttribute("data-lightbox-close")) {
        closeLightbox();
      }
    });

    dom.compareRange.addEventListener("input", (e) => {
      dom.lightboxCompare.style.setProperty("--compare-pos", `${e.target.value}%`);
    });

    document.addEventListener("keydown", (e) => {
      if (dom.lightbox.hidden) return;
      if (e.key === "Escape") {
        closeLightbox();
      } else if (state.lightboxMode === "gallery" && state.lightboxGallery.length > 1) {
        const site = SITES.find((s) => s.id === state.selectedSiteId);
        if (!site) return;
        if (e.key === "ArrowLeft") {
          state.lightboxIndex -= 1;
          renderLightboxView(site);
        } else if (e.key === "ArrowRight") {
          state.lightboxIndex += 1;
          renderLightboxView(site);
        }
      }
    });

    dom.tableSearchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderAll();
    });

    dom.sortHeaders.forEach((th) => {
      th.addEventListener("click", () => {
        const key = th.dataset.sort;
        if (state.sortKey === key) {
          state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
        } else {
          state.sortKey = key;
          state.sortDir = "asc";
        }
        renderAll();
      });
    });

    dom.sitesTableBody.addEventListener("click", (e) => {
      const row = e.target.closest("tr[data-site-id]");
      if (!row) return;
      selectSite(row.dataset.siteId, { flyTo: true });
    });

    dom.btnExportCsv.addEventListener("click", exportFilteredCsv);
    dom.btnCloseToast.addEventListener("click", () => {
      dom.mapToast.hidden = true;
    });
  }

  // =========================================================================
  // 15. 啟動初始化
  // =========================================================================
  function syncTopbarHeight() {
    const header = document.querySelector(".topbar");
    if (!header) return;
    const h = Math.ceil(header.getBoundingClientRect().height);
    if (h > 0) {
      document.documentElement.style.setProperty("--topbar-h", `${h}px`);
    }
  }

  syncTopbarHeight();
  window.addEventListener("resize", syncTopbarHeight);
  if (typeof ResizeObserver === "function") {
    const topbarEl = document.querySelector(".topbar");
    if (topbarEl) {
      new ResizeObserver(syncTopbarHeight).observe(topbarEl);
    }
  }

  setModernBaseLayer(state.baseLayerKey);
  buildFilterChips();
  bindEvents();
  renderAll();
})();
