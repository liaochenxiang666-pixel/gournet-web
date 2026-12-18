/* ==========================================================================
   Menu Page Interactions: Store-Aware Hero Carousel, Editorial, Filter & Modal
   ========================================================================== */

(function () {
  const data = window.TONGAN_DATA;
  if (!data) return;

  function getActiveContext() {
    if (window.TongAnStore) {
      return window.TongAnStore.getCurrent();
    }
    return {
      storeId: "tongan",
      branchId: "tongan-zhongshan",
      store: data.stores.tongan
    };
  }

  function formatUrl(href, storeId, branchId) {
    if (window.TongAnStore) {
      return window.TongAnStore.buildUrl(href, storeId, branchId);
    }
    return href;
  }

  /* ---------- 1. Hero Carousel ---------- */
  function initCarousel(menuData) {
    const heroEl = document.querySelector(".menu-hero");
    const slidesMount = document.getElementById("heroSlides");
    const dotsMount = document.getElementById("heroDots");
    const tagEl = document.getElementById("heroSlideTag");
    const titleEl = document.getElementById("heroSlideTitle");
    const subEl = document.getElementById("heroSlideSub");
    const prevBtn = document.getElementById("heroPrev");
    const nextBtn = document.getElementById("heroNext");

    if (!slidesMount || !dotsMount || !menuData.slides || !menuData.slides.length) return;

    const slides = menuData.slides;
    let current = 0;
    let timer = null;

    slidesMount.innerHTML = slides
      .map(
        (s, idx) => `
          <div class="hero-slide ${idx === 0 ? "active" : ""}" data-index="${idx}">
            <img src="${s.image}" alt="${s.title}" />
          </div>
        `
      )
      .join("");

    dotsMount.innerHTML = slides
      .map(
        (s, idx) => `
          <button
            type="button"
            class="hero-dot ${idx === 0 ? "active" : ""}"
            data-index="${idx}"
            aria-label="切換至第 ${idx + 1} 張輪播：${s.title}"
          ></button>
        `
      )
      .join("");

    const slideNodes = slidesMount.querySelectorAll(".hero-slide");
    const dotNodes = dotsMount.querySelectorAll(".hero-dot");

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      slideNodes.forEach((n, i) => n.classList.toggle("active", i === current));
      dotNodes.forEach((d, i) => d.classList.toggle("active", i === current));
      if (tagEl) tagEl.textContent = slides[current].tag;
      if (titleEl) titleEl.textContent = slides[current].title;
      if (subEl) subEl.textContent = slides[current].subtitle;
    }

    function startAuto() {
      stopAuto();
      timer = setInterval(() => goTo(current + 1), 5200);
    }

    function stopAuto() {
      if (timer) clearInterval(timer);
    }

    dotsMount.addEventListener("click", (e) => {
      const dot = e.target.closest(".hero-dot");
      if (!dot) return;
      goTo(parseInt(dot.dataset.index, 10));
      startAuto();
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        goTo(current - 1);
        startAuto();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        goTo(current + 1);
        startAuto();
      });
    }

    // Keyboard Left / Right arrow support
    document.addEventListener("keydown", (e) => {
      const modal = document.getElementById("tastingModalBackdrop");
      const drawer = document.getElementById("siteDrawer");
      if ((modal && modal.classList.contains("open")) || (drawer && drawer.classList.contains("open"))) {
        return;
      }
      if (e.key === "ArrowLeft") {
        goTo(current - 1);
        startAuto();
      } else if (e.key === "ArrowRight") {
        goTo(current + 1);
        startAuto();
      }
    });

    // Mobile touch swipe left / right support
    if (heroEl) {
      let touchX = 0;
      heroEl.addEventListener(
        "touchstart",
        (e) => {
          if (e.touches.length === 1) touchX = e.touches[0].clientX;
        },
        { passive: true }
      );
      heroEl.addEventListener(
        "touchend",
        (e) => {
          if (e.changedTouches.length !== 1) return;
          const dx = touchX - e.changedTouches[0].clientX;
          if (Math.abs(dx) > 40) {
            goTo(dx > 0 ? current + 1 : current - 1);
            startAuto();
          }
        },
        { passive: true }
      );
    }

    goTo(0);
    startAuto();
  }

  /* ---------- 2. Editorial Intro Section ---------- */
  function initEditorial(ctx) {
    const ed = ctx.store.menu && ctx.store.menu.editorial;
    if (!ed) return;

    const imgEl = document.getElementById("menuEditorialImg");
    const eyebrowEl = document.getElementById("menuEditorialEyebrow");
    const titleEl = document.getElementById("menuEditorialTitle");
    const copyEl = document.getElementById("menuEditorialParagraphs");
    const storyLink = document.getElementById("menuStoryLink");

    if (imgEl) {
      imgEl.src = ed.image;
      imgEl.alt = ed.alt || ctx.store.fullName;
    }
    if (eyebrowEl) eyebrowEl.textContent = ed.eyebrow;
    if (titleEl) titleEl.textContent = ed.title;
    if (copyEl) copyEl.innerHTML = ed.paragraphs.map((p) => `<p>${p}</p>`).join("");
    if (storyLink) {
      storyLink.href = formatUrl("story.html", ctx.storeId, ctx.branchId);
      storyLink.dataset.loaderEn = ctx.store.enName;
      storyLink.dataset.loaderZh = `${ctx.store.name}・品牌故事`;
    }
  }

  /* ---------- 3. Render Signature Dishes & Filter ---------- */
  function initDishes(ctx) {
    const menuData = ctx.store.menu;
    const mount = document.getElementById("curryListMount");
    const filterLabel = document.getElementById("menuFilterLabel");
    const filterTabs = document.getElementById("menuFilterTabs");
    if (!mount || !menuData) return;

    if (filterLabel && menuData.filterLabel) {
      filterLabel.textContent = menuData.filterLabel;
    }

    if (filterTabs && menuData.filters) {
      filterTabs.innerHTML = menuData.filters
        .map(
          (f, idx) =>
            `<button type="button" class="filter-tab ${idx === 0 ? "active" : ""}" data-filter="${f.key}">${f.label}</button>`
        )
        .join("");
    }

    const dishes = menuData.dishes || [];

    mount.innerHTML = dishes
      .map((dish, idx) => {
        const isReversed = idx % 2 === 0;
        const reserveHref = formatUrl(`reservation.html?dish=${dish.id}`, ctx.storeId, ctx.branchId);
        return `
          <section class="editorial-section dish-section" id="${dish.id}" data-category="${dish.category}">
            <div class="container">
              <div class="editorial-grid ${isReversed ? "is-reversed" : ""}">
                <div class="editorial-media reveal ${isReversed ? "reveal-right" : "reveal-left"}">
                  <img src="${dish.image}" alt="${dish.name}" loading="lazy" />
                  <span class="media-price-tag">${dish.price}</span>
                </div>
                <div class="editorial-copy reveal ${isReversed ? "reveal-left" : "reveal-right"} reveal-delay-1">
                  <div class="editorial-eyebrow">${dish.enName}</div>
                  <h2 class="editorial-title">${dish.name}</h2>
                  ${dish.paragraphs.map((p) => `<p>${p}</p>`).join("")}
                  <div class="dish-tags">
                    ${dish.tags.map((t) => `<span class="dish-tag">${t}</span>`).join("")}
                  </div>
                  <div class="editorial-actions">
                    <button type="button" class="btn-outline-red" data-open-modal="${dish.id}">
                      <span>職人品嚐筆記</span>
                      <span>＋</span>
                    </button>
                    <a
                      href="${reserveHref}"
                      class="btn-ghost-link"
                      data-loader-en="RESERVATION"
                      data-loader-zh="預約品嚐・${dish.name}"
                    >預約現場品嚐 →</a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        `;
      })
      .join("");

    if (window.TongAnUI) {
      window.TongAnUI.refreshReveal();
    }

    if (filterTabs) {
      filterTabs.addEventListener("click", (e) => {
        const tab = e.target.closest(".filter-tab");
        if (!tab) return;

        filterTabs.querySelectorAll(".filter-tab").forEach((b) => b.classList.remove("active"));
        tab.classList.add("active");

        const cat = tab.dataset.filter;
        mount.querySelectorAll(".dish-section").forEach((sec) => {
          const match = cat === "all" || sec.dataset.category === cat;
          sec.classList.toggle("is-hidden", !match);
          if (match) {
            sec.querySelectorAll(".reveal").forEach((r) => r.classList.add("is-visible"));
          }
        });
      });
    }

    const backdrop = document.getElementById("tastingModalBackdrop");
    const closeBtn = document.getElementById("closeTastingModal");
    const modalImg = document.getElementById("modalDishImg");
    const modalTitle = document.getElementById("modalDishTitle");
    const modalPrice = document.getElementById("modalDishPrice");
    const modalSpice = document.getElementById("modalSpiceMeter");
    const modalRich = document.getElementById("modalRichMeter");
    const modalNote = document.getElementById("modalDishNote");
    const modalReserve = document.getElementById("modalReserveLink");

    const buildDots = (val) =>
      Array.from({ length: 5 }, (_, i) => `<span class="meter-dot ${i < val ? "filled" : ""}"></span>`).join("");

    const openModal = (id) => {
      const item = dishes.find((c) => c.id === id);
      if (!item || !backdrop) return;
      modalImg.src = item.image;
      modalImg.alt = item.name;
      modalTitle.textContent = item.name;
      modalPrice.textContent = `${item.enName} · ${item.price}`;
      modalSpice.innerHTML = buildDots(item.spiceLevel);
      modalRich.innerHTML = buildDots(item.richness);
      modalNote.textContent = item.notes;
      modalReserve.href = formatUrl(`reservation.html?dish=${item.id}`, ctx.storeId, ctx.branchId);
      modalReserve.dataset.loaderEn = ctx.store.enName;
      modalReserve.dataset.loaderZh = `${ctx.store.name}・預約品嚐`;
      backdrop.classList.add("open");
      document.body.style.overflow = "hidden";
    };

    const closeModal = () => {
      if (!backdrop) return;
      backdrop.classList.remove("open");
      document.body.style.overflow = "";
    };

    mount.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-modal]");
      if (btn) openModal(btn.dataset.openModal);
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (backdrop) {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const ctx = getActiveContext();
    document.title = `精選菜單與門市資訊｜${ctx.store.fullName} ${ctx.store.enName}`;
    initCarousel(ctx.store.menu);
    initEditorial(ctx);
    initDishes(ctx);
  });
})();