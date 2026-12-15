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
window.MJM_PORTAL_CREDS_STORAGE_KEY = 'mjm_portal_credentials_v1';

window.MJM_PORTAL_CREDENTIALS = [
  { username: "ArchGent015", password: "Olaharag98", name: "ArchGent015", systems: ["invoice", "stuffing", "absensi"] },
  { username: "Alulmatasapi", password: "Marindo888", name: "Alulmatasapi", systems: ["invoice", "stuffing", "absensi"] },
  { username: "Raihan", password: "Raihan123", name: "Raihan", systems: ["absensi"] }
];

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

window.getMjmPortalCredentials = function () {
  try {
    const raw = localStorage.getItem(window.MJM_PORTAL_CREDS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) return parsed;
    }
  } catch (e) {}
  return Array.isArray(window.MJM_PORTAL_CREDENTIALS) ? window.MJM_PORTAL_CREDENTIALS : [];
};

window.verifyMjmPortalLogin = function (identifier, password, targetSystem) {
  const id = String(identifier || '').trim().toLowerCase();
  const pw = String(password || '');
  const sys = String(targetSystem || '').trim().toLowerCase();
  if (!id || !pw) return { ok: false, reason: 'empty' };

  const creds = window.getMjmPortalCredentials();
  const hit = creds.find(acc => {
    const u = String(acc.username || acc.email || '').trim().toLowerCase();
    return u === id && String(acc.password || '') === pw;
  });
  if (!hit) return { ok: false, reason: 'invalid' };

  const allowed = Array.isArray(hit.systems) && hit.systems.length
    ? hit.systems.map(s => String(s).toLowerCase())
    : ['invoice', 'stuffing', 'absensi'];
  if (sys && !allowed.includes(sys)) {
    return { ok: false, reason: 'forbidden_system', allowedSystems: allowed, label: hit.name || hit.username };
  }
  return { ok: true, label: hit.name || hit.username || hit.email || identifier, allowedSystems: allowed };
};

window.isMjmSystemAllowedForUser = function (label, targetSystem) {
  const lbl = String(label || '').trim().toLowerCase();
  const sys = String(targetSystem || '').trim().toLowerCase();
  if (!lbl || !sys) return true;
  const creds = window.getMjmPortalCredentials();
  const hit = creds.find(acc => {
    const u = String(acc.username || acc.email || '').trim().toLowerCase();
    const n = String(acc.name || '').trim().toLowerCase();
    return u === lbl || n === lbl;
  });
  if (!hit) return true;
  const allowed = Array.isArray(hit.systems) && hit.systems.length
    ? hit.systems.map(s => String(s).toLowerCase())
    : ['invoice', 'stuffing', 'absensi'];
  return allowed.includes(sys);
};
