/* ==========================================================================
   Multi-Store Online Reservation Engine + Firebase Firestore Integration
   - Supports 4 Brands (通庵 / POWER BEEF / 伊禾白湯 / 竣師父牛肉麵)
   - Store-Specific Food Photo & Dining Rules in Right Sidebar
   - Auto-fills Logged-In Member Name & Phone + Saves Bookings to Firestore
   ========================================================================== */

(function () {
  const form = document.getElementById("reservationForm");
  const branchSelect = document.getElementById("resBranch");
  const guestsSelect = document.getElementById("resGuests");
  const dateInput = document.getElementById("resDate");
  const dishSelect = document.getElementById("resDish");
  const slotGrid = document.getElementById("slotGrid");
  const seatRow = document.getElementById("seatRow");
  const woodTableGrid = document.getElementById("woodTableGrid");
  const seatingModeSwitch = document.getElementById("seatingModeSwitch");
  const seatingStepTitle = document.getElementById("seatingStepTitle");
  const seatingStageBanner = document.getElementById("seatingStageBanner");
  const selectedSeatsLabel = document.getElementById("selectedSeatsLabel");
  const nameInput = document.getElementById("resName");
  const phoneInput = document.getElementById("resPhone");

  const bookingTicket = document.getElementById("bookingTicket");
  const ticketCode = document.getElementById("ticketCode");
  const ticketBranch = document.getElementById("ticketBranch");
  const ticketDateTime = document.getElementById("ticketDateTime");
  const ticketGuests = document.getElementById("ticketGuests");
  const ticketDish = document.getElementById("ticketDish");
  const ticketGuestName = document.getElementById("ticketGuestName");

  if (!form || !branchSelect || !dishSelect || !seatRow) return;

  const ctx = window.TongAnStore
    ? window.TongAnStore.getCurrent()
    : {
        storeId: "tongan",
        branchId: "tongan-zhongshan",
        store: window.TONGAN_DATA && window.TONGAN_DATA.stores.tongan
      };
  const store = ctx.store;
  const storeId = ctx.storeId || "tongan";

  /* ---------- Store-Specific Dining Rules & Sidebar Food Photo ---------- */
  const STORE_FOOD_IMAGES = {
    tongan: "PNG/螢幕擷取畫面 2026-12-03 234507.png",
    powerbeef: "PNG/0183ef9c-282c-4ad9-87c1-f7759e2d9f0b_i_image.jpg",
    yihe: "PNG/伊禾白湯食物1.png",
    junshifu: "PNG/竣師傅食物1.jpg"
  };

  const DINING_RULES_BY_STORE = {
    tongan: {
      title: "通庵・用餐須知",
      rules: [
        "現場採全員到齊入座，不接受代排或人數未齊先佔位。",
        "每人低消為一份咖哩定食，內用尖峰時段用餐時間為 60 分鐘。",
        "吧台座位為 8 席職人料理台，訂位保留 10 分鐘，逾時將釋出給現場候位賓客。",
        "免費續飯與續醬乙次，如有不吃蔥花、洋蔥或蒜苗請於入座時提前告知。"
      ]
    },
    powerbeef: {
      title: "POWER BEEF・用餐須知",
      rules: [
        "訂位保留 10 分鐘，全員到齊後由服務人員帶位入席。",
        "每人低消為一份主餐或飲品，內用尖峰時段用餐時間為 90 分鐘。",
        "烤牛肉採低溫舒肥烹調呈現粉嫩熟度，如需調整熟度請於點餐時告知。",
        "小酒館提供精釀啤酒與清酒佐餐（未滿 18 歲請勿飲酒）。"
      ]
    },
    yihe: {
      title: "伊禾白湯・用餐須知",
      rules: [
        "板前一人作業，每日午、晚餐限量供應約 40 碗，售完為止。",
        "入座點餐後將先奉上當日湯頭試飲杯，可依個人口味微調濃淡與鹹度。",
        "採全員到齊入座，每人低消一碗拉麵，可享免費加麵乙次。",
        "座位為板前個人席，訂位保留 10 分鐘，逾時不候。"
      ]
    },
    junshifu: {
      title: "竣師父牛肉麵・用餐須知",
      rules: [
        "訂位保留 10 分鐘，尖峰時段請全員到齊後依序入座。",
        "每人低消為一碗牛肉麵或主餐，用餐時間為 60 分鐘。",
        "招牌紅燒、清燉牛肋與濃醇白湯每日限量慢熬，建議提前選擇優先餐點。",
        "隨餐附贈酥脆老油條與特製佐料，如有不加蔥花或香菜請提前告知。"
      ]
    }
  };

  /* ---------- Apply Store Header, Branches, Dishes & Sidebar ---------- */
  if (store) {
    document.title = `${store.name}・線上訂位｜職人餐飲精選`;

    const eyebrowEl = document.querySelector(".reserve-eyebrow");
    const headingEl = document.querySelector(".reserve-heading");
    const subEl = document.querySelector(".reserve-sub");
    const heroBgEl = document.querySelector(".reserve-hero-bg");

    if (eyebrowEl) eyebrowEl.textContent = `${store.enName} · 線上座席預約`;
    if (headingEl) headingEl.textContent = `${store.name}・線上訂位`;
    if (subEl) {
      subEl.textContent = `${store.fullName}（${store.tagline}）。選擇您的用餐門市、時段與偏好的吧台或木桌座席。`;
    }
    if (heroBgEl && store.story && store.story.heroBg) {
      heroBgEl.style.backgroundImage = `url("${store.story.heroBg}")`;
    }

    // Populate branches
    branchSelect.innerHTML = (store.branches || [])
      .map(
        (b) =>
          `<option value="${b.id}" ${b.id === ctx.branchId ? "selected" : ""}>${b.name}（${b.address}）</option>`
      )
      .join("");

    // Populate dishes
    const dishes = (store.menu && store.menu.dishes) || [];
    dishSelect.innerHTML =
      dishes.map((d) => `<option value="${d.name} ${d.price}">${d.name} ${d.price}</option>`).join("") +
      `<option value="現場決定餐點">現場決定餐點</option>`;

    // Update right sidebar photo & dining rules
    const foodImg = document.getElementById("sidebarFoodImg");
    const noticeTitle = document.getElementById("sidebarNoticeTitle");
    const noticeList = document.getElementById("sidebarNoticeList");
    const rulePack = DINING_RULES_BY_STORE[storeId] || DINING_RULES_BY_STORE.tongan;

    if (foodImg) {
      foodImg.src = STORE_FOOD_IMAGES[storeId] || (dishes[0] && dishes[0].image) || foodImg.src;
      foodImg.alt = `${store.name} 招牌料理`;
    }
    if (noticeTitle) noticeTitle.textContent = rulePack.title;
    if (noticeList) {
      noticeList.innerHTML = rulePack.rules.map((r) => `<li>${r}</li>`).join("");
    }
  }

  /* ---------- Default Date = Tomorrow ---------- */
  if (dateInput && !dateInput.value) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, "0");
    const dd = String(tomorrow.getDate()).padStart(2, "0");
    dateInput.value = `${yyyy}-${mm}-${dd}`;
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  /* ---------- Time Slot Selection ---------- */
  let selectedTime = "18:00";
  if (slotGrid) {
    slotGrid.addEventListener("click", (e) => {
      const btn = e.target.closest(".slot-btn");
      if (!btn || btn.disabled) return;
      slotGrid.querySelectorAll(".slot-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedTime = btn.dataset.time || "18:00";
    });
  }

  /* ---------- Interactive Seating (8-Seat Counter vs 4-Seat Wooden Tables) ---------- */
  let seatingMode = "counter";
  const takenSeats = new Set([2, 7]);
  let selectedSeats = [5, 6];

  const woodTables = [
    { id: "T1", name: "木桌 A1", seats: "1–4 位", taken: false },
    { id: "T2", name: "木桌 A2", seats: "1–4 位", taken: true },
    { id: "T3", name: "木桌 B1", seats: "1–4 位", taken: false }
  ];
  let selectedTableId = "T1";

  function updateSeatLabel() {
    if (!selectedSeatsLabel) return;
    if (seatingMode === "counter") {
      const list = selectedSeats
        .slice()
        .sort((a, b) => a - b)
        .map((n) => String(n).padStart(2, "0"))
        .join("、");
      selectedSeatsLabel.textContent = list ? `已選座席：吧台 ${list} 席` : "請點選吧台座席";
    } else {
      const tbl = woodTables.find((t) => t.id === selectedTableId);
      selectedSeatsLabel.textContent = tbl ? `已選座席：${tbl.name}（四人木桌）` : "請選擇木桌";
    }
  }

  function renderCounterSeats() {
    seatRow.innerHTML = "";
    for (let i = 1; i <= 8; i++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "seat-btn";
      btn.dataset.seat = String(i);
      const isTaken = takenSeats.has(i);
      if (isTaken) btn.disabled = true;
      if (selectedSeats.includes(i)) btn.classList.add("selected");
      btn.innerHTML = `<span>${String(i).padStart(2, "0")}</span>`;
      seatRow.appendChild(btn);
    }
    updateSeatLabel();
  }

  function renderWoodTables() {
    if (!woodTableGrid) return;
    woodTableGrid.innerHTML = woodTables
      .map(
        (t) => `
        <button
          type="button"
          class="wood-table-card ${t.id === selectedTableId ? "selected" : ""}"
          data-table="${t.id}"
          ${t.taken ? "disabled" : ""}
        >
          <div class="table-diagram">
            <div class="table-chairs-row"><span class="table-chair"></span><span class="table-chair"></span></div>
            <div class="table-surface">${t.id}</div>
            <div class="table-chairs-row"><span class="table-chair"></span><span class="table-chair"></span></div>
          </div>
          <span class="wood-table-name">${t.name}</span>
          <span class="wood-table-sub">${t.taken ? "已訂滿" : t.seats}</span>
        </button>
      `
      )
      .join("");
    updateSeatLabel();
  }

  seatRow.addEventListener("click", (e) => {
    const btn = e.target.closest(".seat-btn");
    if (!btn || btn.disabled) return;
    const num = parseInt(btn.dataset.seat, 10);
    const maxGuests = parseInt(guestsSelect.value, 10) || 2;

    if (selectedSeats.includes(num)) {
      selectedSeats = selectedSeats.filter((s) => s !== num);
    } else {
      if (selectedSeats.length >= maxGuests) {
        selectedSeats.shift();
      }
      selectedSeats.push(num);
    }
    renderCounterSeats();
  });

  if (woodTableGrid) {
    woodTableGrid.addEventListener("click", (e) => {
      const card = e.target.closest(".wood-table-card");
      if (!card || card.disabled) return;
      selectedTableId = card.dataset.table;
      renderWoodTables();
    });
  }

  if (seatingModeSwitch) {
    seatingModeSwitch.addEventListener("click", (e) => {
      const btn = e.target.closest(".mode-btn");
      if (!btn) return;
      seatingMode = btn.dataset.mode || "counter";
      seatingModeSwitch.querySelectorAll(".mode-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });

      const isWood = seatingMode === "table";
      seatRow.hidden = isWood;
      if (woodTableGrid) woodTableGrid.hidden = !isWood;
      if (seatingStepTitle) {
        seatingStepTitle.textContent = isWood ? "點選木桌四人位" : "點選八席吧台座席";
      }
      if (seatingStageBanner) {
        seatingStageBanner.classList.toggle("is-wood-mode", isWood);
        seatingStageBanner.textContent = isWood
          ? "溫潤木質四人席 · WOODEN TABLE"
          : "職人料理吧台 · OPEN KITCHEN";
      }
      updateSeatLabel();
    });
  }

  guestsSelect.addEventListener("change", () => {
    const maxGuests = parseInt(guestsSelect.value, 10) || 2;
    if (selectedSeats.length > maxGuests) {
      selectedSeats = selectedSeats.slice(0, maxGuests);
      renderCounterSeats();
    }
  });

  renderCounterSeats();
  renderWoodTables();

  /* ---------- Firebase Auth Auto-Fill Member Name & Phone ---------- */
  const fb = window.TongAnFirebase || {};
  let currentUser = null;

  if (fb.isConfigured && fb.auth) {
    fb.auth.onAuthStateChanged(async (user) => {
      currentUser = user || null;
      if (!user) return;
      if (nameInput && !nameInput.value && user.displayName) {
        nameInput.value = user.displayName;
      }
      if (fb.db) {
        try {
          const doc = await fb.db.collection("users").doc(user.uid).get();
          if (doc.exists) {
            const profile = doc.data();
            if (nameInput && !nameInput.value && profile.name) nameInput.value = profile.name;
            if (phoneInput && !phoneInput.value && profile.phone) phoneInput.value = profile.phone;
          }
        } catch (_) {}
      }
    });
  }

  /* ---------- Form Submit: Show Digital Ticket + Save to Firestore ---------- */
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const guestName = nameInput ? nameInput.value.trim() : "";
    const guestPhone = phoneInput ? phoneInput.value.trim() : "";

    if (!guestName || !guestPhone) {
      if (window.TongAnUI && window.TongAnUI.showToast) {
        window.TongAnUI.showToast("請填寫聯絡人姓名與手機號碼");
      }
      return;
    }

    if (seatingMode === "counter" && selectedSeats.length === 0) {
      if (window.TongAnUI && window.TongAnUI.showToast) {
        window.TongAnUI.showToast("請至少選擇一個吧台座席");
      }
      return;
    }

    const selectedBranchOpt = branchSelect.options[branchSelect.selectedIndex];
    const branchText = selectedBranchOpt ? selectedBranchOpt.textContent : "";
    const branchId = branchSelect.value;
    const dateVal = dateInput.value;
    const guestsVal = guestsSelect.value;
    const dishVal = dishSelect.value;
    const prefix = (store && store.ticketPrefix) || "TA";
    const code = `${prefix}-${Math.floor(100000 + Math.random() * 900000)}`;

    const seatLabel =
      seatingMode === "counter"
        ? `吧台 ${selectedSeats
            .slice()
            .sort((a, b) => a - b)
            .map((n) => String(n).padStart(2, "0"))
            .join("、")} 席`
        : `${(woodTables.find((t) => t.id === selectedTableId) || {}).name || "木桌"}（四人席）`;

    if (ticketCode) ticketCode.textContent = code;
    if (ticketBranch) ticketBranch.textContent = `${(store && store.name) || ""}・${branchText.split("（")[0]}`;
    if (ticketDateTime) ticketDateTime.textContent = `${dateVal} ${selectedTime}`;
    if (ticketGuests) ticketGuests.textContent = `${guestsVal} 位 · ${seatLabel}`;
    if (ticketDish) ticketDish.textContent = dishVal;
    if (ticketGuestName) ticketGuestName.textContent = `${guestName}（${guestPhone}）`;

    if (bookingTicket) {
      bookingTicket.classList.add("visible");
      bookingTicket.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    if (fb.isConfigured && fb.db && currentUser) {
      try {
        await fb.db.collection("reservations").add({
          userId: currentUser.uid,
          storeId,
          storeName: (store && store.name) || "",
          branchId,
          branchName: branchText.split("（")[0],
          date: dateVal,
          time: selectedTime,
          guests: Number(guestsVal),
          seatLabel,
          dish: dishVal,
          name: guestName,
          phone: guestPhone,
          code,
          createdAtMs: Date.now()
        });
        if (window.TongAnUI && window.TongAnUI.showToast) {
          window.TongAnUI.showToast("預約成功！已同步至會員雲端訂位紀錄");
        }
      } catch (err) {
        console.error("寫入 Firestore 失敗：", err);
        if (window.TongAnUI && window.TongAnUI.showToast) {
          window.TongAnUI.showToast("訂位憑證已建立（雲端同步失敗，請確認 Firestore 規則）");
        }
      }
    } else if (window.TongAnUI && window.TongAnUI.showToast) {
      window.TongAnUI.showToast(
        currentUser ? "預約憑證已建立！" : "預約憑證已建立（登入會員即可同步紀錄至雲端）"
      );
    }
  });
})();