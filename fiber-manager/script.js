/* ====== DB / STORAGE ====== */
const DB = {
  _get(key, def = []) {
    try {
      const d = localStorage.getItem(key);
      return d ? JSON.parse(d) : def;
    } catch { return def; }
  },
  _set(key, val) { localStorage.setItem(key, JSON.stringify(val)); },
  getMaterials() { return this._get('fiber_materials'); },
  setMaterials(d) { this._set('fiber_materials', d); },
  getJobs() { return this._get('fiber_jobs'); },
  setJobs(d) { this._set('fiber_jobs', d); },
  getSettings() {
    const s = this._get('fiber_settings', { darkMode: false });
    if (!s.darkMode && s.darkMode !== false) s.darkMode = false;
    return s;
  },
  setSettings(d) { this._set('fiber_settings', d); },
  addMaterial(m) {
    const list = this.getMaterials();
    m.id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    list.push(m);
    this.setMaterials(list);
    return m;
  },
  updateMaterial(id, data) {
    const list = this.getMaterials();
    const idx = list.findIndex(m => m.id === id);
    if (idx > -1) { list[idx] = { ...list[idx], ...data }; this.setMaterials(list); return true; }
    return false;
  },
  deleteMaterial(id) {
    let list = this.getMaterials();
    list = list.filter(m => m.id !== id);
    this.setMaterials(list);
  },
  addJob(j) {
    const list = this.getJobs();
    j.id = 'JOB-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 5).toUpperCase();
    list.unshift(j);
    this.setJobs(list);
    return j;
  },
  updateJob(id, data) {
    const list = this.getJobs();
    const idx = list.findIndex(j => j.id === id);
    if (idx > -1) { list[idx] = { ...list[idx], ...data }; this.setJobs(list); return true; }
    return false;
  },
  deleteJob(id) {
    let list = this.getJobs();
    list = list.filter(j => j.id !== id);
    this.setJobs(list);
  },
  getJob(id) { return this.getJobs().find(j => j.id === id) || null; },
  getMaterial(id) { return this.getMaterials().find(m => m.id === id) || null; },
  getLowStock() {
    return this.getMaterials().filter(m => m.currentQuantity <= m.minimumQuantity);
  },
  resetAll() {
    localStorage.removeItem('fiber_materials');
    localStorage.removeItem('fiber_jobs');
  }
};

/* ====== TOAST ====== */
function showToast(msg, type = 'success', duration = 3000) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
  const t = document.createElement('div');
  t.className = `toast toast-${type}`;
  t.innerHTML = `<span class="toast-icon">${icons[type] || 'ℹ️'}</span><span>${msg}</span>`;
  container.appendChild(t);
  setTimeout(() => {
    t.classList.add('toast-out');
    setTimeout(() => t.remove(), 300);
  }, duration);
}

/* ====== CONFIRM MODAL ====== */
function showConfirm(title, text, confirmText = 'تأكيد', cancelText = 'إلغاء') {
  return new Promise((resolve) => {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal">
        <div class="modal-title">${title}</div>
        <div class="modal-text">${text}</div>
        <div class="modal-actions">
          <button class="btn btn-secondary btn-sm modal-cancel">${cancelText}</button>
          <button class="btn btn-danger btn-sm modal-confirm">${confirmText}</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    overlay.querySelector('.modal-cancel').onclick = () => { overlay.remove(); resolve(false); };
    overlay.querySelector('.modal-confirm').onclick = () => { overlay.remove(); resolve(true); };
    overlay.onclick = (e) => { if (e.target === overlay) { overlay.remove(); resolve(false); } };
  });
}

/* ====== SUCCESS ANIMATION ====== */
function showSuccessAnimation(msg = 'تم الحفظ بنجاح!', sub = '') {
  return new Promise((resolve) => {
    const overlay = document.createElement('div');
    overlay.className = 'success-overlay';
    overlay.innerHTML = `
      <div class="success-circle">✓</div>
      <div class="success-text">${msg}</div>
      ${sub ? `<div class="success-sub">${sub}</div>` : ''}
    `;
    document.body.appendChild(overlay);
    setTimeout(() => {
      overlay.style.opacity = '0';
      overlay.style.transition = 'opacity 0.4s ease';
      setTimeout(() => { overlay.remove(); resolve(); }, 500);
    }, 1800);
  });
}

/* ====== THEME ====== */
function applyTheme(settings) {
  if (settings.darkMode) {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
}

function toggleTheme() {
  const s = DB.getSettings();
  s.darkMode = !s.darkMode;
  DB.setSettings(s);
  applyTheme(s);
  return s.darkMode;
}

/* ====== PWA ====== */
let deferredPrompt = null;
function setupPWA() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('service-worker.js').catch(() => {});
  }
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    showInstallBanner();
  });
}

function showInstallBanner() {
  if (document.querySelector('.install-banner') || !deferredPrompt) return;
  const b = document.createElement('div');
  b.className = 'install-banner';
  b.innerHTML = `
    <div class="ib-icon">📲</div>
    <div class="ib-text">
      <div class="ib-title">تثبيت التطبيق</div>
      <div class="ib-desc">قم بتثبيت التطبيق على جهازك للوصول السريع</div>
    </div>
    <button class="btn btn-primary btn-sm" style="width:auto;min-height:36px;padding:8px 16px;font-size:0.8rem;" id="installBtn">تثبيت</button>
    <button class="ib-close" id="installClose">✕</button>
  `;
  document.body.appendChild(b);
  b.querySelector('#installBtn').onclick = () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(() => { deferredPrompt = null; b.remove(); });
    }
  };
  b.querySelector('#installClose').onclick = () => b.remove();
}

/* ====== FORMAT HELPERS ====== */
function formatDate(d) {
  if (!d) return '';
  const dt = new Date(d);
  return dt.toLocaleDateString('ar-EG', { year: 'numeric', month: 'short', day: 'numeric' });
}

function formatTime(d) {
  if (!d) return '';
  const dt = new Date(d);
  return dt.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
}

function generateId() {
  return Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 6).toUpperCase();
}

/* ====== SEARCH ====== */
function filterList(list, query, fields = ['name', 'subscriberName', 'username']) {
  if (!query.trim()) return list;
  const q = query.trim().toLowerCase();
  return list.filter(item => fields.some(f => (item[f] || '').toLowerCase().includes(q)));
}

/* ====== EXPORT PDF ====== */
function exportPDF(title, contentHtml) {
  const w = window.open('', '_blank');
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  w.document.write(`
    <html dir="rtl">
    <head><meta charset="utf-8"><title>${title}</title>
    <style>
      body { font-family: 'Tajawal', sans-serif; padding: 24px; direction: rtl; ${isDark ? 'background:#0a0a1a;color:#dfe6e9;' : ''} }
      h1 { font-size:1.5rem; margin-bottom:16px; }
      table { width:100%; border-collapse:collapse; margin-bottom:16px; }
      th, td { padding:10px 12px; border:1px solid ${isDark ? '#333' : '#ddd'}; text-align:right; font-size:0.85rem; }
      th { background:${isDark ? '#1a1a3a' : '#f0f2f5'}; font-weight:600; }
      .report-title { font-size:1.1rem; font-weight:700; margin:16px 0 8px; }
      .total { font-weight:700; font-size:1rem; margin-top:12px; }
      @media print { body { padding:0; } }
    </style>
    </head><body>${contentHtml}</body></html>
  `);
  w.document.close();
  setTimeout(() => { w.print(); }, 500);
}

/* ====== BACKUP / RESTORE ====== */
function backupData() {
  const data = {
    materials: DB.getMaterials(),
    jobs: DB.getJobs(),
    settings: DB.getSettings(),
    exportedAt: new Date().toISOString()
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `fiber-backup-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('تم إنشاء النسخة الاحتياطية', 'success');
}

function restoreData(file) {
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      if (data.materials) DB.setMaterials(data.materials);
      if (data.jobs) DB.setJobs(data.jobs);
      if (data.settings) DB.setSettings(data.settings);
      showToast('تم استعادة البيانات بنجاح', 'success');
      setTimeout(() => location.reload(), 1500);
    } catch {
      showToast('خطأ في قراءة الملف', 'error');
    }
  };
  reader.readAsText(file);
}

/* ====== BOTTOM NAV HIGHLIGHT ====== */
function initBottomNav() {
  const page = document.body.dataset.page || '';
  document.querySelectorAll('.nav-item').forEach(item => {
    const href = item.getAttribute('href');
    if (href && href.includes(page)) item.classList.add('active');
  });
}

/* ====== INIT ====== */
document.addEventListener('DOMContentLoaded', () => {
  const settings = DB.getSettings();
  applyTheme(settings);
  setupPWA();
  initBottomNav();
});
