/* ==========================================================================
   Cross-Page Loading Transition Engine — 「暖簾斜幕・品牌印記」
   - Dynamically switches Logo, Brand Name & Accent Color per Store
   - Login page always uses PNG/只有下面.png & GOURNET (no store branding)
   ========================================================================== */

(function () {
  const STORAGE_KEY = "tongan_page_transition";
  const COVER_DURATION = 420;
  const HOLD_DURATION = 340;
  const UNVEIL_DELAY = 180;

  const LOGIN_LOADER_BRAND = {
    name: "GOURNET",
    logo: "PNG/只有下面.png",
    logoStyle: "transparent",
    accent: "#dc3f2f"
  };

  const LOGIN_LOADER_LABEL = {
    en: "GOURNET",
    zh: "會員專區 · 雲端訂位同步"
  };

  let isNavigating = false;

  function getPageFilename(urlStr) {
    try {
      const clean = (urlStr || "").split("#")[0].split("?")[0];
      const parts = clean.split("/");
      return parts[parts.length - 1] || "index.html";
    } catch {
      return "index.html";
    }
  }

  function getStoreFromUrl(urlStr) {
    const stores = window.TONGAN_DATA && window.TONGAN_DATA.stores;
    if (!stores) return null;

    try {
      const queryPart = urlStr && urlStr.includes("?") ? urlStr.split("?")[1].split("#")[0] : "";
      const params = new URLSearchParams(queryPart || window.location.search);
      const qStore = params.get("store");
      if (qStore && stores[qStore]) return stores[qStore];
    } catch (_) {}

    try {
      const saved = localStorage.getItem("tongan_active_store");
      if (saved && stores[saved]) return stores[saved];
    } catch (_) {}

    return stores.tongan || null;
  }

  function getLabelForFile(filename, store) {
    if (filename === "login.html") return LOGIN_LOADER_LABEL;

    const map = (window.TONGAN_DATA && window.TONGAN_DATA.pageLabels) || {};
    const fallback = map[filename] || { en: "BRANDS", zh: "職人餐飲精選" };
    if (!store) return fallback;

    const pageZhMap = {
      "index.html": store.tagline || store.fullName,
      "menu.html": `${store.name}・精選菜單`,
      "story.html": `${store.name}・品牌故事`,
      "reservation.html": `${store.name}・線上訂位`,
      "login.html": LOGIN_LOADER_LABEL.zh
    };
    return {
      en: store.enName || fallback.en,
      zh: pageZhMap[filename] || `${store.name}・${fallback.zh}`
    };
  }

  function applyLoaderBrand(loader, brandInfo) {
    if (!loader || !brandInfo) return;
    const logoEl = loader.querySelector(".loader-logo");
    if (logoEl && brandInfo.logo) {
      logoEl.src = brandInfo.logo;
      logoEl.alt = `${brandInfo.name || ""} Logo`;
      logoEl.classList.remove("logo-light-card", "logo-bw-invert");
      if (brandInfo.logoStyle === "light-card") logoEl.classList.add("logo-light-card");
      if (brandInfo.logoStyle === "bw-invert") logoEl.classList.add("logo-bw-invert");
    }
    if (brandInfo.accent) {
      loader.style.setProperty("--loader-accent", brandInfo.accent);
    }
  }

  function createLoaderDOM() {
    let loader = document.getElementById("tonganPageLoader");
    if (loader) return loader;

    const currentFile = getPageFilename(window.location.pathname);
    const isLoginPage = currentFile === "login.html";
    const activeStore = isLoginPage ? null : getStoreFromUrl("");
    let label = getLabelForFile(currentFile, activeStore);
    let brandInfo = isLoginPage
      ? { ...LOGIN_LOADER_BRAND }
      : activeStore
      ? {
          name: activeStore.name,
          logo: activeStore.logo,
          logoStyle: activeStore.logoStyle || "transparent",
          accent: activeStore.accent || "#dc3f2f"
        }
      : {
          name: "通庵",
          logo: "PNG/202612032347.png",
          logoStyle: "transparent",
          accent: "#dc3f2f"
        };

    if (!isLoginPage) {
      try {
        const saved = sessionStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed && parsed.en) {
            label = { en: parsed.en, zh: parsed.zh || label.zh };
          }
          if (parsed && parsed.logo) {
            brandInfo = {
              name: parsed.storeName || brandInfo.name,
              logo: parsed.logo,
              logoStyle: parsed.logoStyle || "transparent",
              accent: parsed.accent || brandInfo.accent
            };
          }
        }
      } catch (_) {}
    }

    loader = document.createElement("div");
    loader.id = "tonganPageLoader";
    loader.className = "page-loader";
    loader.setAttribute("aria-hidden", "true");
    loader.innerHTML = `
      <div class="loader-slash"></div>
      <div class="loader-curtain"></div>
      <div class="loader-center">
        <div class="loader-seal-wrap">
          <svg class="loader-ring" viewBox="0 0 112 112" aria-hidden="true">
            <circle class="loader-ring-track" cx="56" cy="56" r="50"></circle>
            <circle class="loader-ring-progress" cx="56" cy="56" r="50"></circle>
          </svg>
          <img class="loader-logo" src="${brandInfo.logo}" alt="${brandInfo.name} Logo" />
        </div>
        <div class="loader-meta">
          <div class="loader-target-en" id="loaderEn">${label.en}</div>
          <div class="loader-target-zh" id="loaderZh">${label.zh}</div>
        </div>
        <div class="loader-bar-track">
          <div class="loader-bar-fill"></div>
        </div>
      </div>
    `;
    applyLoaderBrand(loader, brandInfo);
    document.body.appendChild(loader);
    return loader;
  }

  function updateLoaderText(en, zh) {
    const enEl = document.getElementById("loaderEn");
    const zhEl = document.getElementById("loaderZh");
    if (enEl) enEl.textContent = en;
    if (zhEl) zhEl.textContent = zh;
  }

  function appendTransitionFlag(href) {
    const [beforeHash, hash] = href.split("#");
    const sep = beforeHash.includes("?") ? "&" : "?";
    return `${beforeHash}${sep}tr=1${hash ? "#" + hash : ""}`;
  }

  function cleanTransitionUrlParam() {
    try {
      if (window.location.search.includes("tr=1") && window.history && window.history.replaceState) {
        const cleanSearch = window.location.search
          .replace(/([?&])tr=1(&|$)/, (m, p1, p2) => (p2 ? p1 : ""))
          .replace(/\?$/, "");
        const newUrl = window.location.pathname + cleanSearch + window.location.hash;
        window.history.replaceState(null, "", newUrl);
      }
    } catch (_) {}
  }

  function runArrivalUnveil(loader) {
    const html = document.documentElement;
    const cameFromTransition = html.classList.contains("is-transition-entering");

    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch (_) {}

    cleanTransitionUrlParam();

    if (!cameFromTransition) return;

    loader.classList.add("is-active");

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        html.classList.remove("is-transition-entering");

        setTimeout(() => {
          loader.classList.remove("is-active");
          loader.classList.add("is-leaving");
          document.dispatchEvent(new CustomEvent("tongan:page-unveiled"));

          setTimeout(() => {
            loader.classList.remove("is-leaving");
            isNavigating = false;
          }, 560);
        }, UNVEIL_DELAY);
      });
    });
  }

  function navigateWithTransition(href, customLabel) {
    if (isNavigating) return;

    const currentFile = getPageFilename(window.location.pathname);
    const targetFile = getPageFilename(href);
    const hashIndex = href.indexOf("#");
    const targetHash = hashIndex >= 0 ? href.slice(hashIndex) : "";

    if (targetFile === currentFile && !href.includes("?store=")) {
      if (targetHash) {
        const targetEl = document.querySelector(targetHash);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "smooth" });
          return;
        }
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
    }

    isNavigating = true;
    const loader = createLoaderDOM();
    const isLoginTarget = targetFile === "login.html";
    const targetStore = isLoginTarget ? null : getStoreFromUrl(href);
    const storeLabel = getLabelForFile(targetFile, targetStore);
    const label = isLoginTarget
      ? LOGIN_LOADER_LABEL
      : customLabel && customLabel.en
      ? customLabel
      : storeLabel;

    const brandInfo = isLoginTarget
      ? { ...LOGIN_LOADER_BRAND }
      : targetStore
      ? {
          name: targetStore.name,
          logo: targetStore.logo,
          logoStyle: targetStore.logoStyle || "transparent",
          accent: targetStore.accent || "#dc3f2f"
        }
      : {
          name: "通庵",
          logo: "PNG/202612032347.png",
          logoStyle: "transparent",
          accent: "#dc3f2f"
        };

    applyLoaderBrand(loader, brandInfo);
    updateLoaderText(label.en, label.zh);

    const ring = loader.querySelector(".loader-ring-progress");
    const bar = loader.querySelector(".loader-bar-fill");
    if (ring) {
      ring.style.animation = "none";
      ring.getBoundingClientRect();
      ring.style.animation = "";
    }
    if (bar) {
      bar.style.animation = "none";
      bar.getBoundingClientRect();
      bar.style.animation = "";
    }

    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          en: label.en,
          zh: label.zh,
          storeName: brandInfo.name,
          logo: brandInfo.logo,
          logoStyle: brandInfo.logoStyle,
          accent: brandInfo.accent,
          ts: Date.now()
        })
      );
    } catch (_) {}

    loader.classList.remove("is-leaving");
    void loader.offsetWidth;
    loader.classList.add("is-active");

    setTimeout(() => {
      window.location.href = appendTransitionFlag(href);
    }, COVER_DURATION + HOLD_DURATION);
  }

  function bindInternalLinks() {
    document.addEventListener("click", (e) => {
      const link = e.target.closest("a[href]");
      if (!link) return;

      if (
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey ||
        link.target === "_blank" ||
        link.hasAttribute("download") ||
        link.dataset.noTransition === "true"
      ) {
        return;
      }

      const rawHref = link.getAttribute("href");
      if (
        !rawHref ||
        rawHref.startsWith("http://") ||
        rawHref.startsWith("https://") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:") ||
        rawHref.startsWith("javascript:")
      ) {
        return;
      }

      if (rawHref.startsWith("#")) {
        if (rawHref.length > 1) {
          const targetEl = document.querySelector(rawHref);
          if (targetEl) {
            e.preventDefault();
            targetEl.scrollIntoView({ behavior: "smooth" });
          }
        }
        return;
      }

      e.preventDefault();
      const targetFile = getPageFilename(rawHref);
      const isLoginTarget = targetFile === "login.html";
      const targetStore = isLoginTarget ? null : getStoreFromUrl(rawHref);
      const storeLabel = getLabelForFile(targetFile, targetStore);
      const customEn = link.dataset.loaderEn;
      const customZh = link.dataset.loaderZh;
      const customLabel = isLoginTarget
        ? LOGIN_LOADER_LABEL
        : targetStore
        ? { en: storeLabel.en, zh: storeLabel.zh }
        : customEn
        ? { en: customEn, zh: customZh || "職人餐飲精選" }
        : null;

      document.dispatchEvent(new CustomEvent("tongan:close-drawer"));
      navigateWithTransition(rawHref, customLabel);
    });
  }

  window.addEventListener("pageshow", (event) => {
    if (event.persisted) {
      isNavigating = false;
      document.documentElement.classList.remove("is-transition-entering");
      const loader = document.getElementById("tonganPageLoader");
      if (loader) {
        loader.classList.remove("is-active", "is-leaving", "is-entering");
      }
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    const loader = createLoaderDOM();
    runArrivalUnveil(loader);
    bindInternalLinks();
  });

  window.TongAnTransition = {
    go: navigateWithTransition
  };
})();