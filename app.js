// =========================================================================
// PENDAFTARAN SERVICE WORKER UNTUK GITHUB PAGES & OFFLINE SUPPORT
// =========================================================================
if ('serviceWorker' in navigator && (window.location.protocol === 'http:' || window.location.protocol === 'https:')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./sw.js')
      .then((reg) => console.log('Service Worker terdaftar:', reg.scope))
      .catch((err) => console.error('Gagal mendaftar Service Worker:', err));
  });
}


// =========================================================================
// DUKUNGAN BAHASA OTOMATIS (IKUTI DEVICE) & MANUAL (I18N)
// =========================================================================
const I18N = {
  id: {
    lang: 'id',
    appTitle: 'PDF Studio Pro - Pembaca, Pengedit & Konverter PDF',
    readyToUse: 'Siap digunakan',
    exportPngHd: 'PNG HD',
    openPdf: 'Buka PDF',
    savePdf: 'Simpan PDF',
    savingBtn: 'Menyimpan...',
    pdfSettings: 'Pengaturan PDF',
    fullscreenMode: 'Mode Full Screen',
    distractionFree: 'Bebas Gangguan',
    exitFullscreen: 'Keluar Layar Penuh',
    languageLabel: 'Bahasa Aplikasi',
    langAuto: 'Otomatis',
    uploadPdfTitle: 'Unggah Dokumen PDF',
    choosePdfBtn: 'Pilih File PDF',
    exportPngModalTitle: 'Export PDF ke PNG HD',
    currentPagePng: 'Halaman Saat Ini (.PNG)',
    allPagesZip: 'Semua Halaman (.ZIP)',
    toggleSidebarTitle: 'Panel Thumbnail Halaman',
    installAppTitle: 'Pasang PDF Studio Pro ke Perangkat',
    installAppBtn: 'Install App',
    exportPngTitle: 'Konversi PDF ke Gambar PNG Kualitas Tinggi',
    toolSelect: 'Pilih',
    toolSelectTitle: 'Mode Pilih, Geser Anotasi & Geser Halaman',
    toolText: 'Teks',
    toolTextTitle: 'Tambah Teks',
    toolDraw: 'Pena',
    toolDrawTitle: 'Pena Gambar Bebas',
    toolHighlight: 'Stabilo',
    toolHighlightTitle: 'Stabilo / Sorotan',
    toolRect: 'Kotak',
    toolRectTitle: 'Kotak / Persegi',
    toolCircle: 'Lingkaran',
    toolCircleTitle: 'Lingkaran',
    toolImage: 'Gambar',
    toolImageTitle: 'Sisipkan Gambar / Tanda Tangan',
    undoTitle: 'Urungkan (Undo)',
    deleteBtn: 'Hapus',
    fullscreenSection: 'Tampilan Layar Penuh',
    layoutSection: 'Tata Letak Halaman',
    singlePage: 'Satu Halaman',
    continuousScroll: 'Gulir Semua',
    screenSharpness: 'Ketajaman Layar',
    managePages: 'Kelola Halaman',
    rotateCw: 'Putar 90° Kanan',
    rotateCcw: 'Putar 90° Kiri',
    deleteThisPage: 'Hapus Halaman Ini',
    colorLabel: 'Warna:',
    thicknessLabel: 'Ketebalan:',
    fontSizeLabel: 'Ukuran Font:',
    pagesSidebarHeader: 'HALAMAN',
    emptyStateDesc: 'Seret dan lepas file PDF ke area ini, atau ketuk tombol di bawah untuk mulai membaca, mengedit, menyimpan PDF, atau mengonversi ke PNG HD.',
    emptyStateHint: 'Gunakan cubitan 2 jari di layar untuk zoom, atau geser panel alat di atas.',
    floatingTextPlaceholder: 'Ketik teks lalu tekan Enter...',
    cancelBtn: 'Batal',
    addTextBtn: 'Tambah Teks',
    pngModalDesc: 'Dokumen dirender ulang langsung dari vektor PDF asli pada resolusi tinggi beserta seluruh coretan dan teks anotasi agar tajam sempurna tanpa pecah.',
    chooseResolution: 'Pilih Resolusi Ketajaman:',
    drawerOpenHint: 'Geser ke atas untuk tutup alat',
    drawerClosedHint: 'Geser ke bawah untuk buka alat',
    pageLabel: 'Halaman',
    oneFullPage: '1 halaman penuh',
    nPagesOnePng: '{n} halaman jadi 1 PNG',
    startFromThisPng: 'Mulai Hal Ini ({n}→1 PNG)',
    allPagesZipCount: 'Semua ({n}→1 .ZIP)',
    qualityStandard: 'Standar (1.5x)',
    qualityHigh: 'Tinggi (2x)',
    qualityUltra: 'Ultra HD (3x)',
    langChangedToast: 'Bahasa aplikasi diperbarui ke Bahasa Indonesia.',
    pwaInstalled: 'PDF Studio Pro berhasil dipasang ke perangkat!',
    invalidPdf: 'Harap pilih file berformat PDF yang valid.',
    loadingPdf: 'Memuat dokumen PDF...',
    pdfLoaded: 'PDF berhasil dimuat!',
    pdfLoadError: 'Gagal membuka PDF. Pastikan file tidak rusak atau terkunci password.',
    pngDownloaded: 'Gambar PNG HD berhasil diunduh!',
    pngFailed: 'Gagal merender PNG HD.',
    zipPackaging: 'Mengemas file ZIP...',
    pdfSaving: 'Menyusun dokumen PDF baru...',
    pdfSaved: 'File PDF berhasil disimpan dan diunduh!',
    pdfSaveError: 'Terjadi kesalahan saat menyimpan PDF.'
  },
  en: {
    lang: 'en',
    appTitle: 'PDF Studio Pro - PDF Reader, Editor & Converter',
    readyToUse: 'Ready to use',
    exportPngHd: 'PNG HD',
    openPdf: 'Open PDF',
    savePdf: 'Save PDF',
    savingBtn: 'Saving...',
    pdfSettings: 'PDF Settings',
    fullscreenMode: 'Full Screen Mode',
    distractionFree: 'Distraction Free',
    exitFullscreen: 'Exit Full Screen',
    languageLabel: 'App Language',
    langAuto: 'Auto',
    uploadPdfTitle: 'Upload PDF Document',
    choosePdfBtn: 'Choose PDF File',
    exportPngModalTitle: 'Export PDF to HD PNG',
    currentPagePng: 'Current Page (.PNG)',
    allPagesZip: 'All Pages (.ZIP)',
    toggleSidebarTitle: 'Page Thumbnail Panel',
    installAppTitle: 'Install PDF Studio Pro on Device',
    installAppBtn: 'Install App',
    exportPngTitle: 'Convert PDF to High-Resolution PNG Images',
    toolSelect: 'Select',
    toolSelectTitle: 'Select Mode, Move Annotations & Pan Page',
    toolText: 'Text',
    toolTextTitle: 'Add Text',
    toolDraw: 'Pen',
    toolDrawTitle: 'Freehand Pen',
    toolHighlight: 'Highlight',
    toolHighlightTitle: 'Highlighter',
    toolRect: 'Rectangle',
    toolRectTitle: 'Rectangle',
    toolCircle: 'Circle',
    toolCircleTitle: 'Circle',
    toolImage: 'Image',
    toolImageTitle: 'Insert Image / Signature',
    undoTitle: 'Undo',
    deleteBtn: 'Delete',
    fullscreenSection: 'Full Screen Display',
    layoutSection: 'Page Layout',
    singlePage: 'Single Page',
    continuousScroll: 'Continuous Scroll',
    screenSharpness: 'Screen Sharpness',
    managePages: 'Manage Pages',
    rotateCw: 'Rotate 90° Clockwise',
    rotateCcw: 'Rotate 90° Counter-Clockwise',
    deleteThisPage: 'Delete This Page',
    colorLabel: 'Color:',
    thicknessLabel: 'Thickness:',
    fontSizeLabel: 'Font Size:',
    pagesSidebarHeader: 'PAGES',
    emptyStateDesc: 'Drag and drop a PDF file here, or tap the button below to start reading, editing, saving PDFs, or converting to HD PNG.',
    emptyStateHint: 'Pinch with two fingers to zoom, or swipe the tool panel above.',
    floatingTextPlaceholder: 'Type text and press Enter...',
    cancelBtn: 'Cancel',
    addTextBtn: 'Add Text',
    pngModalDesc: 'Re-rendered directly from the original PDF vector at high resolution along with all strokes and text annotations for crisp, lossless output.',
    chooseResolution: 'Choose Sharpness Resolution:',
    drawerOpenHint: 'Swipe up to collapse tools',
    drawerClosedHint: 'Swipe down to expand tools',
    pageLabel: 'Page',
    oneFullPage: '1 full page',
    nPagesOnePng: '{n} pages into 1 PNG',
    startFromThisPng: 'From This Page ({n}→1 PNG)',
    allPagesZipCount: 'All Pages ({n}→1 .ZIP)',
    qualityStandard: 'Standard (1.5x)',
    qualityHigh: 'High (2x)',
    qualityUltra: 'Ultra HD (3x)',
    langChangedToast: 'App language switched to English.',
    pwaInstalled: 'PDF Studio Pro installed on your device!',
    invalidPdf: 'Please select a valid PDF file.',
    loadingPdf: 'Loading PDF document...',
    pdfLoaded: 'PDF loaded successfully!',
    pdfLoadError: 'Failed to open PDF. Make sure the file is not corrupted or password-protected.',
    pngDownloaded: 'HD PNG image downloaded!',
    pngFailed: 'Failed to render HD PNG.',
    zipPackaging: 'Packaging ZIP file...',
    pdfSaving: 'Building new PDF document...',
    pdfSaved: 'PDF file saved and downloaded!',
    pdfSaveError: 'An error occurred while saving the PDF.'
  }
};

const LANG_STORAGE_KEY = 'pdf_studio_pro_lang';

function detectDeviceLanguage() {
  const candidates = Array.isArray(navigator.languages) && navigator.languages.length
    ? navigator.languages
    : [navigator.language || 'id'];

  for (const rawLang of candidates) {
    const code = String(rawLang).toLowerCase();
    if (code.startsWith('id')) return 'id';
    if (code.startsWith('en')) return 'en';
  }
  return 'en';
}

function getActiveLanguage() {
  const saved = localStorage.getItem(LANG_STORAGE_KEY) || 'auto';
  return saved === 'auto' ? detectDeviceLanguage() : saved;
}

function t(key, vars = {}) {
  const lang = getActiveLanguage();
  let str = (I18N[lang] && I18N[lang][key]) || I18N.id[key] || key;
  Object.keys(vars).forEach((k) => {
    str = str.replace(new RegExp(`\{${k}\}`, 'g'), String(vars[k]));
  });
  return str;
}

function applyTranslations(notifyChange = false) {
  const activeLang = getActiveLanguage();
  document.documentElement.lang = I18N[activeLang]?.lang || activeLang;
  document.title = t('appTitle');

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key && I18N[activeLang]?.[key] !== undefined) {
      el.textContent = I18N[activeLang][key];
    }
  });

  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    const key = el.getAttribute('data-i18n-title');
    if (key && I18N[activeLang]?.[key] !== undefined) {
      el.setAttribute('title', I18N[activeLang][key]);
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key && I18N[activeLang]?.[key] !== undefined) {
      el.setAttribute('placeholder', I18N[activeLang][key]);
    }
  });

  const selectEl = document.getElementById('lang-select');
  if (selectEl) {
    selectEl.value = localStorage.getItem(LANG_STORAGE_KEY) || 'auto';
  }

  // Update dynamic labels if DOM elements exist
  const handleLabel = document.getElementById('drawer-handle-label');
  if (handleLabel && typeof state !== 'undefined') {
    handleLabel.textContent = state.isDrawerOpen ? t('drawerOpenHint') : t('drawerClosedHint');
  }

  const sizeLabelEl = document.getElementById('size-label');
  if (sizeLabelEl && typeof state !== 'undefined') {
    sizeLabelEl.textContent = state.activeTool === 'text' ? t('fontSizeLabel') : t('thicknessLabel');
  }

  const qualityBadgeEl = document.getElementById('render-quality-badge');
  if (qualityBadgeEl && typeof state !== 'undefined') {
    if (state.renderDpiMultiplier === 1.5) qualityBadgeEl.textContent = t('qualityStandard');
    else if (state.renderDpiMultiplier === 3) qualityBadgeEl.textContent = t('qualityUltra');
    else qualityBadgeEl.textContent = t('qualityHigh');
  }

  document.querySelectorAll('.thumb-item span').forEach((spanEl, idx) => {
    spanEl.textContent = `${t('pageLabel')} ${idx + 1}`;
  });

  if (typeof updatePngNupUI === 'function') {
    updatePngNupUI();
  }

  if (notifyChange && typeof showToast === 'function') {
    showToast(t('langChangedToast'), 'info');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  applyTranslations(false);
  const selectEl = document.getElementById('lang-select');
  if (selectEl) {
    selectEl.addEventListener('change', (e) => {
      localStorage.setItem(LANG_STORAGE_KEY, e.target.value);
      applyTranslations(true);
    });
  }
});

window.addEventListener('languagechange', () => {
  if ((localStorage.getItem(LANG_STORAGE_KEY) || 'auto') === 'auto') {
    applyTranslations(false);
  }
});

// =========================================================================
// LOGIKA UTAMA PEMBACA & PENGEDIT PDF
// =========================================================================
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

const state = {
  pdfBytes: null,
  pdfDoc: null,
  fileName: 'dokumen.pdf',

  pages: [], // [{ originalIndex: number, rotation: number }]
  currentPageIdx: 0,

  scale: 1.0,
  renderDpiMultiplier: 2,
  viewMode: 'single',
  isFullScreen: false,
  sidebarVisible: false,
  isDrawerOpen: true,

  activeTool: 'select',
  color: '#ef4444',
  strokeWidth: 4,
  fontSize: 18,

  annotations: {},
  undoStack: [],
  selectedAnnotationId: null,
  selectedPageOrigIdx: null,

  isDrawing: false,
  isDragging: false,
  isPanning: false,
  panStartX: 0,
  panStartY: 0,
  panScrollLeft: 0,
  panScrollTop: 0,
  dragOffsetX: 0,
  dragOffsetY: 0,
  currentAnnotation: null,
  activeTargetPageIdx: 0,
  pendingTextPos: null,

  isPinching: false,
  pinchStartDist: 0,
  pinchStartScale: 1.0,
  zoomHudTimeout: null,
  renderDebounceTimer: null,

  activeRenderTasks: {},
  deferredInstallPrompt: null
};

const els = {
  mainHeader: document.getElementById('main-header'),
  topPersistentBar: document.getElementById('top-persistent-bar'),
  toolDrawer: document.getElementById('tool-drawer'),
  drawerInner: document.getElementById('drawer-inner'),
  drawerHandleBar: document.getElementById('drawer-handle-bar'),
  drawerHandleLabel: document.getElementById('drawer-handle-label'),
  drawerHandleIcon: document.getElementById('drawer-handle-icon'),

  thumbnailSidebar: document.getElementById('thumbnail-sidebar'),
  thumbnailList: document.getElementById('thumbnail-list'),
  sidebarPageCount: document.getElementById('sidebar-page-count'),
  toggleSidebarBtn: document.getElementById('toggle-sidebar-btn'),

  pwaInstallBtn: document.getElementById('pwa-install-btn'),
  pwaHelpModal: document.getElementById('pwa-help-modal'),
  closePwaModalBtn: document.getElementById('close-pwa-modal-btn'),
  okPwaModalBtn: document.getElementById('ok-pwa-modal-btn'),

  fileUpload: document.getElementById('file-upload'),
  imageUpload: document.getElementById('image-upload'),
  fileNameDisplay: document.getElementById('file-name-display'),
  emptyState: document.getElementById('empty-state'),
  workspace: document.getElementById('workspace'),
  pagesContainer: document.getElementById('pages-container'),

  toolBtns: document.querySelectorAll('.tool-btn'),
  colorBtns: document.querySelectorAll('.color-btn'),
  customColorPicker: document.getElementById('custom-color-picker'),
  sizeSlider: document.getElementById('size-slider'),
  sizeLabel: document.getElementById('size-label'),
  sizeValue: document.getElementById('size-value'),
  deleteAnnBtn: document.getElementById('delete-annotation-btn'),
  undoBtn: document.getElementById('undo-btn'),

  exportBtn: document.getElementById('export-btn'),
  settingsDropdownBtn: document.getElementById('settings-dropdown-btn'),
  settingsDropdownMenu: document.getElementById('settings-dropdown-menu'),
  fullscreenToggleBtn: document.getElementById('fullscreen-toggle-btn'),
  fullscreenFloatingControls: document.getElementById('fullscreen-floating-controls'),
  exitFullscreenBtn: document.getElementById('exit-fullscreen-btn'),
  fsPrevBtn: document.getElementById('fs-prev-btn'),
  fsNextBtn: document.getElementById('fs-next-btn'),
  fsPageNum: document.getElementById('fs-page-num'),
  fsTotalPages: document.getElementById('fs-total-pages'),

  viewModeBtns: document.querySelectorAll('.view-mode-btn'),
  dpiBtns: document.querySelectorAll('.dpi-btn'),
  renderQualityBadge: document.getElementById('render-quality-badge'),
  ddRotateCwBtn: document.getElementById('dd-rotate-cw-btn'),
  ddRotateCcwBtn: document.getElementById('dd-rotate-ccw-btn'),
  ddDeletePageBtn: document.getElementById('dd-delete-page-btn'),

  prevPageBtn: document.getElementById('prev-page-btn'),
  nextPageBtn: document.getElementById('next-page-btn'),
  currentPageNum: document.getElementById('current-page-num'),
  totalPagesNum: document.getElementById('total-pages-num'),
  zoomInBtn: document.getElementById('zoom-in-btn'),
  zoomOutBtn: document.getElementById('zoom-out-btn'),
  zoomResetBtn: document.getElementById('zoom-reset-btn'),
  zoomLevelText: document.getElementById('zoom-level-text'),
  zoomHud: document.getElementById('zoom-hud'),
  zoomHudText: document.getElementById('zoom-hud-text'),

  openPngModalBtn: document.getElementById('open-png-modal-btn'),
  pngExportModal: document.getElementById('png-export-modal'),
  closePngModalBtn: document.getElementById('close-png-modal-btn'),
  exportCurrentPngBtn: document.getElementById('export-current-png-btn'),
  exportAllPngZipBtn: document.getElementById('export-all-png-zip-btn'),
  pngProgressWrapper: document.getElementById('png-progress-wrapper'),
  pngProgressText: document.getElementById('png-progress-text'),
  pngProgressPercent: document.getElementById('png-progress-percent'),
  pngProgressBar: document.getElementById('png-progress-bar'),

  floatingTextBox: document.getElementById('floating-text-box'),
  floatingTextInput: document.getElementById('floating-text-input'),
  confirmTextBtn: document.getElementById('confirm-text-btn'),
  cancelTextBtn: document.getElementById('cancel-text-btn'),
  confirmModal: document.getElementById('confirm-modal'),
  modalTitle: document.getElementById('modal-title'),
  modalMessage: document.getElementById('modal-message'),
  modalCancelBtn: document.getElementById('modal-cancel-btn'),
  modalConfirmBtn: document.getElementById('modal-confirm-btn'),
  toastContainer: document.getElementById('toast-container')
};

// =========================================================================
// KONTROL INSTALASI PWA (beforeinstallprompt + Fallback file://)
// =========================================================================
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  state.deferredInstallPrompt = e;
  els.pwaInstallBtn.classList.remove('hidden');
});

window.addEventListener('appinstalled', () => {
  state.deferredInstallPrompt = null;
  els.pwaInstallBtn.classList.add('hidden');
  showToast(t('pwaInstalled'), 'success');
});

const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
if (!isStandalone && window.location.protocol === 'file:') {
  els.pwaInstallBtn.classList.remove('hidden');
}

els.pwaInstallBtn.addEventListener('click', async () => {
  if (state.deferredInstallPrompt) {
    state.deferredInstallPrompt.prompt();
    const { outcome } = await state.deferredInstallPrompt.userChoice;
    if (outcome === 'accepted') {
      els.pwaInstallBtn.classList.add('hidden');
    }
    state.deferredInstallPrompt = null;
  } else {
    els.pwaHelpModal.classList.remove('hidden');
  }
});

els.closePwaModalBtn.addEventListener('click', () => els.pwaHelpModal.classList.add('hidden'));
els.okPwaModalBtn.addEventListener('click', () => els.pwaHelpModal.classList.add('hidden'));

// =========================================================================
// UTILITAS UI (TOAST, MODAL, ZOOM HUD)
// =========================================================================
function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  const colors = {
    info: 'bg-slate-900 border-indigo-500 text-slate-100',
    success: 'bg-slate-900 border-emerald-500 text-emerald-300',
    error: 'bg-slate-900 border-red-500 text-red-300',
    warning: 'bg-slate-900 border-amber-500 text-amber-300'
  };
  const icons = {
    info: 'fa-circle-info text-indigo-400',
    success: 'fa-circle-check text-emerald-400',
    error: 'fa-circle-exclamation text-red-400',
    warning: 'fa-triangle-exclamation text-amber-400'
  };

  toast.className = `pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl border-l-4 shadow-2xl text-xs sm:text-sm font-medium transition-all transform translate-y-2 opacity-0 ${colors[type]}`;
  toast.innerHTML = `<i class="fa-solid ${icons[type]} text-base"></i><span>${message}</span>`;

  els.toastContainer.appendChild(toast);
  requestAnimationFrame(() => toast.classList.remove('translate-y-2', 'opacity-0'));

  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-2');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function showConfirm(title, message) {
  return new Promise((resolve) => {
    els.modalTitle.textContent = title;
    els.modalMessage.textContent = message;
    els.confirmModal.classList.remove('hidden');

    const cleanup = (result) => {
      els.confirmModal.classList.add('hidden');
      els.modalConfirmBtn.removeEventListener('click', onConfirm);
      els.modalCancelBtn.removeEventListener('click', onCancel);
      resolve(result);
    };

    const onConfirm = () => cleanup(true);
    const onCancel = () => cleanup(false);

    els.modalConfirmBtn.addEventListener('click', onConfirm);
    els.modalCancelBtn.addEventListener('click', onCancel);
  });
}

function showZoomHud(scaleVal) {
  const pct = `${Math.round(scaleVal * 100)}%`;
  els.zoomHudText.textContent = pct;
  els.zoomLevelText.textContent = pct;
  els.zoomHud.classList.remove('hidden');
  clearTimeout(state.zoomHudTimeout);
  state.zoomHudTimeout = setTimeout(() => {
    els.zoomHud.classList.add('hidden');
  }, 1000);
}

// =========================================================================
// KONTROL SLIDE-IN / SLIDE-OUT LACI ALAT DARI ATAS (SENTUH & KLIK)
// =========================================================================
function setDrawerState(open) {
  state.isDrawerOpen = open;
  if (open) {
    els.toolDrawer.classList.remove('drawer-closed');
    els.drawerHandleLabel.textContent = t('drawerOpenHint');
    els.drawerHandleIcon.style.transform = 'rotate(0deg)';
  } else {
    els.toolDrawer.classList.add('drawer-closed');
    els.settingsDropdownMenu.classList.add('hidden');
    hideFloatingText();
    els.drawerHandleLabel.textContent = t('drawerClosedHint');
    els.drawerHandleIcon.style.transform = 'rotate(180deg)';
  }
}

els.drawerHandleBar.addEventListener('click', () => {
  setDrawerState(!state.isDrawerOpen);
});

let swipeStartY = 0;
let isSwipingDrawer = false;

const handleSwipeStart = (e) => {
  if (e.touches.length !== 1) return;
  swipeStartY = e.touches[0].clientY;
  isSwipingDrawer = true;
};

const handleSwipeMove = (e) => {
  if (!isSwipingDrawer || e.touches.length !== 1) return;
  const deltaY = e.touches[0].clientY - swipeStartY;
  if (Math.abs(deltaY) > 22) {
    if (deltaY < -22 && state.isDrawerOpen) {
      setDrawerState(false);
      isSwipingDrawer = false;
    } else if (deltaY > 22 && !state.isDrawerOpen) {
      setDrawerState(true);
      isSwipingDrawer = false;
    }
  }
};

const handleSwipeEnd = () => {
  isSwipingDrawer = false;
};

els.drawerHandleBar.addEventListener('touchstart', handleSwipeStart, { passive: true });
els.drawerHandleBar.addEventListener('touchmove', handleSwipeMove, { passive: true });
els.drawerHandleBar.addEventListener('touchend', handleSwipeEnd);

els.topPersistentBar.addEventListener('touchstart', handleSwipeStart, { passive: true });
els.topPersistentBar.addEventListener('touchmove', handleSwipeMove, { passive: true });
els.topPersistentBar.addEventListener('touchend', handleSwipeEnd);

// =========================================================================
// DROPDOWN PENGATURAN PDF & MODE FULL SCREEN
// =========================================================================
function positionSettingsDropdown() {
  const rect = els.settingsDropdownBtn.getBoundingClientRect();
  const menuWidth = Math.min(320, window.innerWidth - 24);
  const left = Math.max(12, Math.min(rect.left, window.innerWidth - menuWidth - 12));
  const top = Math.min(rect.bottom + 8, window.innerHeight - 360);

  els.settingsDropdownMenu.style.width = `${menuWidth}px`;
  els.settingsDropdownMenu.style.left = `${left}px`;
  els.settingsDropdownMenu.style.top = `${Math.max(12, top)}px`;
}

els.settingsDropdownBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  const willOpen = els.settingsDropdownMenu.classList.contains('hidden');
  if (willOpen) {
    positionSettingsDropdown();
    els.settingsDropdownMenu.classList.remove('hidden');
  } else {
    els.settingsDropdownMenu.classList.add('hidden');
  }
});

window.addEventListener('resize', () => {
  if (!els.settingsDropdownMenu.classList.contains('hidden')) {
    positionSettingsDropdown();
  }
});

document.addEventListener('click', (e) => {
  if (!els.settingsDropdownMenu.contains(e.target) && !els.settingsDropdownBtn.contains(e.target)) {
    els.settingsDropdownMenu.classList.add('hidden');
  }
});

async function toggleFullScreen(forceState = null) {
  const targetState = forceState !== null ? forceState : !state.isFullScreen;
  state.isFullScreen = targetState;
  els.settingsDropdownMenu.classList.add('hidden');

  if (targetState) {
    els.mainHeader.classList.add('hidden');
    els.thumbnailSidebar.classList.add('hidden');
    els.fullscreenFloatingControls.classList.remove('hidden');
    els.workspace.classList.remove('p-3', 'sm:p-6');
    els.workspace.classList.add('p-1');

    try {
      if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      }
    } catch (err) {}
    showToast('Mode Layar Penuh aktif.', 'info');
  } else {
    els.mainHeader.classList.remove('hidden');
    if (state.sidebarVisible && state.pages.length > 0) {
      els.thumbnailSidebar.classList.remove('hidden');
      els.thumbnailSidebar.classList.add('flex');
    }
    els.fullscreenFloatingControls.classList.add('hidden');
    els.workspace.classList.add('p-3', 'sm:p-6');
    els.workspace.classList.remove('p-1');

    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch (err) {}
  }
}

els.fullscreenToggleBtn.addEventListener('click', () => toggleFullScreen(true));
els.exitFullscreenBtn.addEventListener('click', () => toggleFullScreen(false));
document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement && state.isFullScreen) toggleFullScreen(false);
});

els.viewModeBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.viewMode;
    if (state.viewMode === mode) return;
    state.viewMode = mode;

    els.viewModeBtns.forEach(b => {
      b.classList.toggle('active', b.dataset.viewMode === mode);
      b.classList.toggle('bg-slate-800', b.dataset.viewMode === mode);
      b.classList.toggle('text-white', b.dataset.viewMode === mode);
      b.classList.toggle('text-slate-400', b.dataset.viewMode !== mode);
    });
    renderWorkspacePages();
  });
});

els.dpiBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const dpi = parseFloat(btn.dataset.dpi);
    state.renderDpiMultiplier = dpi;
    const labels = { '1.5': t('qualityStandard'), '2': t('qualityHigh'), '3': t('qualityUltra') };
    els.renderQualityBadge.textContent = labels[btn.dataset.dpi] || `${dpi}x`;

    els.dpiBtns.forEach(b => {
      const isMatch = parseFloat(b.dataset.dpi) === dpi;
      b.classList.toggle('active', isMatch);
      b.classList.toggle('bg-slate-800', isMatch);
      b.classList.toggle('text-white', isMatch);
      b.classList.toggle('text-slate-400', !isMatch);
    });
    renderWorkspacePages();
  });
});

els.toggleSidebarBtn.addEventListener('click', () => {
  state.sidebarVisible = !state.sidebarVisible;
  els.thumbnailSidebar.classList.toggle('hidden', !state.sidebarVisible);
  els.thumbnailSidebar.classList.toggle('flex', state.sidebarVisible);
});

// =========================================================================
// MEMUAT DOKUMEN PDF & RENDER THUMBNAIL
// =========================================================================
async function loadPDFFile(file) {
  if (!file || file.type !== 'application/pdf') {
    showToast(t('invalidPdf'), 'error');
    return;
  }

  try {
    showToast(t('loadingPdf'), 'info');
    const arrayBuffer = await file.arrayBuffer();
    state.pdfBytes = arrayBuffer.slice(0);
    state.fileName = file.name;
    els.fileNameDisplay.textContent = file.name;

    const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
    state.pdfDoc = await loadingTask.promise;

    state.pages = [];
    state.annotations = {};
    state.undoStack = [];
    for (let i = 0; i < state.pdfDoc.numPages; i++) {
      state.pages.push({ originalIndex: i, rotation: 0 });
      state.annotations[i] = [];
    }

    state.currentPageIdx = 0;
    state.selectedAnnotationId = null;
    state.selectedPageOrigIdx = null;

    els.emptyState.classList.add('hidden');
    els.pagesContainer.classList.remove('hidden');
    els.drawerInner.classList.remove('opacity-50', 'pointer-events-none');
    els.openPngModalBtn.disabled = false;
    els.exportBtn.disabled = false;
    els.toggleSidebarBtn.classList.remove('hidden');

    state.sidebarVisible = window.innerWidth >= 768;
    els.thumbnailSidebar.classList.toggle('hidden', !state.sidebarVisible);
    els.thumbnailSidebar.classList.toggle('flex', state.sidebarVisible);

    const firstPage = await state.pdfDoc.getPage(1);
    const baseVp = firstPage.getViewport({ scale: 1.0 });
    const availWidth = els.workspace.clientWidth - (window.innerWidth < 640 ? 24 : 64);
    state.scale = Math.min(1.2, Math.max(0.45, +(availWidth / baseVp.width).toFixed(2)));

    setDrawerState(true);
    await renderThumbnails();
    await renderWorkspacePages();
    showToast(t('pdfLoaded'), 'success');
  } catch (err) {
    console.error(err);
    showToast(t('pdfLoadError'), 'error');
  }
}

async function renderThumbnails() {
  els.thumbnailList.innerHTML = '';
  els.sidebarPageCount.textContent = state.pages.length;

  for (let i = 0; i < state.pages.length; i++) {
    const pageMeta = state.pages[i];
    const page = await state.pdfDoc.getPage(pageMeta.originalIndex + 1);
    const totalRotation = (page.rotate + pageMeta.rotation) % 360;
    const viewport = page.getViewport({ scale: 0.22, rotation: totalRotation });

    const itemDiv = document.createElement('div');
    itemDiv.dataset.pageIdx = i;
    itemDiv.className = `thumb-item cursor-pointer rounded-xl p-2 border transition flex flex-col items-center gap-1.5 ${
      i === state.currentPageIdx
        ? 'bg-indigo-600/20 border-indigo-500 shadow-md'
        : 'bg-slate-950/70 border-slate-800 hover:border-slate-600'
    }`;

    const canvas = document.createElement('canvas');
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    canvas.className = 'rounded shadow bg-white max-w-full h-auto';

    const label = document.createElement('span');
    label.className = 'text-[11px] font-medium text-slate-300';
    label.textContent = `${t('pageLabel')} ${i + 1}`;

    itemDiv.appendChild(canvas);
    itemDiv.appendChild(label);
    els.thumbnailList.appendChild(itemDiv);

    await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;

    itemDiv.addEventListener('click', () => {
      state.currentPageIdx = i;
      state.selectedAnnotationId = null;
      updateActiveThumbnail();
      updateNavigationUI();
      if (state.viewMode === 'single') {
        renderWorkspacePages();
      } else {
        const targetEl = document.getElementById(`page-wrapper-${i}`);
        if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }
}

function updateActiveThumbnail() {
  const items = els.thumbnailList.querySelectorAll('.thumb-item');
  items.forEach((item, idx) => {
    const isActive = idx === state.currentPageIdx;
    item.classList.toggle('bg-indigo-600/20', isActive);
    item.classList.toggle('border-indigo-500', isActive);
    item.classList.toggle('shadow-md', isActive);
    item.classList.toggle('bg-slate-950/70', !isActive);
    item.classList.toggle('border-slate-800', !isActive);
  });
}

// =========================================================================
// MERENDER HALAMAN PDF UTAMA
// =========================================================================
async function renderWorkspacePages() {
  if (!state.pdfDoc || state.pages.length === 0) return;

  Object.values(state.activeRenderTasks).forEach(task => {
    try { task.cancel(); } catch (e) {}
  });
  state.activeRenderTasks = {};

  hideFloatingText();
  els.pagesContainer.innerHTML = '';

  const indicesToRender = state.viewMode === 'single'
    ? [state.currentPageIdx]
    : state.pages.map((_, idx) => idx);

  for (const pageIdx of indicesToRender) {
    const pageMeta = state.pages[pageIdx];
    if (!pageMeta) continue;

    const page = await state.pdfDoc.getPage(pageMeta.originalIndex + 1);
    const totalRotation = (page.rotate + pageMeta.rotation) % 360;

    const displayViewport = page.getViewport({ scale: state.scale, rotation: totalRotation });
    const internalScale = state.scale * state.renderDpiMultiplier;
    const renderViewport = page.getViewport({ scale: internalScale, rotation: totalRotation });

    const wrapper = document.createElement('div');
    wrapper.id = `page-wrapper-${pageIdx}`;
    wrapper.dataset.pageIdx = pageIdx;
    wrapper.dataset.unscaledW = displayViewport.width / state.scale;
    wrapper.dataset.unscaledH = displayViewport.height / state.scale;
    wrapper.className = 'page-wrapper relative shadow-2xl bg-white rounded-sm overflow-hidden flex-shrink-0';
    wrapper.style.width = `${displayViewport.width}px`;
    wrapper.style.height = `${displayViewport.height}px`;

    const pdfCanvas = document.createElement('canvas');
    pdfCanvas.width = Math.floor(renderViewport.width);
    pdfCanvas.height = Math.floor(renderViewport.height);
    pdfCanvas.style.width = '100%';
    pdfCanvas.style.height = '100%';
    pdfCanvas.className = 'block';

    const annCanvas = document.createElement('canvas');
    annCanvas.width = Math.floor(renderViewport.width);
    annCanvas.height = Math.floor(renderViewport.height);
    annCanvas.style.width = '100%';
    annCanvas.style.height = '100%';
    annCanvas.dataset.pageIdx = pageIdx;
    annCanvas.className = 'ann-canvas absolute top-0 left-0';
    updateCanvasCursor(annCanvas);

    wrapper.appendChild(pdfCanvas);
    wrapper.appendChild(annCanvas);
    els.pagesContainer.appendChild(wrapper);

    const renderTask = page.render({
      canvasContext: pdfCanvas.getContext('2d'),
      viewport: renderViewport
    });
    state.activeRenderTasks[pageIdx] = renderTask;

    try {
      await renderTask.promise;
    } catch (err) {
      if (err?.name !== 'RenderingCancelledException') console.error(err);
    }

    renderPageAnnotations(annCanvas, pageIdx);
    attachCanvasEvents(annCanvas, pageIdx);
  }

  updateNavigationUI();
  updateActiveThumbnail();
}

function updateCanvasCursor(canvas) {
  if (state.activeTool === 'select') {
    canvas.style.cursor = 'grab';
  } else if (state.activeTool === 'text') {
    canvas.style.cursor = 'text';
  } else {
    canvas.style.cursor = 'crosshair';
  }
}

function updateNavigationUI() {
  const curr = state.pages.length > 0 ? state.currentPageIdx + 1 : 0;
  const tot = state.pages.length;

  els.currentPageNum.textContent = curr;
  els.totalPagesNum.textContent = tot;
  els.fsPageNum.textContent = curr;
  els.fsTotalPages.textContent = tot;

  els.prevPageBtn.disabled = state.currentPageIdx <= 0;
  els.nextPageBtn.disabled = state.currentPageIdx >= state.pages.length - 1;
  els.fsPrevBtn.disabled = state.currentPageIdx <= 0;
  els.fsNextBtn.disabled = state.currentPageIdx >= state.pages.length - 1;

  els.zoomLevelText.textContent = `${Math.round(state.scale * 100)}%`;

  const hasSelected = Boolean(state.selectedAnnotationId);
  els.deleteAnnBtn.classList.toggle('hidden', !hasSelected);
  els.deleteAnnBtn.classList.toggle('flex', hasSelected);
}

// =========================================================================
// RENDERING ANOTASI PADA KANVAS
// =========================================================================
function drawAnnotationsOnContext(ctx, origIdx, scaleFactor, includeSelectionBox = true, tempAnn = null) {
  const list = state.annotations[origIdx] || [];
  const itemsToDraw = tempAnn ? [...list, tempAnn] : list;

  itemsToDraw.forEach(ann => {
    ctx.save();

    if (ann.type === 'draw') {
      if (ann.points.length > 1) {
        ctx.beginPath();
        ctx.strokeStyle = ann.color;
        ctx.lineWidth = ann.strokeWidth * scaleFactor;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.moveTo(ann.points[0].x * scaleFactor, ann.points[0].y * scaleFactor);
        for (let i = 1; i < ann.points.length; i++) {
          ctx.lineTo(ann.points[i].x * scaleFactor, ann.points[i].y * scaleFactor);
        }
        ctx.stroke();
      }
    } else if (ann.type === 'highlight') {
      ctx.fillStyle = ann.color;
      ctx.globalAlpha = 0.35;
      ctx.fillRect(ann.x * scaleFactor, ann.y * scaleFactor, ann.width * scaleFactor, ann.height * scaleFactor);
    } else if (ann.type === 'rect') {
      ctx.strokeStyle = ann.color;
      ctx.lineWidth = ann.strokeWidth * scaleFactor;
      ctx.strokeRect(ann.x * scaleFactor, ann.y * scaleFactor, ann.width * scaleFactor, ann.height * scaleFactor);
    } else if (ann.type === 'circle') {
      ctx.strokeStyle = ann.color;
      ctx.lineWidth = ann.strokeWidth * scaleFactor;
      ctx.beginPath();
      const centerX = (ann.x + ann.width / 2) * scaleFactor;
      const centerY = (ann.y + ann.height / 2) * scaleFactor;
      const radiusX = Math.abs(ann.width / 2) * scaleFactor;
      const radiusY = Math.abs(ann.height / 2) * scaleFactor;
      ctx.ellipse(centerX, centerY, radiusX, radiusY, 0, 0, 2 * Math.PI);
      ctx.stroke();
    } else if (ann.type === 'text') {
      ctx.fillStyle = ann.color;
      ctx.font = `600 ${ann.fontSize * scaleFactor}px Inter, sans-serif`;
      ctx.textBaseline = 'top';
      ctx.fillText(ann.text, ann.x * scaleFactor, ann.y * scaleFactor);
    } else if (ann.type === 'image' && ann.imgElement) {
      ctx.drawImage(ann.imgElement, ann.x * scaleFactor, ann.y * scaleFactor, ann.width * scaleFactor, ann.height * scaleFactor);
    }

    if (includeSelectionBox && ann.id === state.selectedAnnotationId) {
      const bbox = getAnnotationBoundingBox(ann, ctx);
      ctx.globalAlpha = 1;
      ctx.strokeStyle = '#6366f1';
      ctx.lineWidth = 1.5 * scaleFactor;
      ctx.setLineDash([5 * scaleFactor, 4 * scaleFactor]);
      ctx.strokeRect(
        (bbox.x - 4) * scaleFactor,
        (bbox.y - 4) * scaleFactor,
        (bbox.width + 8) * scaleFactor,
        (bbox.height + 8) * scaleFactor
      );
    }

    ctx.restore();
  });
}

function renderPageAnnotations(annCanvas, pageIdx) {
  if (!state.pages[pageIdx]) return;
  const ctx = annCanvas.getContext('2d');
  ctx.clearRect(0, 0, annCanvas.width, annCanvas.height);
  const origIdx = state.pages[pageIdx].originalIndex;
  const totalPixelScale = state.scale * state.renderDpiMultiplier;
  const temp = (state.activeTargetPageIdx === pageIdx) ? state.currentAnnotation : null;
  drawAnnotationsOnContext(ctx, origIdx, totalPixelScale, true, temp);
}

function renderAllVisibleAnnotations() {
  document.querySelectorAll('.ann-canvas').forEach(canvas => {
    const pIdx = parseInt(canvas.dataset.pageIdx, 10);
    renderPageAnnotations(canvas, pIdx);
  });
}

function getAnnotationBoundingBox(ann, ctxRef = null) {
  if (ann.type === 'draw') {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    ann.points.forEach(p => {
      if (p.x < minX) minX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.x > maxX) maxX = p.x;
      if (p.y > maxY) maxY = p.y;
    });
    return { x: minX, y: minY, width: Math.max(maxX - minX, 12), height: Math.max(maxY - minY, 12) };
  } else if (ann.type === 'text') {
    const tempCtx = ctxRef || document.createElement('canvas').getContext('2d');
    tempCtx.save();
    tempCtx.font = `600 ${ann.fontSize}px Inter, sans-serif`;
    const metrics = tempCtx.measureText(ann.text);
    tempCtx.restore();
    return { x: ann.x, y: ann.y, width: metrics.width, height: ann.fontSize * 1.25 };
  } else {
    const x = ann.width < 0 ? ann.x + ann.width : ann.x;
    const y = ann.height < 0 ? ann.y + ann.height : ann.y;
    return { x, y, width: Math.abs(ann.width), height: Math.abs(ann.height) };
  }
}

// =========================================================================
// PINCH-TO-ZOOM (DUA JARI) & CTRL+SCROLL ZOOM HALUS
// =========================================================================
function getTouchDistance(t1, t2) {
  return Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY);
}

function applySmoothZoom(newScale) {
  const clamped = Math.min(4.0, Math.max(0.35, +newScale.toFixed(2)));
  if (clamped === state.scale) return;

  document.querySelectorAll('.page-wrapper').forEach(wrapper => {
    const uw = parseFloat(wrapper.dataset.unscaledW);
    const uh = parseFloat(wrapper.dataset.unscaledH);
    if (uw && uh) {
      wrapper.style.width = `${uw * clamped}px`;
      wrapper.style.height = `${uh * clamped}px`;
    }
  });

  showZoomHud(clamped);

  clearTimeout(state.renderDebounceTimer);
  state.renderDebounceTimer = setTimeout(async () => {
    state.scale = clamped;
    await renderWorkspacePages();
  }, 200);
}

els.workspace.addEventListener('touchstart', (e) => {
  if (e.touches.length >= 2 && state.pages.length > 0) {
    e.preventDefault();
    state.isPinching = true;
    state.isDrawing = false;
    state.isDragging = false;
    state.isPanning = false;
    state.currentAnnotation = null;
    renderAllVisibleAnnotations();

    state.pinchStartDist = getTouchDistance(e.touches[0], e.touches[1]);
    state.pinchStartScale = state.scale;
  }
}, { passive: false });

els.workspace.addEventListener('touchmove', (e) => {
  if (state.isPinching && e.touches.length >= 2) {
    e.preventDefault();
    const currentDist = getTouchDistance(e.touches[0], e.touches[1]);
    if (state.pinchStartDist > 0) {
      const targetScale = state.pinchStartScale * (currentDist / state.pinchStartDist);
      applySmoothZoom(targetScale);
    }
  }
}, { passive: false });

els.workspace.addEventListener('touchend', (e) => {
  if (state.isPinching && e.touches.length < 2) {
    state.isPinching = false;
  }
});

els.workspace.addEventListener('wheel', (e) => {
  if ((e.ctrlKey || e.metaKey) && state.pages.length > 0) {
    e.preventDefault();
    const delta = -e.deltaY * 0.004;
    applySmoothZoom(state.scale * (1 + delta));
  }
}, { passive: false });

// =========================================================================
// INTERAKSI ANOTASI & PAN HALAMAN PADA KANVAS
// =========================================================================
function getNormalizedCoords(e, canvas) {
  const rect = canvas.getBoundingClientRect();
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  const clientY = e.touches ? e.touches[0].clientY : e.clientY;
  const wrapper = canvas.parentElement;
  const unscaledW = parseFloat(wrapper.dataset.unscaledW) || (rect.width / state.scale);
  const currentVisualScale = rect.width / unscaledW;

  return {
    x: (clientX - rect.left) / currentVisualScale,
    y: (clientY - rect.top) / currentVisualScale
  };
}

function attachCanvasEvents(canvas, pageIdx) {
  const onStart = (e) => {
    if (state.isPinching || (e.touches && e.touches.length > 1)) return;

    state.currentPageIdx = pageIdx;
    state.activeTargetPageIdx = pageIdx;
    updateActiveThumbnail();
    updateNavigationUI();

    const pos = getNormalizedCoords(e, canvas);
    const origIdx = state.pages[pageIdx].originalIndex;
    const list = state.annotations[origIdx] || [];

    if (state.activeTool === 'text') {
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      state.pendingTextPos = { x: pos.x, y: pos.y, origIdx };

      els.floatingTextBox.style.left = `${Math.min(clientX, window.innerWidth - 250)}px`;
      els.floatingTextBox.style.top = `${Math.min(clientY, window.innerHeight - 95)}px`;
      els.floatingTextBox.classList.remove('hidden');
      els.floatingTextInput.value = '';
      setTimeout(() => els.floatingTextInput.focus(), 10);
      return;
    }

    if (state.activeTool === 'select') {
      let hitAnn = null;
      for (let i = list.length - 1; i >= 0; i--) {
        const bbox = getAnnotationBoundingBox(list[i]);
        const pad = 10;
        if (
          pos.x >= bbox.x - pad &&
          pos.x <= bbox.x + bbox.width + pad &&
          pos.y >= bbox.y - pad &&
          pos.y <= bbox.y + bbox.height + pad
        ) {
          hitAnn = list[i];
          break;
        }
      }

      if (hitAnn) {
        if (e.cancelable) e.preventDefault();
        state.selectedAnnotationId = hitAnn.id;
        state.selectedPageOrigIdx = origIdx;
        state.isDragging = true;
        state.dragOffsetX = pos.x;
        state.dragOffsetY = pos.y;
      } else {
        state.selectedAnnotationId = null;
        state.selectedPageOrigIdx = null;
        state.isPanning = true;
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        state.panStartX = clientX;
        state.panStartY = clientY;
        state.panScrollLeft = els.workspace.scrollLeft;
        state.panScrollTop = els.workspace.scrollTop;
        canvas.style.cursor = 'grabbing';
      }
      updateNavigationUI();
      renderAllVisibleAnnotations();
      return;
    }

    if (e.cancelable) e.preventDefault();
    state.isDrawing = true;
    state.selectedAnnotationId = null;
    updateNavigationUI();

    const id = 'ann_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
    if (state.activeTool === 'draw') {
      state.currentAnnotation = {
        id,
        type: 'draw',
        color: state.color,
        strokeWidth: state.strokeWidth,
        points: [{ x: pos.x, y: pos.y }]
      };
    } else if (['highlight', 'rect', 'circle'].includes(state.activeTool)) {
      state.currentAnnotation = {
        id,
        type: state.activeTool,
        color: state.color,
        strokeWidth: state.strokeWidth,
        x: pos.x,
        y: pos.y,
        width: 0,
        height: 0
      };
    }
  };

  const onMove = (e) => {
    if (state.isPinching || (e.touches && e.touches.length > 1)) return;

    if (state.isPanning) {
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      els.workspace.scrollLeft = state.panScrollLeft - (clientX - state.panStartX);
      els.workspace.scrollTop = state.panScrollTop - (clientY - state.panStartY);
      return;
    }

    if (!state.isDrawing && !state.isDragging) return;
    if (e.cancelable) e.preventDefault();

    const pos = getNormalizedCoords(e, canvas);

    if (state.isDragging && state.selectedAnnotationId && state.selectedPageOrigIdx !== null) {
      const list = state.annotations[state.selectedPageOrigIdx] || [];
      const ann = list.find(a => a.id === state.selectedAnnotationId);
      if (ann) {
        const dx = pos.x - state.dragOffsetX;
        const dy = pos.y - state.dragOffsetY;
        state.dragOffsetX = pos.x;
        state.dragOffsetY = pos.y;

        if (ann.type === 'draw') {
          ann.points.forEach(p => { p.x += dx; p.y += dy; });
        } else {
          ann.x += dx;
          ann.y += dy;
        }
        renderPageAnnotations(canvas, pageIdx);
      }
      return;
    }

    if (state.isDrawing && state.currentAnnotation) {
      if (state.currentAnnotation.type === 'draw') {
        state.currentAnnotation.points.push({ x: pos.x, y: pos.y });
      } else {
        state.currentAnnotation.width = pos.x - state.currentAnnotation.x;
        state.currentAnnotation.height = pos.y - state.currentAnnotation.y;
      }
      renderPageAnnotations(canvas, pageIdx);
    }
  };

  const onEnd = () => {
    if (state.isPanning) {
      state.isPanning = false;
      updateCanvasCursor(canvas);
    }
    if (state.isDragging) {
      state.isDragging = false;
    }
    if (state.isDrawing && state.currentAnnotation) {
      state.isDrawing = false;
      const origIdx = state.pages[pageIdx].originalIndex;
      const ann = state.currentAnnotation;

      if (['highlight', 'rect', 'circle'].includes(ann.type)) {
        if (ann.width < 0) { ann.x += ann.width; ann.width = Math.abs(ann.width); }
        if (ann.height < 0) { ann.y += ann.height; ann.height = Math.abs(ann.height); }
        if (ann.width > 3 || ann.height > 3) {
          state.annotations[origIdx].push(ann);
          state.undoStack.push({ origIdx, id: ann.id });
        }
      } else if (ann.type === 'draw' && ann.points.length > 1) {
        state.annotations[origIdx].push(ann);
        state.undoStack.push({ origIdx, id: ann.id });
      }

      state.currentAnnotation = null;
      renderPageAnnotations(canvas, pageIdx);
    }
  };

  canvas.addEventListener('mousedown', onStart);
  canvas.addEventListener('mousemove', onMove);
  window.addEventListener('mouseup', onEnd);

  canvas.addEventListener('touchstart', onStart, { passive: false });
  canvas.addEventListener('touchmove', onMove, { passive: false });
  canvas.addEventListener('touchend', onEnd);
}

// =========================================================================
// TEKS MELAYANG, SISIPKAN GAMBAR & UNDO
// =========================================================================
function hideFloatingText() {
  els.floatingTextBox.classList.add('hidden');
  state.pendingTextPos = null;
}

function commitFloatingText() {
  const text = els.floatingTextInput.value.trim();
  if (text && state.pendingTextPos) {
    const { x, y, origIdx } = state.pendingTextPos;
    const newTextAnn = {
      id: 'ann_' + Date.now(),
      type: 'text',
      text,
      x,
      y,
      color: state.color,
      fontSize: state.fontSize
    };
    state.annotations[origIdx].push(newTextAnn);
    state.undoStack.push({ origIdx, id: newTextAnn.id });
    state.selectedAnnotationId = newTextAnn.id;
    state.selectedPageOrigIdx = origIdx;

    setActiveTool('select');
    renderAllVisibleAnnotations();
  }
  hideFloatingText();
}

els.confirmTextBtn.addEventListener('click', commitFloatingText);
els.cancelTextBtn.addEventListener('click', hideFloatingText);
els.floatingTextInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') commitFloatingText();
  if (e.key === 'Escape') hideFloatingText();
});

els.imageUpload.addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file || state.pages.length === 0) return;

  const pageMeta = state.pages[state.currentPageIdx];
  const page = await state.pdfDoc.getPage(pageMeta.originalIndex + 1);
  const unscaledVp = page.getViewport({ scale: 1.0, rotation: (page.rotate + pageMeta.rotation) % 360 });

  const reader = new FileReader();
  reader.onload = (event) => {
    const img = new Image();
    img.onload = () => {
      const maxW = 180;
      const ratio = img.height / img.width;
      const w = Math.min(img.width, maxW);
      const h = w * ratio;

      const newImgAnn = {
        id: 'ann_' + Date.now(),
        type: 'image',
        dataUrl: event.target.result,
        mimeType: file.type,
        imgElement: img,
        x: (unscaledVp.width - w) / 2,
        y: (unscaledVp.height - h) / 2,
        width: w,
        height: h
      };

      state.annotations[pageMeta.originalIndex].push(newImgAnn);
      state.undoStack.push({ origIdx: pageMeta.originalIndex, id: newImgAnn.id });
      state.selectedAnnotationId = newImgAnn.id;
      state.selectedPageOrigIdx = pageMeta.originalIndex;

      setActiveTool('select');
      renderAllVisibleAnnotations();
      showToast('Gambar disisipkan! Seret untuk mengatur posisi.', 'success');
    };
    img.src = event.target.result;
  };
  reader.readAsDataURL(file);
  e.target.value = '';
});

els.undoBtn.addEventListener('click', () => {
  while (state.undoStack.length > 0) {
    const lastAction = state.undoStack.pop();
    const list = state.annotations[lastAction.origIdx] || [];
    const idx = list.findIndex(a => a.id === lastAction.id);
    if (idx !== -1) {
      list.splice(idx, 1);
      if (state.selectedAnnotationId === lastAction.id) {
        state.selectedAnnotationId = null;
        state.selectedPageOrigIdx = null;
      }
      updateNavigationUI();
      renderAllVisibleAnnotations();
      showToast('Anotasi terakhir diurungkan.', 'info');
      return;
    }
  }
  showToast('Tidak ada anotasi untuk diurungkan.', 'info');
});

// =========================================================================
// KONTROL ALAT, PROPERTI, NAVIGASI & ROTASI HALAMAN
// =========================================================================
function setActiveTool(toolName) {
  state.activeTool = toolName;
  hideFloatingText();

  els.toolBtns.forEach(btn => {
    const isActive = btn.dataset.tool === toolName;
    btn.classList.toggle('active', isActive);
    btn.classList.toggle('bg-indigo-600', isActive);
    btn.classList.toggle('text-white', isActive);
    btn.classList.toggle('hover:bg-slate-800', !isActive);
    btn.classList.toggle('text-slate-300', !isActive);
  });

  document.querySelectorAll('.ann-canvas').forEach(updateCanvasCursor);

  if (toolName === 'text') {
    els.sizeLabel.textContent = t('fontSizeLabel');
    els.sizeSlider.min = 10;
    els.sizeSlider.max = 64;
    els.sizeSlider.value = state.fontSize;
    els.sizeValue.textContent = `${state.fontSize}px`;
  } else {
    els.sizeLabel.textContent = t('thicknessLabel');
    els.sizeSlider.min = 1;
    els.sizeSlider.max = 20;
    els.sizeSlider.value = state.strokeWidth;
    els.sizeValue.textContent = `${state.strokeWidth}px`;
  }

  if (toolName === 'highlight' && state.color === '#ef4444') {
    setColor('#facc15');
  }
}

function setColor(hexColor) {
  state.color = hexColor;
  els.customColorPicker.value = hexColor;

  els.colorBtns.forEach(btn => {
    const match = btn.dataset.color.toLowerCase() === hexColor.toLowerCase();
    btn.classList.toggle('ring-2', match);
    btn.classList.toggle('ring-white', match);
    btn.classList.toggle('scale-110', match);
  });

  if (state.selectedAnnotationId && state.selectedPageOrigIdx !== null) {
    const ann = (state.annotations[state.selectedPageOrigIdx] || []).find(a => a.id === state.selectedAnnotationId);
    if (ann && ann.type !== 'image') {
      ann.color = hexColor;
      renderAllVisibleAnnotations();
    }
  }
}

els.toolBtns.forEach(btn => btn.addEventListener('click', () => setActiveTool(btn.dataset.tool)));
els.colorBtns.forEach(btn => btn.addEventListener('click', () => setColor(btn.dataset.color)));
els.customColorPicker.addEventListener('input', (e) => setColor(e.target.value));

els.sizeSlider.addEventListener('input', (e) => {
  const val = parseInt(e.target.value, 10);
  els.sizeValue.textContent = `${val}px`;
  if (state.activeTool === 'text') state.fontSize = val;
  else state.strokeWidth = val;

  if (state.selectedAnnotationId && state.selectedPageOrigIdx !== null) {
    const ann = (state.annotations[state.selectedPageOrigIdx] || []).find(a => a.id === state.selectedAnnotationId);
    if (ann) {
      if (ann.type === 'text') ann.fontSize = val;
      else if (ann.strokeWidth !== undefined) ann.strokeWidth = val;
      renderAllVisibleAnnotations();
    }
  }
});

function deleteSelectedAnnotation() {
  if (!state.selectedAnnotationId || state.selectedPageOrigIdx === null) return;
  state.annotations[state.selectedPageOrigIdx] = (state.annotations[state.selectedPageOrigIdx] || []).filter(a => a.id !== state.selectedAnnotationId);
  state.selectedAnnotationId = null;
  state.selectedPageOrigIdx = null;
  updateNavigationUI();
  renderAllVisibleAnnotations();
  showToast('Item anotasi dihapus.', 'info');
}

els.deleteAnnBtn.addEventListener('click', deleteSelectedAnnotation);
window.addEventListener('keydown', (e) => {
  if ((e.key === 'Delete' || e.key === 'Backspace') && document.activeElement.tagName !== 'INPUT') {
    deleteSelectedAnnotation();
  }
});

function goToPage(newIdx) {
  if (newIdx < 0 || newIdx >= state.pages.length) return;
  state.currentPageIdx = newIdx;
  state.selectedAnnotationId = null;
  updateNavigationUI();
  updateActiveThumbnail();
  if (state.viewMode === 'single') {
    renderWorkspacePages();
  } else {
    const el = document.getElementById(`page-wrapper-${newIdx}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

els.prevPageBtn.addEventListener('click', () => goToPage(state.currentPageIdx - 1));
els.nextPageBtn.addEventListener('click', () => goToPage(state.currentPageIdx + 1));
els.fsPrevBtn.addEventListener('click', () => goToPage(state.currentPageIdx - 1));
els.fsNextBtn.addEventListener('click', () => goToPage(state.currentPageIdx + 1));

els.zoomInBtn.addEventListener('click', () => applySmoothZoom(state.scale + 0.25));
els.zoomOutBtn.addEventListener('click', () => applySmoothZoom(state.scale - 0.25));
els.zoomResetBtn.addEventListener('click', () => applySmoothZoom(1.0));

async function rotateCurrentPage(deltaDegrees) {
  if (state.pages.length === 0) return;
  els.settingsDropdownMenu.classList.add('hidden');
  const pageMeta = state.pages[state.currentPageIdx];
  const page = await state.pdfDoc.getPage(pageMeta.originalIndex + 1);
  const oldTotalRot = (page.rotate + pageMeta.rotation) % 360;
  const oldVp = page.getViewport({ scale: 1.0, rotation: oldTotalRot });

  pageMeta.rotation = (pageMeta.rotation + deltaDegrees + 360) % 360;
  const anns = state.annotations[pageMeta.originalIndex] || [];

  anns.forEach(ann => {
    const transformPoint = (px, py) => {
      if (deltaDegrees === 90) return { x: oldVp.height - py, y: px };
      return { x: py, y: oldVp.width - px };
    };

    if (ann.type === 'draw') {
      ann.points = ann.points.map(p => transformPoint(p.x, p.y));
    } else if (ann.type === 'text') {
      const p = transformPoint(ann.x, ann.y);
      ann.x = p.x;
      ann.y = p.y;
    } else {
      const p1 = transformPoint(ann.x, ann.y);
      const p2 = transformPoint(ann.x + ann.width, ann.y + ann.height);
      ann.x = Math.min(p1.x, p2.x);
      ann.y = Math.min(p1.y, p2.y);
      ann.width = Math.abs(p2.x - p1.x);
      ann.height = Math.abs(p2.y - p1.y);
    }
  });

  await renderThumbnails();
  await renderWorkspacePages();
  showToast('Orientasi halaman diperbarui.', 'info');
}

els.ddRotateCwBtn.addEventListener('click', () => rotateCurrentPage(90));
els.ddRotateCcwBtn.addEventListener('click', () => rotateCurrentPage(-90));

els.ddDeletePageBtn.addEventListener('click', async () => {
  els.settingsDropdownMenu.classList.add('hidden');
  if (state.pages.length <= 1) {
    showToast('Minimal harus tersisa 1 halaman.', 'warning');
    return;
  }
  const ok = await showConfirm('Hapus Halaman', `Hapus halaman ${state.currentPageIdx + 1} dari dokumen?`);
  if (ok) {
    state.pages.splice(state.currentPageIdx, 1);
    if (state.currentPageIdx >= state.pages.length) state.currentPageIdx = state.pages.length - 1;
    state.selectedAnnotationId = null;
    await renderThumbnails();
    await renderWorkspacePages();
    showToast('Halaman berhasil dihapus.', 'success');
  }
});

// Drag & Drop File PDF
els.fileUpload.addEventListener('change', (e) => {
  if (e.target.files[0]) loadPDFFile(e.target.files[0]);
});
els.workspace.addEventListener('dragover', (e) => {
  e.preventDefault();
  els.emptyState.classList.add('border-indigo-500', 'bg-slate-800/80');
});
els.workspace.addEventListener('dragleave', () => {
  els.emptyState.classList.remove('border-indigo-500', 'bg-slate-800/80');
});
els.workspace.addEventListener('drop', (e) => {
  e.preventDefault();
  els.emptyState.classList.remove('border-indigo-500', 'bg-slate-800/80');
  if (e.dataTransfer.files && e.dataTransfer.files[0]) loadPDFFile(e.dataTransfer.files[0]);
});

// =========================================================================
// EKSPOR PDF KE PNG KUALITAS TINGGI (ULTRA-SHARP)
// =========================================================================
let selectedNupLayout = 'grid';

const pngNupOptions = document.getElementById('png-nup-options');
const pngCustomCountRow = document.getElementById('png-custom-count-row');
const pngCustomPagesInput = document.getElementById('png-custom-pages-input');
const pngNupHint = document.getElementById('png-nup-hint');
const exportCurrentPngLabel = document.getElementById('export-current-png-label');
const exportAllPngLabel = document.getElementById('export-all-png-label');

function getSelectedPagesPerSheet() {
  const checked = document.querySelector('input[name="png-pages-per-sheet"]:checked');
  if (!checked) return 1;
  if (checked.value === 'custom') {
    const val = parseInt(pngCustomPagesInput?.value || '3', 10);
    return Math.min(16, Math.max(2, isNaN(val) ? 3 : val));
  }
  return Math.max(1, parseInt(checked.value, 10) || 1);
}

function updatePngNupUI() {
  const checked = document.querySelector('input[name="png-pages-per-sheet"]:checked');
  const isCustom = checked && checked.value === 'custom';
  const count = getSelectedPagesPerSheet();

  if (count > 1) {
    pngNupOptions?.classList.remove('hidden');
    if (isCustom) {
      pngCustomCountRow?.classList.remove('hidden');
    } else {
      pngCustomCountRow?.classList.add('hidden');
    }
    if (pngNupHint) pngNupHint.textContent = t('nPagesOnePng', { n: count });
    if (exportCurrentPngLabel) exportCurrentPngLabel.textContent = t('startFromThisPng', { n: count });
    if (exportAllPngLabel) exportAllPngLabel.textContent = t('allPagesZipCount', { n: count });
  } else {
    pngNupOptions?.classList.add('hidden');
    pngCustomCountRow?.classList.add('hidden');
    if (pngNupHint) pngNupHint.textContent = t('oneFullPage');
    if (exportCurrentPngLabel) exportCurrentPngLabel.textContent = t('currentPagePng');
    if (exportAllPngLabel) exportAllPngLabel.textContent = t('allPagesZip');
  }
}

document.querySelectorAll('input[name="png-pages-per-sheet"]').forEach((radio) => {
  radio.addEventListener('change', updatePngNupUI);
});

pngCustomPagesInput?.addEventListener('input', updatePngNupUI);

document.querySelectorAll('.nup-layout-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nup-layout-btn').forEach((b) => {
      b.classList.remove('active', 'bg-indigo-600', 'text-white');
      b.classList.add('text-slate-400');
    });
    btn.classList.add('active', 'bg-indigo-600', 'text-white');
    btn.classList.remove('text-slate-400');
    selectedNupLayout = btn.dataset.nupLayout || 'grid';
  });
});

function getSelectedPngPagesPerImage() {
  const checked = document.querySelector('input[name="png-pages-per-img"]:checked');
  const parsed = checked ? parseInt(checked.value, 10) : 1;
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
}

function getSelectedPngMergeLayout() {
  const checked = document.querySelector('input[name="png-merge-layout"]:checked');
  return checked && checked.value === 'vertical' ? 'vertical' : 'grid';
}

function updatePngExportWarning() {
  const warnEl = document.getElementById('png-size-warning');
  if (!warnEl) return;

  const scaleVal = getSelectedPngScale();
  const perImg = getSelectedPngPagesPerImage();
  const layout = getSelectedPngMergeLayout();

  const isHeavy =
    (perImg >= 4 && scaleVal >= 3) ||
    (perImg >= 6 && scaleVal >= 2) ||
    (layout === 'vertical' && perImg >= 4 && scaleVal >= 2);

  warnEl.classList.toggle('hidden', !isHeavy);
}

['png-scale', 'png-pages-per-img', 'png-merge-layout'].forEach((groupName) => {
  document.querySelectorAll(`input[name="${groupName}"]`).forEach((input) => {
    input.addEventListener('change', updatePngExportWarning);
  });
});

els.openPngModalBtn.addEventListener('click', () => {
  els.pngProgressWrapper.classList.add('hidden');
  els.pngProgressBar.style.width = '0%';
  els.pngProgressPercent.textContent = '0%';
  updatePngExportWarning();
  els.pngExportModal.classList.remove('hidden');
});
els.closePngModalBtn.addEventListener('click', () => els.pngExportModal.classList.add('hidden'));

async function renderSinglePageCanvas(pageIdx, highResScale) {
  const pageMeta = state.pages[pageIdx];
  const page = await state.pdfDoc.getPage(pageMeta.originalIndex + 1);
  const totalRotation = (page.rotate + pageMeta.rotation) % 360;

  const viewport = page.getViewport({ scale: highResScale, rotation: totalRotation });
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.floor(viewport.width));
  canvas.height = Math.max(1, Math.floor(viewport.height));

  const ctx = canvas.getContext('2d', { alpha: false });
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  await page.render({ canvasContext: ctx, viewport }).promise;
  drawAnnotationsOnContext(ctx, pageMeta.originalIndex, highResScale, false, null);

  return canvas;
}

async function renderHighResPngBlob(pageIdx, highResScale) {
  const canvas = await renderSinglePageCanvas(pageIdx, highResScale);
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error('Gagal menghasilkan blob PNG (ukuran kanvas mungkin terlalu besar).'));
        return;
      }
      resolve(blob);
    }, 'image/png', 1.0);
  });
}

function getGridDimensions(count, layout) {
  if (count <= 1) return { cols: 1, rows: 1 };
  if (layout === 'vertical') return { cols: 1, rows: count };

  if (count === 2) return { cols: 2, rows: 1 };
  if (count === 4) return { cols: 2, rows: 2 };
  if (count === 6) return { cols: 3, rows: 2 };

  const cols = Math.ceil(Math.sqrt(count));
  const rows = Math.ceil(count / cols);
  return { cols, rows };
}

async function renderMergedPngBlob(pageIndices, highResScale, layout = 'grid') {
  if (!Array.isArray(pageIndices) || pageIndices.length === 0) {
    throw new Error('Tidak ada halaman yang dipilih untuk diekspor.');
  }

  const validIndices = pageIndices.filter((idx) => idx >= 0 && idx < state.pages.length);
  if (validIndices.length === 0) {
    throw new Error('Indeks halaman tidak valid.');
  }

  if (validIndices.length === 1) {
    return renderHighResPngBlob(validIndices[0], highResScale);
  }

  const pageCanvases = [];
  for (const idx of validIndices) {
    pageCanvases.push(await renderSinglePageCanvas(idx, highResScale));
  }

  const { cols, rows } = getGridDimensions(pageCanvases.length, layout);
  const gap = Math.round(16 * highResScale);
  const outerPad = Math.round(20 * highResScale);

  const colWidths = Array(cols).fill(0);
  const rowHeights = Array(rows).fill(0);

  pageCanvases.forEach((c, i) => {
    const r = Math.floor(i / cols);
    const col = i % cols;
    if (c.width > colWidths[col]) colWidths[col] = c.width;
    if (c.height > rowHeights[r]) rowHeights[r] = c.height;
  });

  const totalWidth =
    outerPad * 2 +
    colWidths.reduce((sum, w) => sum + w, 0) +
    gap * Math.max(0, cols - 1);

  const totalHeight =
    outerPad * 2 +
    rowHeights.reduce((sum, h) => sum + h, 0) +
    gap * Math.max(0, rows - 1);

  const mergedCanvas = document.createElement('canvas');
  mergedCanvas.width = Math.max(1, totalWidth);
  mergedCanvas.height = Math.max(1, totalHeight);

  const ctx = mergedCanvas.getContext('2d', { alpha: false });
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, mergedCanvas.width, mergedCanvas.height);

  pageCanvases.forEach((c, i) => {
    const r = Math.floor(i / cols);
    const col = i % cols;

    const cellX =
      outerPad +
      colWidths.slice(0, col).reduce((sum, w) => sum + w, 0) +
      gap * col;

    const cellY =
      outerPad +
      rowHeights.slice(0, r).reduce((sum, h) => sum + h, 0) +
      gap * r;

    const drawX = cellX + Math.floor((colWidths[col] - c.width) / 2);
    const drawY = cellY + Math.floor((rowHeights[r] - c.height) / 2);

    ctx.drawImage(c, drawX, drawY);
  });

  return new Promise((resolve, reject) => {
    mergedCanvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error('Gagal menggabungkan kanvas PNG (ukuran terlalu besar).'));
        return;
      }
      resolve(blob);
    }, 'image/png', 1.0);
  });
}

function getSelectedPngScale() {
  const checked = document.querySelector('input[name="png-scale"]:checked');
  return checked ? parseFloat(checked.value) : 3;
}

els.exportCurrentPngBtn.addEventListener('click', async () => {
  if (!state.pdfDoc || state.pages.length === 0) return;
  const scaleVal = getSelectedPngScale();
  const perImg = getSelectedPngPagesPerImage();
  const layout = getSelectedPngMergeLayout();

  try {
    els.exportCurrentPngBtn.disabled = true;
    els.exportAllPngZipBtn.disabled = true;
    els.pngProgressWrapper.classList.remove('hidden');

    const startIdx = Math.min(Math.max(0, state.currentPageIdx), state.pages.length - 1);
    const batchIndices = [];
    for (let i = startIdx; i < Math.min(state.pages.length, startIdx + perImg); i++) {
      batchIndices.push(i);
    }

    els.pngProgressText.textContent = `Merender ${batchIndices.length} halaman (${scaleVal}x HD)...`;
    els.pngProgressPercent.textContent = '50%';
    els.pngProgressBar.style.width = '50%';

    const blob = await renderMergedPngBlob(batchIndices, scaleVal, layout);

    els.pngProgressPercent.textContent = '100%';
    els.pngProgressBar.style.width = '100%';

    const cleanName = (state.fileName || 'Dokumen').replace(/\.pdf$/i, '');
    const firstPage = batchIndices[0] + 1;
    const lastPage = batchIndices[batchIndices.length - 1] + 1;
    const suffix =
      batchIndices.length > 1
        ? `Hal_${firstPage}-${lastPage}_${layout === 'vertical' ? 'Vertikal' : 'Grid'}`
        : `Halaman_${firstPage}`;

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${cleanName}_${suffix}_HD.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    showToast(t('pngDownloaded'), 'success');
    setTimeout(() => els.pngExportModal.classList.add('hidden'), 450);
  } catch (err) {
    console.error(err);
    showToast(err?.message || 'Gagal merender PNG HD.', 'error');
  } finally {
    els.exportCurrentPngBtn.disabled = false;
    els.exportAllPngZipBtn.disabled = false;
  }
});

els.exportAllPngZipBtn.addEventListener('click', async () => {
  if (!state.pdfDoc || state.pages.length === 0) return;
  const scaleVal = getSelectedPngScale();
  const perImg = getSelectedPngPagesPerImage();
  const layout = getSelectedPngMergeLayout();

  try {
    els.exportCurrentPngBtn.disabled = true;
    els.exportAllPngZipBtn.disabled = true;
    els.pngProgressWrapper.classList.remove('hidden');

    const zip = new JSZip();
    const cleanName = (state.fileName || 'Dokumen').replace(/\.pdf$/i, '');
    const totalPages = state.pages.length;

    const batches = [];
    for (let i = 0; i < totalPages; i += perImg) {
      const group = [];
      for (let j = i; j < Math.min(totalPages, i + perImg); j++) {
        group.push(j);
      }
      batches.push(group);
    }

    for (let b = 0; b < batches.length; b++) {
      const group = batches[b];
      const pct = Math.round((b / batches.length) * 100);
      const firstPage = group[0] + 1;
      const lastPage = group[group.length - 1] + 1;

      els.pngProgressText.textContent = `Merender grup ${b + 1}/${batches.length} (Hal ${firstPage}-${lastPage}, ${scaleVal}x HD)...`;
      els.pngProgressPercent.textContent = `${pct}%`;
      els.pngProgressBar.style.width = `${pct}%`;

      const blob = await renderMergedPngBlob(group, scaleVal, layout);
      const batchNumStr = String(b + 1).padStart(3, '0');
      const fileLabel =
        perImg > 1
          ? `${cleanName}_Grup_${batchNumStr}_Hal_${firstPage}-${lastPage}_${layout === 'vertical' ? 'Vertikal' : 'Grid'}.png`
          : `${cleanName}_Hal_${String(firstPage).padStart(3, '0')}.png`;

      zip.file(fileLabel, blob);
    }

    els.pngProgressText.textContent = t('zipPackaging');
    els.pngProgressPercent.textContent = '100%';
    els.pngProgressBar.style.width = '100%';

    const zipBlob = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(zipBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${cleanName}_PNG_HD_${perImg}Hal_${layout === 'vertical' ? 'Vertikal' : 'Grid'}.zip`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    showToast(`Berhasil mengunduh ${batches.length} file PNG HD dalam ZIP!`, 'success');
    setTimeout(() => els.pngExportModal.classList.add('hidden'), 500);
  } catch (err) {
    console.error(err);
    showToast(err?.message || 'Gagal mengemas ZIP PNG HD.', 'error');
  } finally {
    els.exportCurrentPngBtn.disabled = false;
    els.exportAllPngZipBtn.disabled = false;
  }
});

// =========================================================================
// EKSPOR & SIMPAN KE FILE PDF BARU (PDF-LIB)
// =========================================================================
function hexToRgbNormalized(hex) {
  const cleanHex = hex.replace('#', '');
  const r = parseInt(cleanHex.substring(0, 2), 16) / 255;
  const g = parseInt(cleanHex.substring(2, 4), 16) / 255;
  const b = parseInt(cleanHex.substring(4, 6), 16) / 255;
  return PDFLib.rgb(r, g, b);
}

function mapCanvasToPdfCoords(cx, cy, rawW, rawH, totalRotation) {
  if (totalRotation === 0) return { x: cx, y: rawH - cy };
  if (totalRotation === 90) return { x: cy, y: cx };
  if (totalRotation === 180) return { x: rawW - cx, y: cy };
  if (totalRotation === 270) return { x: rawW - cy, y: rawH - cx };
  return { x: cx, y: rawH - cy };
}

els.exportBtn.addEventListener('click', async () => {
  if (!state.pdfBytes || state.pages.length === 0) return;

  try {
    els.exportBtn.disabled = true;
    els.exportBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i><span>Menyimpan...</span>`;
    showToast(t('pdfSaving'), 'info');

    const srcDoc = await PDFLib.PDFDocument.load(state.pdfBytes);
    const outDoc = await PDFLib.PDFDocument.create();
    const helveticaFont = await outDoc.embedFont(PDFLib.StandardFonts.HelveticaBold);

    const indicesToCopy = state.pages.map(p => p.originalIndex);
    const copiedPages = await outDoc.copyPages(srcDoc, indicesToCopy);

    for (let i = 0; i < state.pages.length; i++) {
      const pageMeta = state.pages[i];
      const pdfPage = copiedPages[i];
      outDoc.addPage(pdfPage);

      const initialRotation = pdfPage.getRotation().angle;
      const totalRotation = (initialRotation + pageMeta.rotation) % 360;
      pdfPage.setRotation(PDFLib.degrees(totalRotation));

      const { width: rawW, height: rawH } = pdfPage.getSize();
      const pageAnns = state.annotations[pageMeta.originalIndex] || [];

      for (const ann of pageAnns) {
        if (ann.type === 'draw' && ann.points.length > 1) {
          const color = hexToRgbNormalized(ann.color);
          for (let j = 0; j < ann.points.length - 1; j++) {
            const p1 = mapCanvasToPdfCoords(ann.points[j].x, ann.points[j].y, rawW, rawH, totalRotation);
            const p2 = mapCanvasToPdfCoords(ann.points[j + 1].x, ann.points[j + 1].y, rawW, rawH, totalRotation);
            pdfPage.drawLine({
              start: { x: p1.x, y: p1.y },
              end: { x: p2.x, y: p2.y },
              thickness: ann.strokeWidth,
              color,
              lineCap: PDFLib.LineCapStyle.Round
            });
          }
        } else if (ann.type === 'highlight' || ann.type === 'rect') {
          const color = hexToRgbNormalized(ann.color);
          const pTL = mapCanvasToPdfCoords(ann.x, ann.y, rawW, rawH, totalRotation);
          const pBR = mapCanvasToPdfCoords(ann.x + ann.width, ann.y + ann.height, rawW, rawH, totalRotation);
          const rectX = Math.min(pTL.x, pBR.x);
          const rectY = Math.min(pTL.y, pBR.y);
          const rectW = Math.abs(pBR.x - pTL.x);
          const rectH = Math.abs(pBR.y - pTL.y);

          if (ann.type === 'highlight') {
            pdfPage.drawRectangle({ x: rectX, y: rectY, width: rectW, height: rectH, color, opacity: 0.35 });
          } else {
            pdfPage.drawRectangle({ x: rectX, y: rectY, width: rectW, height: rectH, borderColor: color, borderWidth: ann.strokeWidth });
          }
        } else if (ann.type === 'circle') {
          const color = hexToRgbNormalized(ann.color);
          const centerPdf = mapCanvasToPdfCoords(ann.x + ann.width / 2, ann.y + ann.height / 2, rawW, rawH, totalRotation);
          const isSwapped = (totalRotation === 90 || totalRotation === 270);
          pdfPage.drawEllipse({
            x: centerPdf.x,
            y: centerPdf.y,
            xScale: isSwapped ? Math.abs(ann.height / 2) : Math.abs(ann.width / 2),
            yScale: isSwapped ? Math.abs(ann.width / 2) : Math.abs(ann.height / 2),
            borderColor: color,
            borderWidth: ann.strokeWidth
          });
        } else if (ann.type === 'text') {
          const color = hexToRgbNormalized(ann.color);
          const posPdf = mapCanvasToPdfCoords(ann.x, ann.y + ann.fontSize * 0.85, rawW, rawH, totalRotation);
          pdfPage.drawText(ann.text, {
            x: posPdf.x,
            y: posPdf.y,
            size: ann.fontSize,
            font: helveticaFont,
            color,
            rotate: PDFLib.degrees(totalRotation)
          });
        } else if (ann.type === 'image' && ann.dataUrl) {
          const embeddedImg = ann.mimeType === 'image/png'
            ? await outDoc.embedPng(ann.dataUrl)
            : await outDoc.embedJpg(ann.dataUrl);
          const bottomLeftPdf = mapCanvasToPdfCoords(ann.x, ann.y + ann.height, rawW, rawH, totalRotation);
          pdfPage.drawImage(embeddedImg, {
            x: bottomLeftPdf.x,
            y: bottomLeftPdf.y,
            width: ann.width,
            height: ann.height,
            rotate: PDFLib.degrees(totalRotation)
          });
        }
      }
    }

    const modifiedPdfBytes = await outDoc.save();
    const blob = new Blob([modifiedPdfBytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    const cleanName = state.fileName.replace(/\.pdf$/i, '');
    a.download = `${cleanName}_diedit.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast(t('pdfSaved'), 'success');
  } catch (err) {
    console.error(err);
    showToast(t('pdfSaveError'), 'error');
  } finally {
    els.exportBtn.disabled = false;
    els.exportBtn.innerHTML = `<i class="fa-solid fa-download"></i><span>Simpan PDF</span>`;
  }
});
