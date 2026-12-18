/* ==========================================================================
   Firebase Configuration & Initialization
   ========================================================================== */

(function () {
  const firebaseConfig = {
    apiKey: "AIzaSyCddd9wej-P56y49ofSxG_40P73swMySaA",
    authDomain: "final-project-b0a07.firebaseapp.com",
    projectId: "final-project-b0a07",
    storageBucket: "final-project-b0a07.firebasestorage.app",
    messagingSenderId: "437651458405",
    appId: "1:437651458405:web:e141f6de11a87bf46cf98c",
    measurementId: "G-2QRG0YQVPE"
  };

  const isConfigured =
    typeof firebase !== "undefined" &&
    firebaseConfig.apiKey &&
    !firebaseConfig.apiKey.startsWith("YOUR_");

  let app = null;
  let auth = null;
  let db = null;

  if (isConfigured) {
    try {
      app = firebase.apps.length ? firebase.app() : firebase.initializeApp(firebaseConfig);
      auth = firebase.auth();
      db = firebase.firestore();
    } catch (err) {
      console.error("Firebase 初始化失敗：", err);
    }
  }

  window.TongAnFirebase = {
    isConfigured,
    app,
    auth,
    db
  };
})();