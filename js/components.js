/* ==========================================================================
   Shared Components: Store & Branch Context, Navbar, Store Switcher Drawer,
   Dynamic Story Page Renderer, Store Footer w/ Live Calendar & Utilities
   ========================================================================== */

(function () {
  const data = window.TONGAN_DATA;
  if (!data) return;

  const STORAGE_STORE_KEY = "tongan_active_store";
  const STORAGE_BRANCH_KEY = "tongan_active_branch";
  const STORAGE_MEMBER_KEY = "tongan_member_name";
  const MOBILE_NAV_MQ = window.matchMedia("(max-width: 720px)");

  function readQuery() {
    try {
      return new URLSearchParams(window.location.search);
    } catch (_) {
      return new URLSearchParams("");
    }
  }

  function safeStorageGet(key) {
    try {
      return localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (_) {}
  }

  function getStoreId() {
    const qStore = readQuery().get("store");
    if (qStore && data.stores[qStore]) {
      safeStorageSet(STORAGE_STORE_KEY, qStore);
      return qStore;
    }
    const saved = safeStorageGet(STORAGE_STORE_KEY);
    if (saved && data.stores[saved]) return saved;
    return "tongan";
  }

  function getBranch(store) {
    const branches = store.branches || [];
    const qBranch = readQuery().get("branch");
    if (qBranch) {
      const foundQuery = branches.find((b) => b.id === qBranch);
      if (foundQuery) {
        safeStorageSet(STORAGE_BRANCH_KEY, foundQuery.id);
        return foundQuery;
      }
    }
    const savedBranch = safeStorageGet(STORAGE_BRANCH_KEY);
    if (savedBranch) {
      const foundSaved = branches.find((b) => b.id === savedBranch);
      if (foundSaved) return foundSaved;
    }
    return branches[0];
  }

  function getCurrent() {
    const storeId = getStoreId();
    const store = data.stores[storeId] || data.stores.tongan;
    const branch = getBranch(store);
    return {
      storeId: store.id,
      branchId: branch ? branch.id : "",
      store,
      branch
    };
  }

  function buildUrl(href, storeId, branchId) {
    const [baseWithQuery, hash] = href.split("#");
    const [pathname, rawQuery] = baseWithQuery.split("?");
    const params = new URLSearchParams(rawQuery || "");
    if (storeId) params.set("store", storeId);
    if (branchId) params.set("branch", branchId);
    const qs = params.toString();
    return `${pathname}${qs ? "?" + qs : ""}${hash ? "#" + hash : ""}`;
  }

  function isHomePage() {
    const path = (window.location.pathname || "").toLowerCase();
    return path.endsWith("/") || path.endsWith("index.html") || path === "";
  }

  function applyLogoStyle(imgEl, logoStyle) {
    if (!imgEl) return;
    imgEl.classList.remove("logo-light-card", "logo-bw-invert");
    if (logoStyle === "light-card") imgEl.classList.add("logo-light-card");
    if (logoStyle === "bw-invert") imgEl.classList.add("logo-bw-invert");
  }

  function navigateToStore(storeId, branchId, options) {
    const store = data.stores[storeId];
    if (!store) return;
    const branch =
      (branchId && store.branches.find((b) => b.id === branchId)) || store.branches[0];

    safeStorageSet(STORAGE_STORE_KEY, store.id);
    if (branch) safeStorageSet(STORAGE_BRANCH_KEY, branch.id);

    const stayOnHome = options && options.stayOnHome;
    if (isHomePage() && stayOnHome) {
      try {
        const nextUrl = buildUrl("index.html", store.id, branch ? branch.id : "");
        window.history.replaceState(null, "", nextUrl);
      } catch (_) {}

      renderNavbar();
      renderFooter();
      window.dispatchEvent(
        new CustomEvent("tongan:store-changed", {
          detail: { storeId: store.id, branchId: branch ? branch.id : "", store, branch }
        })
      );
      showToast(`已切換至：${store.name}${branch ? " ・ " + branch.name : ""}`);
      return;
    }

    const targetHref = buildUrl(
      window.location.pathname.split("/").pop() || "index.html",
      store.id,
      branch ? branch.id : ""
    );

    if (window.TongAnTransition) {
      window.TongAnTransition.go(targetHref, {
        en: store.enName,
        zh: `${store.fullName}${branch ? "・" + branch.name : ""}`
      });
    } else {
      window.location.href = targetHref;
    }
  }

  window.TongAnStore = {
    getCurrent,
    buildUrl,
    navigateToStore,
    applyLogoStyle,
    refreshFooter: renderFooter,
    refreshNavbar: renderNavbar
  };

  /* ---------- 1. Shared Navbar & Store/Branch Switcher Drawer ---------- */
  function renderNavbar() {
    const mount = document.getElementById("siteHeaderMount");
    if (!mount) return;

    const activePage = mount.dataset.active || "home";
    const isTransparent = mount.dataset.transparent === "true";
    const ctx = getCurrent();
    const { store, branch, storeId, branchId } = ctx;
    const memberName = safeStorageGet(STORAGE_MEMBER_KEY);
    const loginNavLabel = memberName || "log in";
    const isMobileViewport = MOBILE_NAV_MQ.matches;

    const navCenterHTML = data.navLinks
      .map(
        (item) => `
          <a
            href="${buildUrl(item.href, storeId, branchId)}"
            class="nav-link ${activePage === item.id ? "active" : ""}"
            data-loader-en="${store.enName}"
            data-loader-zh="${store.name}・${item.zh}"
          >${item.label}</a>
        `
      )
      .join("");

    const mobileTopLogoHTML = isMobileViewport
      ? `
        <a
          href="${buildUrl("index.html", storeId, branchId)}"
          aria-label="回首頁"
          data-loader-en="HOME"
          data-loader-zh="品牌首頁"
          style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:inline-flex;align-items:center;justify-content:center;z-index:2;"
        >
          <img
            src="PNG/上面.png"
            alt="GOURMET"
            style="height:42px;width:auto;max-width:132px;object-fit:contain;display:block;"
          />
        </a>
      `
      : "";

    const storeButtonsHTML = data.storeOrder
      .map((id) => {
        const item = data.stores[id];
        if (!item) return "";
        const isCurrent = id === storeId;
        return `
          <button
            type="button"
            class="drawer-store-btn ${isCurrent ? "is-active" : ""}"
            data-switch-store="${id}"
            aria-pressed="${isCurrent ? "true" : "false"}"
          >
            <span class="drawer-store-dot"></span>
            <span class="drawer-store-name">${item.name}</span>
          </button>
        `;
      })
      .join("");

    const branchButtonsHTML = (store.branches || [])
      .map((b) => {
        const isCurrent = b.id === branchId;
        return `
          <button
            type="button"
            class="drawer-branch-btn ${isCurrent ? "is-active" : ""}"
            data-switch-branch="${b.id}"
            aria-pressed="${isCurrent ? "true" : "false"}"
          >${b.name}</button>
        `;
      })
      .join("");

    const drawerLinksHTML = [
      ...data.navLinks,
      { id: "login", label: loginNavLabel, zh: "會員專區", href: "login.html", loaderEn: "GOURNET", loaderZh: "會員專區" }
    ]
      .map(
        (item) => `
          <a
            href="${item.id === "login" ? "login.html" : buildUrl(item.href, storeId, branchId)}"
            class="${activePage === item.id ? "active" : ""}"
            data-loader-en="${item.id === "login" ? "GOURNET" : store.enName}"
            data-loader-zh="${item.id === "login" ? "會員專區 · 雲端訂位同步" : `${store.name}・${item.zh}`}"
          >
            <span>${item.label}</span>
            <span class="zh">${item.zh}</span>
          </a>
        `
      )
      .join("");

    const logoClass =
      store.logoStyle === "light-card"
        ? "logo-light-card"
        : store.logoStyle === "bw-invert"
        ? "logo-bw-invert"
        : "";

    mount.innerHTML = `
      <header class="site-navbar ${isTransparent ? "navbar-transparent" : ""}" id="siteNavbar">
        <div class="nav-left">
          <button class="hamburger-btn" id="openDrawerBtn" aria-label="開啟切換店家與分店選單" aria-expanded="false">
            <span></span>
            <span></span>
            <span></span>
          </button>
          <a href="${buildUrl("index.html", storeId, branchId)}" class="nav-brand-mini nav-brand-mini--icon" aria-label="回首頁" data-loader-en="HOME" data-loader-zh="品牌首頁">
            <img src="PNG/只有下面.png" alt="HOME" />
          </a>
        </div>

        <nav class="nav-center" aria-label="主導覽列">
          ${navCenterHTML}
        </nav>

        ${mobileTopLogoHTML}

        <div class="nav-right">
          <a
            href="login.html"
            class="nav-link ${activePage === "login" ? "active" : ""}"
            data-loader-en="GOURNET"
            data-loader-zh="會員專區 · 雲端訂位同步"
          >${loginNavLabel}</a>
        </div>
      </header>

      <div class="drawer-backdrop" id="drawerBackdrop"></div>
      <aside class="site-drawer" id="siteDrawer" aria-label="切換店家與分店選單">
        <div>
          <div class="drawer-header">
            <a href="${buildUrl("index.html", storeId, branchId)}" class="nav-brand-mini" data-loader-en="HOME" data-loader-zh="品牌首頁">
              <img src="${store.logo}" alt="${store.name} Logo" class="${logoClass}" />
              <span>${store.fullName}</span>
            </a>
            <button class="drawer-close" id="closeDrawerBtn" aria-label="關閉選單">&times;</button>
          </div>

          <div class="drawer-switcher-block">
            <div class="drawer-section-title">選擇店家 · BRANDS</div>
            <div class="drawer-store-grid" id="drawerStoreGrid">
              ${storeButtonsHTML}
            </div>

            <div class="drawer-section-title" style="margin-top:18px;">切換分店 · BRANCHES</div>
            <div class="drawer-branch-list" id="drawerBranchList">
              ${branchButtonsHTML}
            </div>
          </div>

          <nav class="drawer-nav">${drawerLinksHTML}</nav>
        </div>

        <div class="drawer-footer">
          <strong>${store.name}・${branch ? branch.name : "門市資訊"}</strong>
          <div>${branch ? branch.address : ""}</div>
          <div>TEL：${branch ? branch.phone : ""}</div>
          <div>${branch && branch.hours ? branch.hours.join(" / ") : ""}</div>
        </div>
      </aside>
    `;

    const navbar = document.getElementById("siteNavbar");
    const drawer = document.getElementById("siteDrawer");
    const backdrop = document.getElementById("drawerBackdrop");
    const openBtn = document.getElementById("openDrawerBtn");
    const closeBtn = document.getElementById("closeDrawerBtn");
    const storeGrid = document.getElementById("drawerStoreGrid");
    const branchList = document.getElementById("drawerBranchList");

    const onScroll = () => {
      navbar.classList.toggle("scrolled", window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const openDrawer = () => {
      drawer.classList.add("open");
      backdrop.classList.add("open");
      openBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    };

    const closeDrawer = () => {
      drawer.classList.remove("open");
      backdrop.classList.remove("open");
      openBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    };

    openBtn.addEventListener("click", openDrawer);
    closeBtn.addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", closeDrawer);
    document.addEventListener("tongan:close-drawer", closeDrawer);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("open")) {
        closeDrawer();
      }
    });

    if (storeGrid) {
      storeGrid.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-switch-store]");
        if (!btn) return;
        const nextStoreId = btn.dataset.switchStore;
        if (isHomePage()) {
          navigateToStore(nextStoreId, null, { stayOnHome: true });
          const refreshedDrawer = document.getElementById("siteDrawer");
          const refreshedBackdrop = document.getElementById("drawerBackdrop");
          if (refreshedDrawer && refreshedBackdrop) {
            refreshedDrawer.classList.add("open");
            refreshedBackdrop.classList.add("open");
            document.body.style.overflow = "hidden";
          }
        } else {
          navigateToStore(nextStoreId, null);
        }
      });
    }

    if (branchList) {
      branchList.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-switch-branch]");
        if (!btn) return;
        const nextBranchId = btn.dataset.switchBranch;
        if (isHomePage()) {
          navigateToStore(storeId, nextBranchId, { stayOnHome: true });
          const refreshedDrawer = document.getElementById("siteDrawer");
          const refreshedBackdrop = document.getElementById("drawerBackdrop");
          if (refreshedDrawer && refreshedBackdrop) {
            refreshedDrawer.classList.add("open");
            refreshedBackdrop.classList.add("open");
            document.body.style.overflow = "hidden";
          }
        } else {
          navigateToStore(storeId, nextBranchId);
        }
      });
    }
  }

  /* ---------- 2. Dynamic Story Page Renderer (story.html) ---------- */
  function renderStoryPage() {
    const chaptersMount = document.getElementById("storyChaptersMount");
    if (!chaptersMount) return;

    const { store, storeId, branchId } = getCurrent();
    const story = store.story;
    if (!story) return;

    document.title = `品牌故事｜${store.fullName} ${store.enName}`;

    const heroBg = document.getElementById("storyHeroBg");
    const heroLogo = document.getElementById("storyHeroLogo");
    const heroTitle = document.getElementById("storyHeroTitle");
    const heroDots = document.getElementById("storyHeroDots");

    if (heroBg) heroBg.style.backgroundImage = `url("${story.heroBg}")`;
    if (heroLogo) {
      heroLogo.src = store.logo;
      heroLogo.alt = `${store.fullName} Logo`;
      applyLogoStyle(heroLogo, store.logoStyle);
    }
    if (heroTitle) heroTitle.textContent = story.heroTitle;

    if (heroDots) {
      heroDots.innerHTML = story.chapters
        .map(
          (ch, idx) =>
            `<a href="#${ch.id}" class="${idx === 0 ? "active" : ""}" title="${ch.dotTitle}"></a>`
        )
        .join("");
    }

    const manifestoSealImg = document.getElementById("manifestoSealImg");
    const manifestoTitle = document.getElementById("manifestoTitle");
    const manifestoSlogan = document.getElementById("manifestoSlogan");
    const manifestoDesc = document.getElementById("manifestoDesc");

    if (manifestoSealImg) {
      manifestoSealImg.src = store.logo;
      manifestoSealImg.alt = `${store.fullName} Logo`;
      applyLogoStyle(manifestoSealImg, store.logoStyle);
    }
    if (manifestoTitle) manifestoTitle.textContent = story.manifestoTitle;
    if (manifestoSlogan) manifestoSlogan.textContent = story.manifestoSlogan;
    if (manifestoDesc) manifestoDesc.textContent = story.manifestoDesc;

    chaptersMount.innerHTML = story.chapters
      .map((ch, idx) => {
        const mediaLeft = idx % 2 === 1;
        return `
          <section class="story-chapter" id="${ch.id}">
            <div class="container">
              <div class="chapter-grid ${mediaLeft ? "media-left" : ""}">
                ${
                  mediaLeft
                    ? `
                      <div class="chapter-media reveal reveal-left">
                        <img src="${ch.image}" alt="${ch.alt}" loading="lazy" />
                      </div>
                      <div class="chapter-copy reveal reveal-right reveal-delay-1">
                        <div class="chapter-index">${ch.index}</div>
                        <h2 class="chapter-title">${ch.title}</h2>
                        <p>${ch.text}</p>
                      </div>
                    `
                    : `
                      <div class="chapter-copy reveal reveal-left">
                        <div class="chapter-index">${ch.index}</div>
                        <h2 class="chapter-title">${ch.title}</h2>
                        <p>${ch.text}</p>
                      </div>
                      <div class="chapter-media reveal reveal-right reveal-delay-1">
                        <img src="${ch.image}" alt="${ch.alt}" loading="lazy" />
                      </div>
                    `
                }
              </div>
            </div>
          </section>
        `;
      })
      .join("");

    const ctaTitle = document.getElementById("storyCtaTitle");
    const ctaDesc = document.getElementById("storyCtaDesc");
    const ctaMenuLink = document.getElementById("storyCtaMenuLink");
    const ctaReserveLink = document.getElementById("storyCtaReserveLink");

    if (ctaTitle) ctaTitle.textContent = story.ctaTitle;
    if (ctaDesc) ctaDesc.textContent = story.ctaDesc;
    if (ctaMenuLink) {
      ctaMenuLink.href = buildUrl("menu.html", storeId, branchId);
      ctaMenuLink.dataset.loaderEn = store.enName;
      ctaMenuLink.dataset.loaderZh = `${store.name}・精選菜單`;
    }
    if (ctaReserveLink) {
      ctaReserveLink.href = buildUrl("reservation.html", storeId, branchId);
      ctaReserveLink.dataset.loaderEn = store.enName;
      ctaReserveLink.dataset.loaderZh = `${store.name}・線上預約`;
    }
  }

  /* ---------- 3. Shared Store Footer w/ Interactive Calendar ---------- */
  function renderFooter() {
    const mount = document.getElementById("siteFooterMount");
    if (!mount) return;

    const { store, branch } = getCurrent();
    const cal = (branch && branch.calendar) || data.calendar;
    const weekdays = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

    let daysHTML = "";
    for (let i = 0; i < cal.startWeekday; i++) {
      daysHTML += `<div class="cal-day empty" aria-hidden="true"></div>`;
    }
    for (let d = 1; d <= cal.daysInMonth; d++) {
      const isClosed = cal.closedDays.includes(d);
      const isSelected = d === cal.defaultDay;
      daysHTML += `
        <button
          type="button"
          class="cal-day ${isClosed ? "closed" : ""} ${isSelected ? "selected" : ""}"
          data-day="${d}"
          data-closed="${isClosed ? "1" : "0"}"
          title="${cal.monthNumber}月${d}日 ${isClosed ? "店休（未營業）" : "正常營業"}"
        >
          <span>${d}</span>
          <span class="cal-sub">${isClosed ? "休" : "營"}</span>
        </button>
      `;
    }

    mount.innerHTML = `
      <footer class="site-footer" id="contact">
        <div class="container">
          <div class="footer-grid">
            <div class="reveal is-visible">
              <h3 class="footer-block-title">聯絡資訊（${store.name}・${branch.name}）</h3>
              <ul class="footer-info-list">
                <li><a href="tel:${branch.phone.replace(/\s+/g, "")}">${branch.phone}</a></li>
                <li>${branch.address}</li>
              </ul>

              <h3 class="footer-block-title">營業時間</h3>
              <div class="footer-hours">
                ${branch.hours.map((h) => `<span>${h}</span>`).join("")}
              </div>
            </div>

            <div class="reveal is-visible reveal-delay-1">
              <a
                href="${branch.mapUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="footer-map-card"
                aria-label="在 Google 地圖開啟 ${store.fullName} ${branch.name}"
              >
                <img src="${branch.mapImage}" alt="${store.fullName} 門市位置地圖" />
                <span class="map-pin-badge" aria-hidden="true"></span>
                <span class="map-hover-pill">開啟 Google 地圖導航 →</span>
              </a>
            </div>

            <div class="footer-calendar reveal is-visible reveal-delay-2">
              <div class="cal-weekdays">
                ${weekdays.map((w) => `<span>${w}</span>`).join("")}
              </div>
              <div class="cal-days" id="footerCalDays">${daysHTML}</div>
              <div class="cal-footer">
                <div class="cal-month-label">
                  <span class="cal-month-num">${cal.monthNumber}</span>
                  <span class="cal-month-name">月 ${cal.monthEn}</span>
                </div>
                <button
                  type="button"
                  id="calStatusBadge"
                  class="cal-status-badge is-open"
                  title="點擊日曆日期查看營業狀態"
                >營業中</button>
              </div>
              <div class="cal-hint" id="calHintText">點選日期可查看當日營業／店休狀態</div>
            </div>
          </div>
        </div>
      </footer>
    `;

    const daysWrap = document.getElementById("footerCalDays");
    const statusBadge = document.getElementById("calStatusBadge");
    const hintText = document.getElementById("calHintText");

    if (daysWrap && statusBadge) {
      daysWrap.addEventListener("click", (e) => {
        const btn = e.target.closest(".cal-day[data-day]");
        if (!btn) return;

        daysWrap.querySelectorAll(".cal-day.selected").forEach((el) => el.classList.remove("selected"));
        btn.classList.add("selected");

        const day = btn.dataset.day;
        const isClosed = btn.dataset.closed === "1";

        statusBadge.textContent = isClosed ? "未營業" : "營業中";
        statusBadge.classList.toggle("is-closed", isClosed);
        statusBadge.classList.toggle("is-open", !isClosed);
        hintText.textContent = isClosed
          ? `${cal.monthNumber} 月 ${day} 日為例行公休日，歡迎預約其他時段`
          : `${cal.monthNumber} 月 ${day} 日正常營業（${branch.hours.join(" / ")}）`;
      });
    }
  }

  /* ---------- 4. Scroll Reveal Observer ---------- */
  function initScrollReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ---------- 5. Subtle Magnetic Effect for Signature CTA Buttons ---------- */
  function initMagneticButtons() {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    document.querySelectorAll("[data-magnetic]").forEach((el) => {
      const strength = parseFloat(el.dataset.magnetic) || 0.25;
      el.addEventListener("mousemove", (e) => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * strength;
        const y = (e.clientY - rect.top - rect.height / 2) * strength;
        el.style.transform = `translate(${x}px, ${y}px)`;
      });
      el.addEventListener("mouseleave", () => {
        el.style.transform = "";
      });
    });
  }

  /* ---------- 6. Global Toast Utility ---------- */
  let toastTimer;
  function showToast(message) {
    let toast = document.getElementById("siteToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "siteToast";
      toast.className = "site-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      toast.innerHTML = `<span class="site-toast-dot"></span><span id="siteToastText"></span>`;
      document.body.appendChild(toast);
    }
    const textEl = document.getElementById("siteToastText");
    textEl.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3200);
  }

  window.TongAnUI = {
    showToast,
    refreshReveal: initScrollReveal
  };

  window.addEventListener("tongan:auth-changed", () => {
    renderNavbar();
  });

  if (typeof MOBILE_NAV_MQ.addEventListener === "function") {
    MOBILE_NAV_MQ.addEventListener("change", () => renderNavbar());
  } else if (typeof MOBILE_NAV_MQ.addListener === "function") {
    MOBILE_NAV_MQ.addListener(() => renderNavbar());
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderNavbar();
    renderStoryPage();
    renderFooter();
    initScrollReveal();
    initMagneticButtons();
  });
})();