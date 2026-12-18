/* ==========================================================================
   Member Login, Register & Cloud Reservation Dashboard (Firebase Auth + Firestore)
   + Left Visual Panel Auto-Carousel across all 4 Stores every 2s
   ========================================================================== */

(function () {
  // Left visual panel: dark atmospheric auto-cycling across 4 stores every 2s
  const visualBg = document.getElementById("loginVisualBg");
  const poetryWrap = document.getElementById("loginVerticalPoetry");
  const poetryTitle = document.getElementById("loginPoetryTitle");
  const poetryLines = document.getElementById("loginPoetryLines");

  const LOGIN_VISUAL_STORES = [
    {
      title: "通庵",
      bg: "PNG/20210828155321_96.jpg",
      lines: ["熟成，才是美味的關鍵", "十年，成就一碗咖哩飯", "最用心的料理，給最值得的你"]
    },
    {
      title: "BEEF\nPOWER",
      bg: "PNG/0183ef9c-282c-4ad9-87c1-f7759e2d9f0b_i_image.jpg",
      lines: ["日式烤牛肉飯小酒館", "低溫慢烤鎖住粉嫩肉汁", "入夜微醺的肉食殿堂"]
    },
    {
      title: "伊禾白湯",
      bg: "PNG/伊禾白湯食物1.png",
      lines: ["信義巷弄板前拉麵", "入座先奉湯頭試飲", "每日限量四十碗的溫度"]
    },
    {
      title: "竣師父",
      bg: "PNG/竣師傅食物1.jpg",
      lines: ["牛骨慢熬甘醇紅燒湯", "厚切牛腱與酥脆老油條", "一碗匠心的精品牛肉麵"]
    }
  ];

  if (visualBg && poetryWrap && poetryTitle && poetryLines) {
    let visualIdx = 0;
    setInterval(() => {
      if (document.hidden) return;
      visualIdx = (visualIdx + 1) % LOGIN_VISUAL_STORES.length;
      const nextStore = LOGIN_VISUAL_STORES[visualIdx];

      visualBg.classList.add("is-fading");
      poetryWrap.classList.add("is-fading");

      setTimeout(() => {
        visualBg.style.backgroundImage = `url("${nextStore.bg}")`;
        poetryTitle.textContent = nextStore.title;
        poetryTitle.classList.toggle("is-compact-en", /[A-Za-z]/.test(nextStore.title));
        poetryLines.innerHTML = nextStore.lines.map((line) => `<div>${line}</div>`).join("");
        visualBg.classList.remove("is-fading");
        poetryWrap.classList.remove("is-fading");
      }, 280);
    }, 2500);
  }

  const tabs = document.querySelectorAll(".auth-tab");
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const guestView = document.getElementById("authGuestView");
  const dashboardView = document.getElementById("memberDashboard");
  const setupBanner = document.getElementById("firebaseSetupBanner");
  const bookingListEl = document.getElementById("memberBookingList");
  const logoutBtn = document.getElementById("logoutBtn");

  if (!loginForm || !registerForm) return;

  const fb = window.TongAnFirebase || {};
  const toast = (msg) => {
    if (window.TongAnUI && window.TongAnUI.showToast) {
      window.TongAnUI.showToast(msg);
    }
  };

  function syncMemberNavName(name) {
    try {
      if (name) {
        localStorage.setItem("tongan_member_name", name);
      } else {
        localStorage.removeItem("tongan_member_name");
      }
    } catch (_) {}
    window.dispatchEvent(new CustomEvent("tongan:auth-changed", { detail: { name: name || "" } }));
  }

  if (!fb.isConfigured && setupBanner) {
    setupBanner.hidden = false;
  }

  function translateAuthError(err) {
    const code = err && err.code ? err.code : "";
    const map = {
      "auth/invalid-email": "Email 格式不正確",
      "auth/user-not-found": "查無此會員帳號，請先註冊",
      "auth/wrong-password": "密碼錯誤，請再試一次",
      "auth/invalid-credential": "帳號或密碼不正確",
      "auth/email-already-in-use": "這個 Email 已經註冊過了",
      "auth/weak-password": "密碼強度不足（至少需 6 碼）",
      "auth/popup-closed-by-user": "已取消 Google 登入視窗",
      "auth/operation-not-allowed": "請先到 Firebase Console 啟用該登入方式"
    };
    return map[code] || (err && err.message) || "操作失敗，請稍後再試";
  }

  // Switch between Login & Register tabs
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      const target = tab.dataset.tab;
      loginForm.classList.toggle("active", target === "login");
      registerForm.classList.toggle("active", target === "register");
    });
  });

  // Password visibility toggle
  document.querySelectorAll(".toggle-pwd").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = document.getElementById(btn.dataset.target);
      if (!input) return;
      const isPassword = input.type === "password";
      input.type = isPassword ? "text" : "password";
      btn.style.color = isPassword ? "#dc3f2f" : "";
    });
  });

  // Load current user's reservations from Firestore
  async function loadMemberBookings(uid) {
    if (!fb.db || !bookingListEl) return;
    bookingListEl.innerHTML = `<div style="color:var(--text-muted);font-size:12px;">載入雲端訂位紀錄中…</div>`;

    try {
      const snap = await fb.db
        .collection("reservations")
        .where("userId", "==", uid)
        .get();

      const items = snap.docs
        .map((doc) => ({ docId: doc.id, ...doc.data() }))
        .sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));

      if (!items.length) {
        bookingListEl.innerHTML = `<div style="color:var(--text-muted);font-size:12px;">目前尚無訂位紀錄，點擊右上「新增訂位」立即預約！</div>`;
        return;
      }

      bookingListEl.innerHTML = items
        .map(
          (item) => `
            <div class="booking-history-item" data-doc-id="${item.docId}">
              <div class="booking-history-top">
                <span>${item.storeName || ""}・${item.branchName || ""}</span>
                <span style="color:var(--accent-orange);">${item.code || ""}</span>
              </div>
              <div>時間：${item.date || ""} ${item.time || ""}</div>
              <div>席次：${item.seatLabel || ""}</div>
              <div>餐點：${item.dish || ""}</div>
              <button type="button" class="booking-cancel-btn" data-cancel-doc="${item.docId}">取消此訂位</button>
            </div>
          `
        )
        .join("");
    } catch (err) {
      console.error("讀取訂位失敗：", err);
      bookingListEl.innerHTML = `<div style="color:var(--accent-closed);font-size:12px;">無法讀取 Firestore 訂位資料，請確認 Firestore 規則是否已設為測試模式。</div>`;
    }
  }

  // Cancel booking in Firestore
  if (bookingListEl) {
    bookingListEl.addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-cancel-doc]");
      if (!btn || !fb.db) return;
      const docId = btn.dataset.cancelDoc;
      btn.disabled = true;
      btn.textContent = "取消中…";
      try {
        await fb.db.collection("reservations").doc(docId).delete();
        toast("已取消並移除該筆訂位紀錄");
        if (fb.auth && fb.auth.currentUser) {
          loadMemberBookings(fb.auth.currentUser.uid);
        }
      } catch (err) {
        toast("取消失敗：" + (err.message || ""));
        btn.disabled = false;
        btn.textContent = "取消此訂位";
      }
    });
  }

  // Listen to Firebase Auth state
  if (fb.isConfigured && fb.auth) {
    fb.auth.onAuthStateChanged(async (user) => {
      if (user) {
        if (guestView) guestView.hidden = true;
        if (dashboardView) dashboardView.hidden = false;
        const nameEl = document.getElementById("memberDisplayName");
        const emailEl = document.getElementById("memberDisplayEmail");
        let displayName = user.displayName || "";
        if (!displayName && fb.db) {
          try {
            const doc = await fb.db.collection("users").doc(user.uid).get();
            if (doc.exists && doc.data().name) displayName = doc.data().name;
          } catch (_) {}
        }
        if (nameEl) nameEl.textContent = displayName || "尊榮會員";
        if (emailEl) emailEl.textContent = user.email || "";
        syncMemberNavName(displayName || "會員");
        loadMemberBookings(user.uid);
      } else {
        if (guestView) guestView.hidden = false;
        if (dashboardView) dashboardView.hidden = true;
        syncMemberNavName("");
      }
    });
  }

  // Email/Password Login
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("loginAccount").value.trim();
    const pwd = document.getElementById("loginPassword").value.trim();
    if (!email || !pwd) {
      toast("請完整輸入 Email 與密碼");
      return;
    }

    if (!fb.isConfigured || !fb.auth) {
      toast("尚未填入 js/firebase-config.js 金鑰，請先完成 Firebase 設定");
      return;
    }

    try {
      const remember = document.getElementById("rememberMe");
      const persistence =
        remember && remember.checked
          ? firebase.auth.Auth.Persistence.LOCAL
          : firebase.auth.Auth.Persistence.SESSION;
      await fb.auth.setPersistence(persistence);
      const cred = await fb.auth.signInWithEmailAndPassword(email, pwd);
      if (cred.user && cred.user.displayName) {
        syncMemberNavName(cred.user.displayName);
      }
      toast("登入成功！歡迎回來");
    } catch (err) {
      toast(translateAuthError(err));
    }
  });

  // Email/Password Register + Save Profile to Firestore
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("regName").value.trim();
    const phone = document.getElementById("regPhone").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const pwd = document.getElementById("regPassword").value.trim();

    if (!name || !phone || !email || !pwd) {
      toast("請填寫完整的會員註冊資料");
      return;
    }

    if (!fb.isConfigured || !fb.auth) {
      toast("尚未填入 js/firebase-config.js 金鑰，請先完成 Firebase 設定");
      return;
    }

    try {
      const cred = await fb.auth.createUserWithEmailAndPassword(email, pwd);
      await cred.user.updateProfile({ displayName: name });
      if (fb.db) {
        await fb.db.collection("users").doc(cred.user.uid).set({
          name,
          phone,
          email,
          createdAtMs: Date.now()
        });
      }
      const nameEl = document.getElementById("memberDisplayName");
      if (nameEl) nameEl.textContent = name;
      syncMemberNavName(name);
      toast(`註冊成功！歡迎加入，${name}`);
    } catch (err) {
      toast(translateAuthError(err));
    }
  });

  // Forgot Password
  const forgotBtn = document.getElementById("forgotBtn");
  if (forgotBtn) {
    forgotBtn.addEventListener("click", async () => {
      const email = document.getElementById("loginAccount").value.trim();
      if (!email) {
        toast("請先在上方輸入您的 Email 信箱，再點擊忘記密碼");
        return;
      }
      if (!fb.isConfigured || !fb.auth) {
        toast("尚未填入 js/firebase-config.js 金鑰");
        return;
      }
      try {
        await fb.auth.sendPasswordResetEmail(email);
        toast("已寄出密碼重設信至您的信箱");
      } catch (err) {
        toast(translateAuthError(err));
      }
    });
  }

  // Google & LINE Social Login
  document.querySelectorAll("[data-social]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const provider = btn.dataset.social;
      if (provider === "LINE") {
        toast("LINE 登入需串接官方 OAuth 後端，建議先使用 Google 或 Email 登入");
        return;
      }
      if (!fb.isConfigured || !fb.auth) {
        toast("尚未填入 js/firebase-config.js 金鑰，請先完成 Firebase 設定");
        return;
      }
      try {
        const googleProvider = new firebase.auth.GoogleAuthProvider();
        const cred = await fb.auth.signInWithPopup(googleProvider);
        const displayName = cred.user.displayName || "Google 會員";
        if (fb.db && cred.user) {
          await fb.db.collection("users").doc(cred.user.uid).set(
            {
              name: displayName,
              email: cred.user.email || "",
              lastLoginMs: Date.now()
            },
            { merge: true }
          );
        }
        syncMemberNavName(displayName);
        toast(`歡迎使用 Google 登入，${displayName}`);
      } catch (err) {
        toast(translateAuthError(err));
      }
    });
  });

  // Logout
  if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
      if (fb.auth) {
        await fb.auth.signOut();
        syncMemberNavName("");
        toast("已登出會員帳號");
      }
    });
  }
})();