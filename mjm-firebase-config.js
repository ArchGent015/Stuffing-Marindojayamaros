// Konfigurasi Proyek Firebase Baru: marindojayamaros-8570a
window.MJM_NEW_FIREBASE_CONFIG = {
  apiKey: "AIzaSyCpqfjlvw_6RdC97KeyNZM893Eig3E0Eao",
  authDomain: "marindojayamaros-8570a.firebaseapp.com",
  projectId: "marindojayamaros-8570a",
  storageBucket: "marindojayamaros-8570a.firebasestorage.app",
  messagingSenderId: "978468212787",
  appId: "1:978468212787:web:a2eac5be3ae8ecc44a5346",
  measurementId: "G-S2R9ZVM767"
};
window.MJM_FIREBASE_STORAGE_KEY = 'mjm_new_firebase_config_v1';
window.getMjmFirebaseConfig = function () {
  if (window.MJM_NEW_FIREBASE_CONFIG && window.MJM_NEW_FIREBASE_CONFIG.apiKey && window.MJM_NEW_FIREBASE_CONFIG.projectId) {
    return window.MJM_NEW_FIREBASE_CONFIG;
  }
  try {
    const raw = localStorage.getItem(window.MJM_FIREBASE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && parsed.apiKey && parsed.projectId ? parsed : null;
  } catch (e) {
    return null;
  }
};
