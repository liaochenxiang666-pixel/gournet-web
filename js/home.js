/* ==========================================================================
   Homepage Virtual-Scroll Dual-Column Carousel Engine
   - Desktop: 4 Brands × 3 Slides Each = 12 Works (通庵 → POWER BEEF → 伊禾白湯 → 竣師父)
   - Mobile (<= 992px): 4 Brands × 1 Slide Each = 4 Works (滑一次換一家店、顯示店名)
   - Auto-Play (4s) + Wheel/Touch/Keyboard Scroll + Right 4-Logo Rail Sync
   ========================================================================== */

(function () {
  const stage = document.getElementById("mimomStage");
  const mainViewport = document.getElementById("mimomMainViewport");
  const subViewport = document.getElementById("mimomSubViewport");
  const ambientGlow = document.getElementById("mimomAmbientGlow");
  const ctaBtn = document.getElementById("mimomCtaBtn");
  const verticalTrack = document.getElementById("verticalEditorialTrack");
  const titleEl = document.getElementById("mimomWorkTitle");
  const linesEl = document.getElementById("verticalPoeticLines");
  const brandBtns = document.querySelectorAll("[data-brand-btn]");

  if (!stage || !mainViewport || !subViewport) return;

  const MOBILE_MQ = window.matchMedia("(max-width: 992px)");
  const isMobileRwd = MOBILE_MQ.matches;

  const MOBILE_BRAND_TITLES = {
    tongan: "通庵熟成咖哩",
    powerbeef: "BEEF\nPOWER",
    yihe: "伊禾白湯",
    junshifu: "竣師父牛肉麵"
  };

  /* 4 Brands × 3 Photos Each (每家店第 1 張皆為店名) */
  const ALL_WORKS = [
    /* ===== 1. 通庵熟成咖哩 (3 張) ===== */
    {
      id: "tongan-1",
      brand: "tongan",
      title: "通庵",
      lines: [
        "熟成，才是美味的關鍵",
        "十年，成就一碗咖哩飯",
        "最用心的咖哩，給最值得的你"
      ],
      href: "menu.html",
      loaderEn: "TONG AN CURRY",
      loaderZh: "進入通庵熟成世界",
      accent: "#dc3f2f",
      glow: "rgba(220, 63, 47, 0.16)",
      mainImage: "PNG/螢幕擷取畫面 2026-12-04 000037.png",
      subImage: "PNG/storefront.jpg",
      thumbs: {
        top: { src: "PNG/20210828155321_96.jpg", isSeal: false },
        left: { src: "PNG/20210828155328_67.jpg", isSeal: false },
        right: { src: "PNG/螢幕擷取畫面 2026-12-03 234507.png", isSeal: false }
      }
    },
    {
      id: "tongan-2",
      brand: "tongan",
      title: "牛肉熟成",
      lines: [
        "二十八天香料靜置熟成",
        "軟嫩燉牛佐流心半熟蛋",
        "歲月醞釀出的極致風味"
      ],
      href: "menu.html#beef",
      loaderEn: "TONG AN CURRY",
      loaderZh: "牛肉熟成咖哩",
      accent: "#b82025",
      glow: "rgba(184, 32, 37, 0.18)",
      mainImage: "PNG/螢幕擷取畫面 2026-12-03 234401.png",
      subImage: "PNG/20210828155307_39.jpg",
      thumbs: {
        top: { src: "PNG/螢幕擷取畫面 2026-12-03 234507.png", isSeal: false },
        left: { src: "PNG/20210828155309_89.jpg", isSeal: false },
        right: { src: "PNG/20210828155328_67.jpg", isSeal: false }
      }
    },
    {
      id: "tongan-3",
      brand: "tongan",
      title: "綜合熟成",
      lines: [
        "牛與雞的雙重飽滿口感",
        "淋上自製大紅袍花椒油",
        "辛香微麻與甘甜的平衡"
      ],
      href: "menu.html#mixed",
      loaderEn: "TONG AN CURRY",
      loaderZh: "綜合熟成咖哩",
      accent: "#c94a28",
      glow: "rgba(201, 74, 40, 0.17)",
      mainImage: "PNG/20210828155321_96.jpg",
      subImage: "PNG/20220115700073.jpg",
      thumbs: {
        top: { src: "PNG/螢幕擷取畫面 2026-12-04 000037.png", isSeal: false },
        left: { src: "PNG/20210828155309_89.jpg", isSeal: false },
        right: { src: "PNG/20210828155307_39.jpg", isSeal: false }
      }
    },

    /* ===== 2. POWER BEEF (3 張) ===== */
    {
      id: "powerbeef-1",
      brand: "powerbeef",
      title: "BEEF\nPOWER",
      lines: [
        "日式烤牛肉飯小酒館",
        "低溫慢烤鎖住粉嫩肉汁",
        "入夜微醺的肉食殿堂"
      ],
      href: "menu.html",
      loaderEn: "POWER BEEF",
      loaderZh: "POWER BEEF・烤牛肉專門店",
      accent: "#b52b20",
      glow: "rgba(181, 43, 32, 0.19)",
      mainImage: "PNG/taipeifood-powerbeef-8.jpg",
      subImage: "PNG/images (4).jpg",
      thumbs: {
        top: { src: "PNG/images (4).jpg", isSeal: false },
        left: { src: "PNG/images (5).jpg", isSeal: false },
        right: { src: "PNG/images (3).jpg", isSeal: false }
      }
    },
    {
      id: "powerbeef-2",
      brand: "powerbeef",
      title: "土豪牛丼",
      lines: [
        "金箔海膽與爆漿鮭魚卵",
        "低溫熟成炙燒烤牛肉丼",
        "POWER BEEF 的奢華饗宴"
      ],
      href: "menu.html#pb-tuhao",
      loaderEn: "POWER BEEF",
      loaderZh: "招牌土豪烤牛肉丼",
      accent: "#cf2e22",
      glow: "rgba(207, 46, 34, 0.2)",
      mainImage: "PNG/0183ef9c-282c-4ad9-87c1-f7759e2d9f0b_i_image.jpg",
      subImage: "PNG/images (2).jpg",
      thumbs: {
        top: { src: "PNG/images (2).jpg", isSeal: false },
        left: { src: "PNG/images (3).jpg", isSeal: false },
        right: { src: "PNG/images (4).jpg", isSeal: false }
      }
    },
    {
      id: "powerbeef-3",
      brand: "powerbeef",
      title: "玉子牛三明治",
      lines: [
        "厚切高湯玉子燒配烤牛",
        "酥烤吐司夾滿粉嫩肉香",
        "小酒館人氣必點逸品"
      ],
      href: "menu.html#pb-sandwich",
      loaderEn: "POWER BEEF",
      loaderZh: "厚切玉子燒烤牛三明治",
      accent: "#c43824",
      glow: "rgba(196, 56, 36, 0.19)",
      mainImage: "PNG/images (5).jpg",
      subImage: "PNG/images (3).jpg",
      thumbs: {
        top: { src: "PNG/0183ef9c-282c-4ad9-87c1-f7759e2d9f0b_i_image.jpg", isSeal: false },
        left: { src: "PNG/images (2).jpg", isSeal: false },
        right: { src: "PNG/taipeifood-powerbeef-8.jpg", isSeal: false }
      }
    },

    /* ===== 3. 伊禾白湯 (3 張) ===== */
    {
      id: "yihe-1",
      brand: "yihe",
      title: "伊禾白湯",
      lines: [
        "信義巷弄板前拉麵",
        "入座先奉湯頭試飲",
        "每日限量四十碗的溫度"
      ],
      href: "menu.html",
      loaderEn: "YI HE RAMEN",
      loaderZh: "伊禾白湯・精選菜單",
      accent: "#d93b2b",
      glow: "rgba(217, 59, 43, 0.18)",
      mainImage: "PNG/伊禾白湯食物1.png",
      subImage: "PNG/伊禾白湯店門口.jpg",
      thumbs: {
        top: { src: "PNG/伊禾白湯食物2.png", isSeal: false },
        left: { src: "PNG/伊禾白湯食物3.png", isSeal: false },
        right: { src: "PNG/伊禾白湯置換頁1.jpg", isSeal: false }
      }
    },
    {
      id: "yihe-2",
      brand: "yihe",
      title: "黃金雞湯",
      lines: [
        "慢熬乳化金黃雞白湯",
        "生食干貝與舒肥嫩雞",
        "隨季節更迭的板前滋味"
      ],
      href: "menu.html#yihe-golden",
      loaderEn: "YI HE RAMEN",
      loaderZh: "黃金濃醇雞白湯干貝拉麵",
      accent: "#d98a2b",
      glow: "rgba(217, 138, 43, 0.18)",
      mainImage: "PNG/伊禾白湯食物2.png",
      subImage: "PNG/伊禾白湯老闆.jpg",
      thumbs: {
        top: { src: "PNG/伊禾白湯置換頁3.jpg", isSeal: false },
        left: { src: "PNG/為什麼做拉麵.jpg", isSeal: false },
        right: { src: "PNG/伊禾白湯置換頁2.jpg", isSeal: false }
      }
    },
    {
      id: "yihe-3",
      brand: "yihe",
      title: "海藍干貝",
      lines: [
        "季節限定湛藍海味湯色",
        "炙煎干貝與爆漿鮭魚卵",
        "板前職人的創意代表作"
      ],
      href: "menu.html#yihe-ocean",
      loaderEn: "YI HE RAMEN",
      loaderZh: "海藍干貝鮭魚卵限定拉麵",
      accent: "#2d7da8",
      glow: "rgba(45, 125, 168, 0.2)",
      mainImage: "PNG/伊禾白湯食物3.png",
      subImage: "PNG/為什麼做拉麵.jpg",
      thumbs: {
        top: { src: "PNG/伊禾白湯食物1.png", isSeal: false },
        left: { src: "PNG/伊禾白湯店門口.jpg", isSeal: false },
        right: { src: "PNG/伊禾白湯置換頁3.jpg", isSeal: false }
      }
    },

    /* ===== 4. 竣師父牛肉麵 (3 張) ===== */
    {
      id: "junshifu-1",
      brand: "junshifu",
      title: "竣師父",
      lines: [
        "牛骨慢熬甘醇紅燒湯",
        "厚切牛腱與酥脆老油條",
        "一碗匠心的精品牛肉麵"
      ],
      href: "menu.html",
      loaderEn: "MASTER JIM",
      loaderZh: "竣師父牛肉麵・精選菜單",
      accent: "#b82025",
      glow: "rgba(184, 32, 37, 0.18)",
      mainImage: "PNG/竣師傅食物1.jpg",
      subImage: "PNG/竣師傅店門口.jpg",
      thumbs: {
        top: { src: "PNG/竣師傅食物2.jpg", isSeal: false },
        left: { src: "PNG/竣師傅食物3.jpg", isSeal: false },
        right: { src: "PNG/竣師傅置換頁1.jpg", isSeal: false }
      }
    },
    {
      id: "junshifu-2",
      brand: "junshifu",
      title: "清燉牛肋",
      lines: [
        "清甜牛骨慢火細燉",
        "厚實牛肋配手工麵條",
        "純粹回甘的溫潤滋味"
      ],
      href: "menu.html#jun-clear",
      loaderEn: "MASTER JIM",
      loaderZh: "清燉牛肋牛肉麵",
      accent: "#c98b32",
      glow: "rgba(201, 139, 50, 0.18)",
      mainImage: "PNG/竣師傅食物2.jpg",
      subImage: "PNG/竣師父老闆.jpg",
      thumbs: {
        top: { src: "PNG/竣師傅置換頁2.jpg", isSeal: false },
        left: { src: "PNG/為什麼做牛肉麵.jpg", isSeal: false },
        right: { src: "PNG/竣師傅置換頁3.png", isSeal: false }
      }
    },
    {
      id: "junshifu-3",
      brand: "junshifu",
      title: "濃醇白湯",
      lines: [
        "乳白濃郁牛骨精華湯底",
        "膠質滿滿的溫潤湯頭",
        "暖心暖胃的匠心饗宴"
      ],
      href: "menu.html#jun-mixed",
      loaderEn: "MASTER JIM",
      loaderZh: "濃醇白湯牛肉麵",
      accent: "#b56a28",
      glow: "rgba(181, 106, 40, 0.18)",
      mainImage: "PNG/竣師傅食物3.jpg",
      subImage: "PNG/為什麼做牛肉麵.jpg",
      thumbs: {
        top: { src: "PNG/竣師傅食物1.jpg", isSeal: false },
        left: { src: "PNG/竣師傅店門口.jpg", isSeal: false },
        right: { src: "PNG/竣師傅置換頁1.jpg", isSeal: false }
      }
    }
  ];

  // 手機 RWD：每家店只取 1 張代表輪播，滑一次換一家店，並顯示店名
  const WORKS = isMobileRwd
    ? ["tongan", "powerbeef", "yihe", "junshifu"].map((brandId) => {
        const firstWork = ALL_WORKS.find((w) => w.brand === brandId);
        return {
          ...firstWork,
          title: MOBILE_BRAND_TITLES[brandId] || firstWork.title
        };
      })
    : ALL_WORKS;

  const handleBreakpointChange = () => window.location.reload();
  if (typeof MOBILE_MQ.addEventListener === "function") {
    MOBILE_MQ.addEventListener("change", handleBreakpointChange);
  } else if (typeof MOBILE_MQ.addListener === "function") {
    MOBILE_MQ.addListener(handleBreakpointChange);
  }

  const COUNT = WORKS.length;
  const PITCH_FACTOR = 1.24;

  const mainCards = [];
  const subCards = [];

  WORKS.forEach((work, idx) => {
    const mCard = document.createElement("div");
    mCard.className = "mimom-card";
    mCard.dataset.index = String(idx);
    mCard.innerHTML = `
      <div class="mimom-card-frame">
        <img src="${work.mainImage}" alt="${work.title}" draggable="false" />
        <div class="mimom-card-vignette"></div>
      </div>
    `;
    mainViewport.appendChild(mCard);
    mainCards.push(mCard);

    const sCard = document.createElement("div");
    sCard.className = "mimom-card";
    sCard.dataset.index = String(idx);
    sCard.innerHTML = `
      <div class="mimom-card-frame">
        <img src="${work.subImage}" alt="${work.title} 配圖" draggable="false" />
        <div class="mimom-card-vignette"></div>
      </div>
    `;
    subViewport.appendChild(sCard);
    subCards.push(sCard);
  });

  function getStoreDefaultBranch(storeId) {
    const stores = window.TONGAN_DATA && window.TONGAN_DATA.stores;
    const store = stores && stores[storeId];
    if (!store || !store.branches || !store.branches.length) return "";
    try {
      const savedBranch = localStorage.getItem("tongan_active_branch");
      if (savedBranch && store.branches.some((b) => b.id === savedBranch)) {
        return savedBranch;
      }
    } catch (_) {}
    return store.branches[0].id;
  }

  function buildStoreHref(baseHref, storeId) {
    const branchId = getStoreDefaultBranch(storeId);
    if (window.TongAnStore) {
      return window.TongAnStore.buildUrl(baseHref, storeId, branchId);
    }
    return baseHref;
  }

  function syncGlobalStoreLinks(storeId) {
    try {
      localStorage.setItem("tongan_active_store", storeId);
      const branchId = getStoreDefaultBranch(storeId);
      if (branchId) localStorage.setItem("tongan_active_branch", branchId);
    } catch (_) {}

    const navLinks = document.querySelectorAll(".nav-center .nav-link, .nav-right .nav-link, .drawer-nav a");
    navLinks.forEach((link) => {
      const rawHref = link.getAttribute("href");
      if (!rawHref) return;
      link.setAttribute("href", buildStoreHref(rawHref, storeId));
    });
  }

  let initialStoreId = "tongan";
  if (window.TongAnStore) {
    initialStoreId = window.TongAnStore.getCurrent().storeId;
  }
  const initialIndex = Math.max(0, WORKS.findIndex((w) => w.brand === initialStoreId));

  let targetIndex = initialIndex;
  let currentPos = initialIndex - 0.5;
  let activeModIndex = -1;
  let lastDirection = 1;
  let wheelLockedUntil = 0;

  function mod(n, m) {
    return ((n % m) + m) % m;
  }

  const thumbSlots = {
    top: document.getElementById("thumbTop"),
    left: document.getElementById("thumbLeft"),
    right: document.getElementById("thumbRight")
  };

  function updateCircularThumb(slotKey, thumbData, direction, instant) {
    const anchor = thumbSlots[slotKey];
    if (!anchor) return;
    const mask = anchor.querySelector(".mimom-thumb-mask");
    const glowImg = anchor.querySelector(".mimom-thumb-glow img");
    if (!mask) return;

    if (glowImg) glowImg.src = thumbData.src;

    const existingLayers = mask.querySelectorAll(".mimom-thumb-layer");

    if (instant || existingLayers.length === 0) {
      mask.innerHTML = `
        <div class="mimom-thumb-layer">
          <img src="${thumbData.src}" alt="" class="${thumbData.isSeal ? "is-seal" : ""}" draggable="false" />
        </div>
      `;
      return;
    }

    for (let i = 0; i < existingLayers.length - 1; i++) {
      existingLayers[i].remove();
    }

    const incoming = document.createElement("div");
    incoming.className = `mimom-thumb-layer ${direction >= 0 ? "is-incoming" : "is-incoming-reverse"}`;
    incoming.innerHTML = `
      <img src="${thumbData.src}" alt="" class="${thumbData.isSeal ? "is-seal" : ""}" draggable="false" />
    `;
    mask.appendChild(incoming);

    setTimeout(() => {
      const layers = mask.querySelectorAll(".mimom-thumb-layer");
      for (let i = 0; i < layers.length - 1; i++) {
        layers[i].remove();
      }
      incoming.classList.remove("is-incoming", "is-incoming-reverse");
    }, 620);
  }

  function applyTitleDisplay(titleText) {
    titleEl.textContent = titleText;
    titleEl.classList.toggle("is-compact-en", /[A-Za-z]/.test(titleText));
  }

  function syncActiveWork(newModIndex, direction, instant) {
    if (newModIndex === activeModIndex && !instant) return;
    activeModIndex = newModIndex;
    const work = WORKS[activeModIndex];

    mainCards.forEach((card, i) => {
      card.classList.toggle("is-active", i === activeModIndex);
    });

    if (ctaBtn) {
      ctaBtn.href = buildStoreHref(work.href, work.brand);
      ctaBtn.style.setProperty("--cta-bg", work.accent);
      ctaBtn.dataset.loaderEn = work.loaderEn;
      ctaBtn.dataset.loaderZh = work.loaderZh;
      ctaBtn.setAttribute("aria-label", `前往 ${work.title.replace(/\n/g, " ")}`);
    }

    if (ambientGlow) {
      ambientGlow.style.setProperty("--stage-glow", work.glow);
    }

    brandBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.brandBtn === work.brand);
    });

    syncGlobalStoreLinks(work.brand);

    const renderLinesHTML = (lines) => lines.map((line) => `<span>${line}</span>`).join("");

    if (verticalTrack && titleEl && linesEl) {
      if (instant) {
        applyTitleDisplay(work.title);
        linesEl.innerHTML = renderLinesHTML(work.lines);
      } else {
        verticalTrack.classList.add("is-swapping");
        setTimeout(() => {
          applyTitleDisplay(work.title);
          linesEl.innerHTML = renderLinesHTML(work.lines);
          verticalTrack.classList.remove("is-swapping");
        }, 160);
      }
    }

    if (isMobileRwd) {
      updateCircularThumb("right", work.thumbs.right, direction, instant);
    } else {
      updateCircularThumb("top", work.thumbs.top, direction, instant);
      setTimeout(() => updateCircularThumb("left", work.thumbs.left, direction, instant), instant ? 0 : 60);
      setTimeout(() => updateCircularThumb("right", work.thumbs.right, direction, instant), instant ? 0 : 115);
    }
  }

  function wrappedOffset(cardIndex, virtualPos) {
    let diff = cardIndex - mod(virtualPos, COUNT);
    if (diff > COUNT / 2) diff -= COUNT;
    if (diff < -COUNT / 2) diff += COUNT;
    return diff;
  }

  function jumpToIndex(desiredModIndex) {
    const diff = wrappedOffset(desiredModIndex, targetIndex);
    if (Math.abs(diff) < 0.01) return;
    lastDirection = diff >= 0 ? 1 : -1;
    targetIndex += Math.round(diff);
  }

  function jumpToBrand(storeId) {
    const targetIdx = WORKS.findIndex((w) => w.brand === storeId);
    if (targetIdx !== -1) {
      jumpToIndex(targetIdx);
    }
  }

  function tick() {
    const velocity = targetIndex - currentPos;
    currentPos += velocity * 0.135;

    if (Math.abs(velocity) < 0.0008) {
      currentPos = targetIndex;
    }

    const cardHeight = mainViewport.offsetHeight || 520;
    const pitchPx = cardHeight * PITCH_FACTOR;
    const tiltDrift = Math.max(-4.5, Math.min(4.5, velocity * 3.6));

    for (let i = 0; i < COUNT; i++) {
      const diffMain = wrappedOffset(i, currentPos);
      const yMain = diffMain * pitchPx;
      mainCards[i].style.transform = `translate3d(0, ${yMain.toFixed(2)}px, 0) rotateY(${tiltDrift.toFixed(2)}deg)`;
      mainCards[i].style.opacity = Math.abs(diffMain) > 2.2 ? "0" : "1";

      const diffSub = wrappedOffset(i, currentPos + 0.35);
      const ySub = diffSub * pitchPx;
      subCards[i].style.transform = `translate3d(0, ${ySub.toFixed(2)}px, 0) rotateY(${(-tiltDrift).toFixed(2)}deg)`;
      subCards[i].style.opacity = Math.abs(diffSub) > 2.2 ? "0" : "1";
    }

    const nearestMod = mod(Math.round(targetIndex), COUNT);
    if (nearestMod !== activeModIndex) {
      syncActiveWork(nearestMod, lastDirection, false);
    }

    requestAnimationFrame(tick);
  }

  function step(delta) {
    lastDirection = delta >= 0 ? 1 : -1;
    targetIndex += delta;
  }

  window.addEventListener(
    "wheel",
    (e) => {
      const drawer = document.getElementById("siteDrawer");
      if (drawer && drawer.classList.contains("open")) return;

      e.preventDefault();
      const now = performance.now();
      if (now < wheelLockedUntil) return;
      if (Math.abs(e.deltaY) < 12) return;

      step(e.deltaY > 0 ? 1 : -1);
      wheelLockedUntil = now + 360;
    },
    { passive: false }
  );

  let touchStartY = 0;
  let touchStartX = 0;
  stage.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length !== 1) return;
      touchStartY = e.touches[0].clientY;
      touchStartX = e.touches[0].clientX;
    },
    { passive: true }
  );

  stage.addEventListener(
    "touchend",
    (e) => {
      if (e.changedTouches.length !== 1) return;
      const dy = touchStartY - e.changedTouches[0].clientY;
      const dx = Math.abs(touchStartX - e.changedTouches[0].clientX);
      if (Math.abs(dy) > 36 && Math.abs(dy) > dx) {
        step(dy > 0 ? 1 : -1);
      }
    },
    { passive: true }
  );

  document.addEventListener("keydown", (e) => {
    const drawer = document.getElementById("siteDrawer");
    if (drawer && drawer.classList.contains("open")) return;

    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    } else if (e.key === "Enter" && document.activeElement === document.body) {
      const work = WORKS[activeModIndex];
      if (work && window.TongAnTransition) {
        window.TongAnTransition.go(buildStoreHref(work.href, work.brand), {
          en: work.loaderEn,
          zh: work.loaderZh
        });
      }
    }
  });

  mainViewport.addEventListener("click", (e) => {
    const card = e.target.closest(".mimom-card");
    if (!card) return;
    const idx = parseInt(card.dataset.index, 10);
    if (idx === activeModIndex) {
      const work = WORKS[activeModIndex];
      if (work && window.TongAnTransition) {
        window.TongAnTransition.go(buildStoreHref(work.href, work.brand), {
          en: work.loaderEn,
          zh: work.loaderZh
        });
      }
    } else {
      jumpToIndex(idx);
    }
  });

  /* Right Brand Logo Quick-Jump Switchers (4 Brands) */
  brandBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      jumpToBrand(btn.dataset.brandBtn);
    });
  });

  /* Left Drawer Store Switcher Sync */
  window.addEventListener("tongan:store-changed", (e) => {
    const storeId = e.detail && e.detail.storeId;
    if (storeId) {
      jumpToBrand(storeId);
      resetAutoPlay();
    }
  });

  /* Auto-Play Showcase Animation */
  let autoPlayTimer = null;
  function resetAutoPlay() {
    clearInterval(autoPlayTimer);
    autoPlayTimer = setInterval(() => {
      const drawer = document.getElementById("siteDrawer");
      if (!document.hidden && !(drawer && drawer.classList.contains("open"))) {
        step(1);
      }
    }, 4000);
  }
  resetAutoPlay();
  ["wheel", "touchend", "keydown", "click"].forEach((evt) => {
    window.addEventListener(evt, resetAutoPlay, { passive: true });
  });

  /* Boot */
  syncActiveWork(initialIndex, 1, true);
  requestAnimationFrame(tick);

  const revealStage = () => {
    stage.classList.add("is-ready");
  };

  if (document.documentElement.classList.contains("is-transition-entering")) {
    document.addEventListener("tongan:page-unveiled", revealStage, { once: true });
    setTimeout(revealStage, 900);
  } else {
    requestAnimationFrame(revealStage);
  }
})();