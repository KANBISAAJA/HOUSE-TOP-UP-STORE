// ===== PENGATURAN TOKO (UBAH DI SINI) =====
const WHATSAPP_NUMBER = '6282333853469'; // Ganti dengan nomor WA kamu (format 62..., contoh: 6282333853469)
const QRIS_IMAGE = 'qris.jpg?v=20270102t';           // Nama file QRIS
const ASSET_V = '20270102t';
const ADMIN_ACCOUNTS = [
  { username: 'kamdan', password: 'admin1' },
  { username: 'gandol', password: 'admin2' },
  { username: 'risky', password: 'admin3' },
];
const ADMIN_SALT = 'HTU-STATUS-2027';
const ADMIN_SESSION_KEY = 'rumah_topup_admin';
const ACCOUNTS_KEY = 'rumah_topup_accounts';
// Kosongkan agar "Total Pengguna" tetap tersembunyi. Nanti isi dengan URL yang mengembalikan angka,
// misalnya fungsi Supabase (https://PROJECT.supabase.co/rest/v1/rpc/total_pengguna) atau Google Sheets yang diterbitkan sebagai JSON.
const USER_COUNT_ENDPOINT = '';

function iconAsset(file) {
  return 'assets/icons/' + file + '?v=' + ASSET_V;
}

const PROVIDER_ICONS = {
  DANA: iconAsset('dana.png'),
  OVO: iconAsset('ovo.png'),
  GoPay: iconAsset('gopay.png'),
  ShopeePay: iconAsset('shopeepay.png'),
  LinkAja: iconAsset('linkaja.png'),
  Telkomsel: iconAsset('telkomsel.png'),
  XL: iconAsset('xl.png'),
  Indosat: iconAsset('indosat.png'),
  Tri: iconAsset('tri.png'),
  Smartfren: iconAsset('smartfren.png'),
  Axis: iconAsset('axis.png'),
};

// ===== Data =====
const GAMES = [
  { id: 'mlbb', name: 'Mobile Legends', short: 'MLBB', icon: '⚔️', iconSrc: iconAsset('mlbb.webp'), class: 'mlbb', denoms: [
    { id: 'ml-86', name: '86 Diamonds', price: 20000, old: 22000 },
    { id: 'ml-172', name: '172 Diamonds', price: 40000, old: 44000 },
    { id: 'ml-257', name: '257 Diamonds', price: 58000, old: 65000 },
    { id: 'ml-344', name: '344 Diamonds', price: 78000, old: 86000 },
    { id: 'ml-429', name: '429 Diamonds', price: 95000, old: 105000 },
    { id: 'ml-514', name: '514 Diamonds', price: 115000, old: 128000 },
    { id: 'ml-706', name: '706 Diamonds', price: 155000, old: 172000 },
    { id: 'ml-1050', name: '1050 Diamonds', price: 230000, old: 255000 },
  ]},
  { id: 'ff', name: 'Free Fire', short: 'FF', icon: '🔥', iconSrc: iconAsset('ff.webp'), class: 'ff', denoms: [
    { id: 'ff-70', name: '70 Diamonds', price: 10000, old: 12000 },
    { id: 'ff-140', name: '140 Diamonds', price: 20000, old: 23000 },
    { id: 'ff-355', name: '355 Diamonds', price: 48000, old: 55000 },
    { id: 'ff-720', name: '720 Diamonds', price: 95000, old: 110000 },
    { id: 'ff-1450', name: '1450 Diamonds', price: 190000, old: 215000 },
    { id: 'ff-2180', name: '2180 Diamonds', price: 280000, old: 320000 },
  ]},
  { id: 'pubg', name: 'PUBG Mobile', short: 'PUBG', icon: '🎯', iconSrc: iconAsset('pubg.webp'), class: 'pubg', denoms: [
    { id: 'pubg-60', name: '60 UC', price: 15000, old: 17000 },
    { id: 'pubg-325', name: '325 UC', price: 70000, old: 80000 },
    { id: 'pubg-660', name: '660 UC', price: 140000, old: 155000 },
    { id: 'pubg-1800', name: '1800 UC', price: 370000, old: 410000 },
  ]},
  { id: 'genshin', name: 'Genshin Impact', short: 'Genshin', icon: '🌟', iconSrc: iconAsset('genshin.webp'), class: 'genshin', denoms: [
    { id: 'gi-60', name: '60 Genesis Crystal', price: 16000, old: 18000 },
    { id: 'gi-300', name: '300 Genesis Crystal', price: 79000, old: 89000 },
    { id: 'gi-980', name: '980 Genesis Crystal', price: 249000, old: 279000 },
    { id: 'gi-1980', name: '1980 Genesis Crystal', price: 479000, old: 529000 },
  ]},
  { id: 'valorant', name: 'Valorant', short: 'Valorant', icon: '🔫', iconSrc: iconAsset('valorant.webp'), class: 'valorant', denoms: [
    { id: 'val-125', name: '125 Points', price: 15000, old: 17000 },
    { id: 'val-420', name: '420 Points', price: 50000, old: 55000 },
    { id: 'val-700', name: '700 Points', price: 80000, old: 90000 },
    { id: 'val-1375', name: '1375 Points', price: 150000, old: 170000 },
  ]},
  { id: 'codm', name: 'Call of Duty Mobile', short: 'CODM', icon: '💣', iconSrc: iconAsset('codm.webp'), class: 'codm', denoms: [
    { id: 'codm-80', name: '80 CP', price: 15000, old: 17000 },
    { id: 'codm-400', name: '400 CP', price: 70000, old: 80000 },
    { id: 'codm-800', name: '800 CP', price: 140000, old: 155000 },
  ]},
];

const EWALLET = {
  id: 'ewallet',
  name: 'E-Wallet',
  icon: '💳',
  class: 'ewallet',
  providers: ['DANA', 'OVO', 'GoPay', 'ShopeePay', 'LinkAja'],
  denoms: [
    { id: 'ew-10', name: 'Rp10.000', price: 10500 },
    { id: 'ew-20', name: 'Rp20.000', price: 20500 },
    { id: 'ew-25', name: 'Rp25.000', price: 25500 },
    { id: 'ew-50', name: 'Rp50.000', price: 50500 },
    { id: 'ew-100', name: 'Rp100.000', price: 100500 },
    { id: 'ew-200', name: 'Rp200.000', price: 200500 },
  ]
};

const PULSA = {
  id: 'pulsa',
  name: 'Pulsa',
  icon: '📱',
  class: 'pulsa',
  providers: ['Telkomsel', 'XL', 'Indosat', 'Tri', 'Smartfren', 'Axis'],
  denoms: [
    { id: 'p-5', name: 'Rp5.000', price: 6000 },
    { id: 'p-10', name: 'Rp10.000', price: 11000 },
    { id: 'p-15', name: 'Rp15.000', price: 16000 },
    { id: 'p-25', name: 'Rp25.000', price: 26000 },
    { id: 'p-50', name: 'Rp50.000', price: 51000 },
    { id: 'p-100', name: 'Rp100.000', price: 101000 },
  ]
};

const PAYMENTS = ['DANA', 'OVO', 'GoPay', 'QRIS', 'Transfer Bank', 'ShopeePay'];

// Tambah metode baru cukup dengan menambah entri + file QR.
const PAYMENT_METHODS = [
  {
    id: 'qris',
    label: 'QRIS',
    icon: '',
    qr: 'qris.jpg',
    hint: '',
    scanTitle: 'Pindai QRIS untuk Bayar',
  },
  {
    id: 'gopay',
    label: 'GoPay',
    icon: 'assets/icons/gopay.png',
    qr: 'assets/pay/gopay.jpg',
    hint: 'Pindai pakai aplikasi GoPay',
    scanTitle: 'Pindai GoPay untuk Bayar',
  },
];

// ===== State =====
let user = null;
let history = [];
let selectedDenom = null;
let selectedPay = null;
let currentProduct = null;
let pendingOrderId = null;
let currentHistoryTab = 'Belum Dibayar';
let cancelOrderId = null;
let adminLoggedIn = false;
let adminUsername = '';
let generatedStatusLink = '';
let generatedStatusInvoice = '';
let generatedStatusKind = '';
let generatedCustomerWa = '';
let generatedStatusGameId = '';
let generatedStatusNominal = '';
let adminTasks = [];
let adminTaskTab = 'belum';
let adminTaskQuery = '';
let highlightedAdminTask = '';
let pendingMissingOrderInfo = null;

const ORDER_STATUSES = ['Belum Dibayar', 'Diproses', 'Selesai', 'Dibatalkan'];
const HISTORY_KEY = 'rumah_topup_history';
const ADMIN_TASKS_KEY = 'rumah_topup_admin_tasks';
const ORDER_CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const STORE_SHARE_URL = 'https://kanbisaaja.github.io/HOUSE-TOP-UP-STORE/';
const STORE_SHARE_TEXT = 'Top up game, pulsa, e-wallet murah di HOUSE TOP UP STORE';
let pendingShare = { title: 'HOUSE TOP UP STORE', text: STORE_SHARE_TEXT, url: STORE_SHARE_URL };

// ===== Helpers =====
function formatRupiah(n) {
  return 'Rp' + n.toLocaleString('id-ID');
}

function showToast(msg, duration = 2500) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), duration);
}

function openModal(id) {
  document.getElementById(id).classList.add('active');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('active');
}

function closeAllModals() {
  document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = String(text);
  return node;
}

function isAdminMode() {
  return adminLoggedIn;
}

function isKnownAdmin(username) {
  return ADMIN_ACCOUNTS.some(account => account.username === username);
}

function findAdminAccount(username, password) {
  return ADMIN_ACCOUNTS.find(account => account.username === username && account.password === password) || null;
}

function loadAdminSession() {
  const stored = localStorage.getItem(ADMIN_SESSION_KEY) || '';
  if (isKnownAdmin(stored)) {
    adminLoggedIn = true;
    adminUsername = stored;
    return;
  }
  adminLoggedIn = false;
  adminUsername = '';
  if (stored) localStorage.removeItem(ADMIN_SESSION_KEY);
}

function setAdminSession(username) {
  if (username && isKnownAdmin(username)) {
    adminLoggedIn = true;
    adminUsername = username;
    localStorage.setItem(ADMIN_SESSION_KEY, username);
    return;
  }
  adminLoggedIn = false;
  adminUsername = '';
  localStorage.removeItem(ADMIN_SESSION_KEY);
}

function simpleStatusHash(invoice, status) {
  const raw = String(invoice) + String(status) + ADMIN_SALT;
  let hash = 5381;
  for (let i = 0; i < raw.length; i++) {
    hash = ((hash << 5) + hash) + raw.charCodeAt(i);
    hash |= 0;
  }
  return (hash >>> 0).toString(36);
}

function siteBaseUrl() {
  return window.location.origin + window.location.pathname;
}

function normalizeOrderCode(value) {
  return String(value || '').trim().toUpperCase();
}

function isAcceptedOrderCode(value) {
  const code = normalizeOrderCode(value);
  return /^HT-[A-Z0-9]{5}$/.test(code) || /^HTU-\d{8}-[A-Z0-9]{4}$/.test(code);
}

function buildStatusLink(invoice, status, extra) {
  const token = simpleStatusHash(invoice, status);
  let url = siteBaseUrl() + '?order=' + encodeURIComponent(invoice) + '&status=' + encodeURIComponent(status) + '&t=' + encodeURIComponent(token);
  if (extra && extra.gameId) url += '&uid=' + encodeURIComponent(extra.gameId);
  if (extra && extra.nominal) url += '&nominal=' + encodeURIComponent(extra.nominal);
  return url;
}

function looksLikePhone(value) {
  const digits = String(value || '').replace(/\D/g, '');
  return digits.length >= 8 && !String(value || '').includes('@');
}

function waDigits(value) {
  return String(value || '').replace(/\D/g, '');
}

function isValidWaNumber(value) {
  const digits = waDigits(value);
  return digits.length >= 10 && digits.length <= 15 && (digits.startsWith('08') || digits.startsWith('62'));
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || '').trim());
}

function sameWa(a, b) {
  const left = normalizeWaNumber(a);
  const right = normalizeWaNumber(b);
  return !!left && left === right;
}

function loadAccounts() {
  try {
    const stored = JSON.parse(localStorage.getItem(ACCOUNTS_KEY));
    return Array.isArray(stored) ? stored.filter(item => item && typeof item === 'object') : [];
  } catch (e) {
    return [];
  }
}

function saveAccounts(accounts) {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

function findAccount(identifier) {
  const value = String(identifier || '').trim();
  if (!value) return null;
  const accounts = loadAccounts();
  if (value.includes('@')) {
    const email = value.toLowerCase();
    return accounts.find(account => String(account.email || '').toLowerCase() === email) || null;
  }
  return accounts.find(account => sameWa(account.wa, value)) || null;
}

async function hashPassword(password) {
  const data = new TextEncoder().encode(String(password));
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest)).map(byte => byte.toString(16).padStart(2, '0')).join('');
}

function sessionFromAccount(account) {
  return {
    nama: account.nama,
    wa: account.wa,
    email: account.email,
    cashback: Number(account.cashback) || 0,
  };
}

function syncAccountFromUser() {
  if (!user) return;
  const accounts = loadAccounts();
  const index = accounts.findIndex(account =>
    (user.email && String(account.email || '').toLowerCase() === String(user.email).toLowerCase()) ||
    sameWa(account.wa, user.wa)
  );
  if (index < 0) return;
  accounts[index] = {
    ...accounts[index],
    nama: user.nama || accounts[index].nama,
    wa: user.wa || accounts[index].wa,
    email: user.email || accounts[index].email,
    cashback: Number(user.cashback) || 0,
  };
  saveAccounts(accounts);
}

function showRegisterError(message) {
  const error = document.getElementById('reg-error');
  if (!error) {
    showToast(message);
    return;
  }
  error.hidden = !message;
  error.textContent = message || '';
}

function goToAkunPage() {
  showPage('akun');
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const akunNav = document.querySelector('[data-page="akun"]');
  if (akunNav) akunNav.classList.add('active');
}

function renderHeaderAuth() {
  const wrap = document.getElementById('header-auth');
  if (!wrap) return;
  wrap.replaceChildren();
  if (user) {
    const nameBtn = document.createElement('button');
    nameBtn.type = 'button';
    nameBtn.className = 'header-auth-btn header-auth-name';
    nameBtn.id = 'btn-header-account';
    const nama = user.nama ? String(user.nama).trim() : '';
    nameBtn.textContent = nama ? nama.split(' ')[0] : 'Akun';
    nameBtn.addEventListener('click', goToAkunPage);
    wrap.appendChild(nameBtn);
    return;
  }
  const loginBtn = document.createElement('button');
  loginBtn.type = 'button';
  loginBtn.className = 'header-auth-btn';
  loginBtn.id = 'btn-header-login';
  loginBtn.textContent = 'Masuk';
  loginBtn.addEventListener('click', () => openModal('modal-login'));
  const registerBtn = document.createElement('button');
  registerBtn.type = 'button';
  registerBtn.className = 'header-auth-btn header-auth-register';
  registerBtn.id = 'btn-header-register';
  registerBtn.textContent = 'Registrasi';
  registerBtn.addEventListener('click', () => {
    showRegisterError('');
    openModal('modal-register');
  });
  wrap.appendChild(loginBtn);
  wrap.appendChild(registerBtn);
}

function normalizeWaNumber(value) {
  const digits = String(value || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) return '62' + digits.slice(1);
  return digits;
}

function formatNominalInput(value) {
  const raw = String(value || '').trim();
  if (!raw) return '';
  const digits = raw.replace(/[^\d]/g, '');
  if (!digits) return raw;
  return formatRupiah(Number(digits));
}

function fillAppIcon(container, src, alt, fallback) {
  container.replaceChildren();
  if (src) {
    container.classList.add('has-app-icon');
    const img = document.createElement('img');
    img.src = src;
    img.alt = alt || '';
    img.className = 'app-icon-img';
    container.appendChild(img);
  } else {
    container.classList.remove('has-app-icon');
    container.textContent = fallback || '';
  }
}

function productIconSrc(product) {
  return product && product.iconSrc ? product.iconSrc : '';
}

function renderProviderPicker(product, selectedProvider) {
  const wrap = el('div', 'form-group');
  wrap.appendChild(el('label', '', 'Pilih Penyedia'));
  const hidden = document.createElement('input');
  hidden.type = 'hidden';
  hidden.id = 'provider-select';
  const providers = product.providers || [];
  const initial = selectedProvider && providers.includes(selectedProvider)
    ? selectedProvider
    : (providers[0] || '');
  hidden.value = initial;
  wrap.appendChild(hidden);
  const chips = el('div', 'provider-chips');
  providers.forEach((name) => {
    const btn = el('button', 'provider-chip' + (name === initial ? ' selected' : ''));
    btn.type = 'button';
    const src = PROVIDER_ICONS[name];
    if (src) {
      const img = document.createElement('img');
      img.src = src;
      img.alt = '';
      btn.appendChild(img);
    }
    btn.appendChild(document.createTextNode(name));
    btn.addEventListener('click', () => {
      hidden.value = name;
      chips.querySelectorAll('.provider-chip').forEach(chip => chip.classList.remove('selected'));
      btn.classList.add('selected');
    });
    chips.appendChild(btn);
  });
  wrap.appendChild(chips);
  return wrap;
}

function saveHistory() {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

function generateOrderId() {
  let id = '';
  do {
    let suffix = '';
    for (let i = 0; i < 5; i++) {
      suffix += ORDER_CODE_ALPHABET[Math.floor(Math.random() * ORDER_CODE_ALPHABET.length)];
    }
    id = 'HT-' + suffix;
  } while (history.some(order => normalizeOrderCode(order.id) === id));
  return id;
}

function formatOrderDate(value) {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleString('id-ID');
}

function statusClass(status) {
  if (status === 'Belum Dibayar') return 'belum-dibayar';
  if (status === 'Diproses') return 'diproses';
  if (status === 'Selesai') return 'selesai';
  return 'dibatalkan';
}

function normalizeOrder(raw) {
  if (!raw || typeof raw !== 'object') return null;
  let status = raw.status;
  if (status === 'Menunggu Konfirmasi') status = 'Diproses';
  if (!ORDER_STATUSES.includes(status)) status = 'Belum Dibayar';
  return {
    id: raw.id ? String(raw.id) : generateOrderId(),
    product: raw.product ? String(raw.product) : '-',
    productId: raw.productId ? String(raw.productId) : '',
    productType: raw.productType ? String(raw.productType) : '',
    denom: raw.denom ? String(raw.denom) : (raw.nominal ? String(raw.nominal) : '-'),
    denomId: raw.denomId ? String(raw.denomId) : '',
    userId: raw.userId ? String(raw.userId) : '-',
    provider: raw.provider ? String(raw.provider) : '',
    price: Number(raw.price) || 0,
    cashback: Number(raw.cashback) || 0,
    buyer: raw.buyer === 'Member' || raw.buyerType === 'Member' ? 'Member' : 'Tamu',
    memberWa: raw.memberWa ? String(raw.memberWa) : '',
    createdAt: raw.createdAt || raw.date || new Date().toISOString(),
    status,
    payment: raw.payment ? String(raw.payment) : 'QRIS',
  };
}

function findOrder(id) {
  const code = normalizeOrderCode(id);
  return history.find(order => normalizeOrderCode(order.id) === code) || null;
}

function countByStatus(status) {
  return history.filter(order => order.status === status).length;
}

function waUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function openWhatsApp(message) {
  window.open(waUrl(message), '_blank');
}

function bantuanWhatsAppMessage() {
  return 'Halo admin HOUSE TOP UP STORE, saya butuh bantuan.';
}

function hubungiCsWhatsAppMessage() {
  return 'Halo layanan pelanggan HOUSE TOP UP STORE, saya ingin menghubungi layanan pelanggan.';
}

function openBantuanWhatsApp() {
  openWhatsApp(bantuanWhatsAppMessage());
}

function openHubungiCsWhatsApp() {
  openWhatsApp(hubungiCsWhatsAppMessage());
}

function jakartaClock() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const hour = Number((parts.find(part => part.type === 'hour') || {}).value);
  return hour;
}

function parseUserCount(payload) {
  const raw = payload && typeof payload === 'object'
    ? (payload.count ?? payload.total ?? payload.totalPengguna)
    : payload;
  const count = Number(raw);
  if (!Number.isInteger(count) || count < 0) return null;
  return count;
}

async function fetchUserCount() {
  const el = document.getElementById('total-pengguna');
  if (!el) return;
  el.hidden = true;
  if (!USER_COUNT_ENDPOINT) return;
  try {
    const response = await fetch(USER_COUNT_ENDPOINT);
    if (!response.ok) return;
    const text = await response.text();
    let payload = text;
    try { payload = JSON.parse(text); } catch (e) { payload = text.trim(); }
    const count = parseUserCount(payload);
    if (count == null) return;
    el.textContent = 'Total Pengguna: ' + count.toLocaleString('id-ID') + ' orang';
    el.hidden = false;
  } catch (e) {
    el.hidden = true;
  }
}

function updateCsStatusBadge() {
  const badge = document.getElementById('cs-status');
  if (!badge) return;
  const hour = jakartaClock();
  const online = hour >= 7 && hour < 23;
  badge.textContent = online ? 'CS Aktif' : 'CS Tidak Aktif';
  badge.classList.toggle('online', online);
  badge.classList.toggle('offline', !online);
}

function appendBantuanCsMenu(container) {
  if (!container) return;
  let menu = container.querySelector('.akun-menu');
  if (!menu) {
    menu = document.createElement('div');
    menu.className = 'akun-menu';
    menu.style.marginTop = '16px';
    container.appendChild(menu);
  }

  const bantuan = document.createElement('div');
  bantuan.className = 'akun-menu-item';
  bantuan.id = 'akun-bantuan';
  bantuan.innerHTML = '<i class="fas fa-question-circle"></i> Bantuan';
  bantuan.addEventListener('click', () => openBantuanWhatsApp());
  menu.appendChild(bantuan);

  const cs = document.createElement('div');
  cs.className = 'akun-menu-item';
  cs.id = 'akun-hubungi-cs';
  cs.innerHTML = '<i class="fas fa-headset"></i> Hubungi CS';
  cs.addEventListener('click', () => openHubungiCsWhatsApp());
  menu.appendChild(cs);

  const logout = menu.querySelector('#btn-logout');
  if (logout) {
    menu.appendChild(bantuan);
    menu.appendChild(cs);
    menu.appendChild(logout);
  }
}

function paymentAsset(path) {
  if (!path) return '';
  return path + (path.includes('?') ? '&' : '?') + 'v=' + ASSET_V;
}

function getPaymentMethod(idOrLabel) {
  const key = String(idOrLabel || '').trim().toLowerCase();
  return PAYMENT_METHODS.find(method => method.id === key || method.label.toLowerCase() === key) || PAYMENT_METHODS[0];
}

function selectedPaymentMethod() {
  return getPaymentMethod(selectedPay || 'qris');
}

function paidWhatsAppMessage(order) {
  const method = getPaymentMethod(order.payment || 'QRIS');
  const cashbackLine = order.buyer === 'Member'
    ? `Cashback: ${formatRupiah(order.cashback || 0)}\n`
    : '';
  return (
    `Halo Admin HOUSE TOP UP STORE\n\n` +
    `Saya sudah bayar via ${method.label}.\n\n` +
    `Kode Pesanan: ${order.id}\n` +
    `Produk: ${order.product}\n` +
    `Nominal: ${order.denom}\n` +
    `Total: ${formatRupiah(order.price)}\n` +
    `ID Game: ${order.userId}\n` +
    `Pembeli: ${buyerLabel(order.buyer)}\n` +
    `Metode Bayar: ${method.label}\n` +
    (order.buyer === 'Member' && order.memberWa ? `WA Anggota: ${order.memberWa}\n` : '') +
    cashbackLine +
    `\nMohon diproses. Terima kasih!`
  );
}

function parseWhatsAppOrderMessage(text) {
  const result = { code: '', gameId: '', nominal: '', wa: '' };
  const lines = String(text || '').split(/\r?\n/);

  const readLabel = (labels) => {
    for (const line of lines) {
      const stripped = line.replace(/^[^A-Za-z0-9]+/, '').trim();
      for (const label of labels) {
        const re = new RegExp('^' + label + '\\s*:\\s*(.+)$', 'i');
        const match = stripped.match(re);
        if (match) return match[1].trim();
      }
    }
    return '';
  };

  result.code = normalizeOrderCode(readLabel(['Kode Pesanan', 'No\\. Pesanan', 'No\\. Invoice', 'Invoice']));
  result.gameId = readLabel(['ID Game', 'ID / No', 'ID Pengguna / ID Pemain', 'User ID / Player ID', 'User ID']);
  const total = readLabel(['Total Bayar', 'Total', 'Nominal Harga', 'Harga']);
  const nominal = readLabel(['Nominal']);
  result.nominal = total || nominal;
  result.wa = readLabel(['WA Anggota', 'WA Member', 'WhatsApp Member']);
  return result;
}

function loadAdminTasks() {
  try {
    const stored = JSON.parse(localStorage.getItem(ADMIN_TASKS_KEY) || '[]');
    adminTasks = Array.isArray(stored) ? stored.map(normalizeAdminTask).filter(Boolean) : [];
  } catch (e) {
    adminTasks = [];
  }
}

function saveAdminTasks() {
  localStorage.setItem(ADMIN_TASKS_KEY, JSON.stringify(adminTasks));
}

function normalizeAdminTask(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const code = normalizeOrderCode(raw.code);
  if (!code) return null;
  let status = raw.status;
  if (status !== 'selesai' && status !== 'dibatalkan') status = 'belum';
  return {
    code,
    gameId: raw.gameId ? String(raw.gameId) : '',
    nominal: raw.nominal ? String(raw.nominal) : '',
    wa: raw.wa ? String(raw.wa) : '',
    status,
    createdAt: raw.createdAt || new Date().toISOString(),
    updatedAt: raw.updatedAt || raw.createdAt || new Date().toISOString(),
  };
}

function findAdminTask(code) {
  const normalized = normalizeOrderCode(code);
  return adminTasks.find(task => task.code === normalized) || null;
}

function upsertAdminTask(fields, status) {
  const code = normalizeOrderCode(fields.code);
  const now = new Date().toISOString();
  const existing = findAdminTask(code);
  if (existing) {
    existing.gameId = fields.gameId != null ? String(fields.gameId) : existing.gameId;
    existing.nominal = fields.nominal != null ? String(fields.nominal) : existing.nominal;
    existing.wa = fields.wa != null ? String(fields.wa) : existing.wa;
    if (status) existing.status = status;
    existing.updatedAt = now;
    saveAdminTasks();
    return existing;
  }
  const task = {
    code,
    gameId: fields.gameId ? String(fields.gameId) : '',
    nominal: fields.nominal ? String(fields.nominal) : '',
    wa: fields.wa ? String(fields.wa) : '',
    status: status || 'belum',
    createdAt: now,
    updatedAt: now,
  };
  adminTasks.unshift(task);
  saveAdminTasks();
  return task;
}

function askAdminWhatsAppMessage(order) {
  return (
    `Halo Admin HOUSE TOP UP STORE 👋\n\n` +
    `Saya ingin menanyakan pesanan berikut.\n\n` +
    `🧾 Kode Pesanan: ${order.id}\n` +
    `🎮 Produk: ${order.product}\n` +
    `💎 Nominal: ${order.denom}\n` +
    `💰 Total: ${formatRupiah(order.price)}\n` +
    `🆔 ID / No: ${order.userId}\n` +
    `📌 Status: ${order.status}\n\n` +
    `Mohon bantuannya. Terima kasih!`
  );
}

function cancelWhatsAppMessage(order) {
  return (
    `Halo Admin HOUSE TOP UP STORE 👋\n\n` +
    `Saya ingin membatalkan pesanan berikut.\n\n` +
    `🧾 Kode Pesanan: ${order.id}\n` +
    `🎮 Produk: ${order.product}\n` +
    `💎 Nominal: ${order.denom}\n` +
    `💰 Total: ${formatRupiah(order.price)}\n` +
    `🆔 ID / No: ${order.userId}\n` +
    `📌 Status: ${order.status}\n\n` +
    `Mohon bantuannya. Terima kasih!`
  );
}

function refreshRiwayatIfVisible() {
  const active = document.querySelector('.nav-item.active');
  if (active && active.dataset.page === 'riwayat') {
    showPage('riwayat');
  }
}

function createOrderFromCheckout(userId, memberWa) {
  const providerEl = document.getElementById('provider-select');
  const order = {
    id: generateOrderId(),
    product: currentProduct.name,
    productId: currentProduct.id || '',
    productType: currentProduct.type || '',
    denom: selectedDenom.name,
    denomId: selectedDenom.id || '',
    userId: userId || '-',
    provider: providerEl ? providerEl.value : '',
    price: selectedDenom.price,
    cashback: isMember() ? (user.cashback || 0) : 0,
    buyer: isMember() ? 'Member' : 'Tamu',
    memberWa: isMember() ? String(memberWa || '') : '',
    createdAt: new Date().toISOString(),
    status: 'Belum Dibayar',
    payment: selectedPaymentMethod().label,
  };
  history.unshift(order);
  saveHistory();
  return order;
}

function markOrderPaid(orderId) {
  const order = findOrder(orderId);
  if (!order || order.status !== 'Belum Dibayar') return null;
  order.status = 'Diproses';
  saveHistory();
  return order;
}

function markOrderCancelled(orderId) {
  const order = findOrder(orderId);
  if (!order || order.status !== 'Belum Dibayar') return null;
  order.status = 'Dibatalkan';
  saveHistory();
  return order;
}

function markOrderCompleted(orderId) {
  const order = findOrder(orderId);
  if (!order || order.status !== 'Diproses') return null;
  order.status = 'Selesai';
  saveHistory();
  return order;
}

// ===== Search catalog =====
function getSearchCatalog() {
  const items = GAMES.map(game => ({
    id: game.id,
    type: 'game',
    product: game,
    name: game.name,
    short: game.short,
    category: 'Game',
    icon: game.icon || '🎮',
    iconSrc: game.iconSrc || '',
    keywords: [game.name, game.short, game.id, 'game', 'top up'].concat(
      (game.denoms || []).map(d => d.name)
    ),
  }));

  items.push({
    id: EWALLET.id,
    type: 'ewallet',
    product: EWALLET,
    name: EWALLET.name,
    short: 'E-Wallet',
    category: 'E-Wallet',
    icon: EWALLET.icon || '💳',
    keywords: ['e-wallet', 'ewallet', 'dompet digital', EWALLET.name].concat(EWALLET.providers || []).concat(
      (EWALLET.denoms || []).map(d => d.name)
    ),
  });

  items.push({
    id: PULSA.id,
    type: 'pulsa',
    product: PULSA,
    name: PULSA.name,
    short: 'Pulsa',
    category: 'Pulsa',
    icon: PULSA.icon || '📱',
    keywords: ['pulsa', 'isi pulsa', PULSA.name].concat(PULSA.providers || []).concat(
      (PULSA.denoms || []).map(d => d.name)
    ),
  });

  return items;
}

function normalizeSearchQuery(value) {
  return String(value || '').toLowerCase().replace(/\s+/g, ' ').trim();
}

function catalogItemMatches(item, query) {
  if (!query) return true;
  const haystack = (item.keywords || [])
    .concat([item.name, item.short, item.category, item.id])
    .map(part => String(part || '').toLowerCase())
    .join(' ');
  return haystack.includes(query);
}

function renderSearchResults(resultsEl, query) {
  resultsEl.replaceChildren();
  const normalized = normalizeSearchQuery(query);
  const matches = getSearchCatalog().filter(item => catalogItemMatches(item, normalized));

  if (matches.length === 0) {
    const empty = el('div', 'empty-state');
    const emptyIcon = document.createElement('i');
    emptyIcon.className = 'fas fa-search';
    empty.appendChild(emptyIcon);
    empty.appendChild(el('p', '', 'Produk tidak ditemukan'));
    resultsEl.appendChild(empty);
    return;
  }

  matches.forEach(item => {
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'search-result';
    row.dataset.id = item.id;
    row.dataset.type = item.type;

    const icon = el('div', 'search-result-icon');
    fillAppIcon(icon, item.iconSrc, item.name, item.icon);
    const info = el('div', 'search-result-info');
    info.appendChild(el('h4', '', item.name));
    info.appendChild(el('p', '', item.category));
    const arrow = document.createElement('i');
    arrow.className = 'fas fa-chevron-right';

    row.appendChild(icon);
    row.appendChild(info);
    row.appendChild(arrow);
    row.addEventListener('click', () => openProduct(item.product, item.type));
    resultsEl.appendChild(row);
  });
}

function renderSearchPage(container) {
  container.replaceChildren();

  const title = el('h3', 'search-title');
  const titleIcon = document.createElement('i');
  titleIcon.className = 'fas fa-search';
  title.appendChild(titleIcon);
  title.appendChild(document.createTextNode(' Cari Produk'));
  container.appendChild(title);

  const field = el('div', 'search-field');
  const fieldIcon = document.createElement('i');
  fieldIcon.className = 'fas fa-search';
  const input = document.createElement('input');
  input.type = 'search';
  input.id = 'search-input';
  input.placeholder = 'Cari game, pulsa, e-wallet...';
  input.setAttribute('autocomplete', 'off');
  input.setAttribute('enterkeyhint', 'search');
  field.appendChild(fieldIcon);
  field.appendChild(input);
  container.appendChild(field);

  const results = el('div', 'search-results');
  results.id = 'search-results';
  container.appendChild(results);

  const applyQuery = () => {
    const queryNode = document.getElementById('search-input');
    const query = queryNode ? queryNode.value : '';
    renderSearchResults(results, query);
  };

  input.addEventListener('input', applyQuery);
  applyQuery();
  setTimeout(() => input.focus(), 50);
}

// ===== Open Product Modal =====
function renderCheckoutForm(target, product, type, options) {
  if (!target) return;
  const selectedProvider = options && options.provider ? String(options.provider) : '';
  const inline = !!(options && options.inline);
  const preservePhone = options && options.preservePhone ? String(options.preservePhone) : '';
  currentProduct = { ...product, type };
  selectedDenom = null;
  selectedPay = 'qris';
  pendingOrderId = null;

  const isGame = type === 'game';
  const needsProvider = type === 'ewallet' || type === 'pulsa';
  const needsId = type === 'game' || type === 'ewallet' || type === 'pulsa';
  const headerName = inline && selectedProvider ? selectedProvider : product.name;
  const headerSub = isGame ? 'Top Up Diamond / UC / Poin' : 'Top Up Saldo';

  let html = `
    <div class="product-header">
      <div class="product-icon" style="background: linear-gradient(135deg, #1e88e5, #42a5f5)">
        ${product.icon || '🎮'}
      </div>
      <div>
        <h3>${headerName}</h3>
        <p>${headerSub}</p>
      </div>
      <button type="button" class="product-share-btn" id="btn-share-product" aria-label="Bagikan produk" title="Bagikan">
        <i class="fas fa-share-alt"></i>
      </button>
    </div>
  `;

  if (needsProvider && product.providers && !inline) {
    html += `<div id="provider-picker-slot"></div>`;
  } else if (needsProvider && selectedProvider) {
    html += `<input type="hidden" id="provider-select" value="${selectedProvider.replace(/"/g, '')}" />`;
  }

  if (needsId) {
    const label = type === 'game' ? 'ID Pengguna / ID Pemain' : 'Nomor HP / Akun';
    const placeholder = type === 'game' ? 'Contoh: 123456789 (1234)' : '08xxxxxxxxxx';
    html += `
      <div class="input-id">
        <label>${label}</label>
        <input type="text" id="user-id-input" placeholder="${placeholder}" />
      </div>
    `;
  }

  html += `
    <h4 style="font-size:14px;margin-bottom:10px;">Pilih Nominal</h4>
    <div class="denom-grid" id="denom-grid">
      ${product.denoms.map(d => `
        <div class="denom-item" data-id="${d.id}">
          <div class="denom-name">${d.name}</div>
          <div class="denom-price">${formatRupiah(d.price)}</div>
          ${d.old ? `<div class="denom-old">${formatRupiah(d.old)}</div>` : ''}
        </div>
      `).join('')}
    </div>

    <div class="order-summary" id="order-summary" style="display:none">
      <div class="row"><span>Produk</span><span id="sum-produk">-</span></div>
      <div class="row"><span>Harga</span><span id="sum-harga">-</span></div>
      <div class="row"><span>Biaya Admin</span><span>Rp0</span></div>
      <div class="row"><span>Pembeli</span><span id="sum-pembeli">-</span></div>
      <div class="row cashback" id="sum-cashback-row" style="display:none"><span>Cashback</span><span id="sum-cashback">-</span></div>
      <div class="row total"><span>Total Bayar</span><span id="sum-total">-</span></div>
    </div>

    <div class="member-hint" id="member-hint">
      <p>Masuk sebagai anggota untuk dapat cashback</p>
      <button type="button" class="btn-hint-login" id="btn-login-checkout">Masuk</button>
    </div>

    <div class="input-id" id="member-wa-wrap" style="display:none">
      <label>Nomor WhatsApp Anggota</label>
      <input type="tel" id="member-wa-input" placeholder="08xxxxxxxxxx" />
    </div>

    <div class="payment-methods" id="payment-methods">
      <h4>Metode Pembayaran</h4>
      <div class="pay-options" id="pay-options"></div>
    </div>

    <div id="qris-section" style="display:none; text-align:center; margin-top:16px;">
      <h4 id="pay-scan-title" style="margin-bottom:10px;">Pindai QRIS untuk Bayar</h4>
      <p id="qris-order-id"></p>
      <div id="pay-method-brand" class="pay-method-brand" hidden></div>
      <img id="pay-qr-image" src="${QRIS_IMAGE}" alt="QRIS" style="width:100%; max-width:280px; border-radius:12px; border:1px solid #e2e8f0;" />
      <p id="pay-method-hint" class="pay-method-hint" hidden></p>
      <p style="font-size:12px; color:#64748b; margin-top:8px;">
        Bayar sesuai nominal di atas, lalu klik tombol di bawah.
      </p>
      <button class="btn-primary" id="btn-sudah-bayar" style="margin-top:12px; background:#16a34a;">
        Konfirmasi
      </button>
    </div>

    <button class="btn-primary" id="btn-order" disabled style="margin-top:12px;">Lanjut Bayar</button>
    <button type="button" class="btn-secondary" id="btn-product-cs" style="margin-top:8px;">Hubungi CS</button>
  `;

  target.innerHTML = html;
  const productIconEl = target.querySelector('.product-icon');
  const iconSrc = inline && selectedProvider ? (PROVIDER_ICONS[selectedProvider] || '') : productIconSrc(product);
  if (productIconEl) fillAppIcon(productIconEl, iconSrc, headerName, product.icon || '🎮');
  const providerSlot = target.querySelector('#provider-picker-slot');
  if (providerSlot && needsProvider && product.providers) {
    providerSlot.replaceWith(renderProviderPicker(product, selectedProvider));
  }
  const phoneInput = target.querySelector('#user-id-input');
  if (phoneInput && preservePhone) phoneInput.value = preservePhone;

  target.querySelectorAll('.denom-item').forEach(item => {
    item.addEventListener('click', () => {
      target.querySelectorAll('.denom-item').forEach(e => e.classList.remove('selected'));
      item.classList.add('selected');
      selectedDenom = product.denoms.find(d => d.id === item.dataset.id);
      updateSummary();
    });
  });

  renderPaymentMethodOptions(target.querySelector('#pay-options'));

  const orderBtn = target.querySelector('#btn-order');
  if (orderBtn) orderBtn.addEventListener('click', showQRIS);

  const productCsBtn = target.querySelector('#btn-product-cs');
  if (productCsBtn) {
    productCsBtn.addEventListener('click', () => openHubungiCsWhatsApp());
  }

  const shareProductBtn = target.querySelector('#btn-share-product');
  if (shareProductBtn) {
    shareProductBtn.addEventListener('click', () => shareProduct(product));
  }

  const loginCheckoutBtn = target.querySelector('#btn-login-checkout');
  if (loginCheckoutBtn) {
    loginCheckoutBtn.addEventListener('click', () => openModal('modal-login'));
  }

  refreshCheckoutMembership();
}

function openProduct(product, type, options) {
  renderCheckoutForm(document.getElementById('product-detail'), product, type, options);
  openModal('modal-product');
}

function buyerLabel(buyer) {
  return buyer === 'Member' || buyer === 'Anggota' ? 'Anggota' : 'Tamu';
}

function isMember() {
  return !!user;
}

function refreshCheckoutMembership() {
  const hint = document.getElementById('member-hint');
  if (hint) hint.style.display = isMember() ? 'none' : 'flex';
  const waWrap = document.getElementById('member-wa-wrap');
  const waInput = document.getElementById('member-wa-input');
  if (waWrap) waWrap.style.display = isMember() ? 'block' : 'none';
  if (waInput && isMember() && !waInput.value && user && looksLikePhone(user.wa)) {
    waInput.value = user.wa;
  }
  if (selectedDenom) updateSummary();
}

function updateSummary() {
  const summary = document.getElementById('order-summary');
  const btn = document.getElementById('btn-order');
  if (selectedDenom) {
    summary.style.display = 'block';
    document.getElementById('sum-produk').textContent = selectedDenom.name;
    document.getElementById('sum-harga').textContent = formatRupiah(selectedDenom.price);
    document.getElementById('sum-pembeli').textContent = isMember() ? 'Anggota' : 'Tamu';
    const cashbackRow = document.getElementById('sum-cashback-row');
    const cashbackEl = document.getElementById('sum-cashback');
    if (isMember()) {
      cashbackRow.style.display = 'flex';
      cashbackEl.textContent = formatRupiah(user.cashback || 0);
    } else {
      cashbackRow.style.display = 'none';
    }
    document.getElementById('sum-total').textContent = formatRupiah(selectedDenom.price);
    btn.disabled = false;
  }
}

function bindPaidButton(orderId) {
  const btn = document.getElementById('btn-sudah-bayar');
  if (!btn) return;
  btn.onclick = () => {
    const order = markOrderPaid(orderId);
    if (!order) {
      showToast('Pesanan tidak dapat dikonfirmasi');
      return;
    }
    openWhatsApp(paidWhatsAppMessage(order));
    const productModal = document.getElementById('modal-product');
    if (productModal && productModal.classList.contains('active')) closeModal('modal-product');
    showToast('Silakan kirim pesan di WhatsApp');
    refreshRiwayatIfVisible();
  };
}

function renderPaymentMethodOptions(container) {
  if (!container) return;
  container.replaceChildren();
  PAYMENT_METHODS.forEach(method => {
    const btn = el('button', 'pay-option' + (selectedPaymentMethod().id === method.id ? ' selected' : ''));
    btn.type = 'button';
    btn.dataset.payId = method.id;
    if (method.icon) {
      const img = document.createElement('img');
      img.src = paymentAsset(method.icon);
      img.alt = '';
      btn.appendChild(img);
    }
    btn.appendChild(document.createTextNode(method.label));
    btn.addEventListener('click', () => selectPaymentMethod(method.id));
    container.appendChild(btn);
  });
}

function selectPaymentMethod(id) {
  selectedPay = getPaymentMethod(id).id;
  document.querySelectorAll('#pay-options .pay-option').forEach(btn => {
    btn.classList.toggle('selected', btn.dataset.payId === selectedPay);
  });
  applySelectedPaymentToQrSection();
  if (pendingOrderId) {
    const order = findOrder(pendingOrderId);
    if (order && order.status === 'Belum Dibayar') {
      order.payment = selectedPaymentMethod().label;
      saveHistory();
    }
  }
}

function applySelectedPaymentToQrSection() {
  const method = selectedPaymentMethod();
  const title = document.getElementById('pay-scan-title');
  const img = document.getElementById('pay-qr-image');
  const hint = document.getElementById('pay-method-hint');
  const brand = document.getElementById('pay-method-brand');
  if (title) title.textContent = method.scanTitle || ('Pindai ' + method.label + ' untuk Bayar');
  if (img) {
    img.src = paymentAsset(method.qr);
    img.alt = method.label;
  }
  if (hint) {
    if (method.hint) {
      hint.hidden = false;
      hint.textContent = method.hint;
    } else {
      hint.hidden = true;
      hint.textContent = '';
    }
  }
  if (brand) {
    brand.replaceChildren();
    if (method.icon) {
      brand.hidden = false;
      const logo = document.createElement('img');
      logo.src = paymentAsset(method.icon);
      logo.alt = method.label;
      brand.appendChild(logo);
    } else {
      brand.hidden = true;
    }
  }
}

function showQRIS() {
  const userIdInput = document.getElementById('user-id-input');
  const userId = userIdInput ? userIdInput.value.trim() : '';

  if (userIdInput && !userId) {
    showToast('Harap isi ID pengguna / nomor terlebih dahulu');
    return;
  }

  if (!selectedDenom) {
    showToast('Pilih nominal terlebih dahulu');
    return;
  }

  let memberWa = '';
  if (isMember()) {
    const waInput = document.getElementById('member-wa-input');
    memberWa = waInput ? waInput.value.trim() : '';
    if (memberWa && user) {
      user.wa = memberWa;
      localStorage.setItem('rumah_topup_user', JSON.stringify(user));
      syncAccountFromUser();
    }
  }

  const order = createOrderFromCheckout(userId, memberWa);
  pendingOrderId = order.id;

  document.getElementById('qris-section').style.display = 'block';
  document.getElementById('btn-order').style.display = 'none';
  applySelectedPaymentToQrSection();
  const orderIdEl = document.getElementById('qris-order-id');
  if (orderIdEl) orderIdEl.textContent = 'Kode Pesanan: ' + order.id;

  const memberHint = document.getElementById('member-hint');
  if (memberHint) memberHint.style.display = 'none';
  const memberWaWrap = document.getElementById('member-wa-wrap');
  if (memberWaWrap) memberWaWrap.style.display = 'none';

  bindPaidButton(order.id);
}

function findProductByOrder(order) {
  if (order.productType === 'ewallet' || order.productId === 'ewallet') return { product: EWALLET, type: 'ewallet' };
  if (order.productType === 'pulsa' || order.productId === 'pulsa') return { product: PULSA, type: 'pulsa' };
  const game = GAMES.find(g => g.id === order.productId || g.name === order.product);
  if (game) return { product: game, type: 'game' };
  return null;
}

function openOrderPayment(order) {
  if (!order || order.status !== 'Belum Dibayar') {
    showToast('Pesanan ini tidak dapat dibayar ulang');
    return;
  }

  const found = findProductByOrder(order);
  currentProduct = found ? { ...found.product, type: found.type } : { name: order.product, icon: '🎮', iconSrc: '', type: order.productType || 'game', denoms: [] };
  selectedDenom = { id: order.denomId, name: order.denom, price: order.price };
  selectedPay = getPaymentMethod(order.payment || 'QRIS').id;
  pendingOrderId = order.id;

  const detail = document.getElementById('product-detail');
  detail.replaceChildren();

  const header = el('div', 'product-header');
  const icon = el('div', 'product-icon');
  icon.style.background = 'linear-gradient(135deg, #1e88e5, #42a5f5)';
  fillAppIcon(icon, productIconSrc(currentProduct), currentProduct.name, currentProduct.icon || '🎮');
  const headerText = document.createElement('div');
  headerText.appendChild(el('h3', '', order.product));
  headerText.appendChild(el('p', '', 'Lanjutkan pembayaran'));
  header.appendChild(icon);
  header.appendChild(headerText);
  const shareBtn = el('button', 'product-share-btn');
  shareBtn.type = 'button';
  shareBtn.id = 'btn-share-product';
  shareBtn.setAttribute('aria-label', 'Bagikan produk');
  shareBtn.title = 'Bagikan';
  const shareIcon = document.createElement('i');
  shareIcon.className = 'fas fa-share-alt';
  shareBtn.appendChild(shareIcon);
  shareBtn.addEventListener('click', () => shareProduct(currentProduct));
  header.appendChild(shareBtn);
  detail.appendChild(header);

  const summary = el('div', 'order-summary');
  const rows = [
    ['Kode Pesanan', order.id],
    ['Produk', order.product],
    ['Nominal', order.denom],
    ['ID / No', order.userId],
    ['Pembeli', buyerLabel(order.buyer)],
    ['Total Bayar', formatRupiah(order.price)],
  ];
  if (order.provider) rows.splice(3, 0, ['Penyedia', order.provider]);
  rows.splice(rows.length - 1, 0, ['Metode Bayar', getPaymentMethod(order.payment || 'QRIS').label]);
  if (order.buyer === 'Member' && order.memberWa) rows.splice(rows.length - 1, 0, ['WA Anggota', order.memberWa]);
  if (order.buyer === 'Member') rows.splice(rows.length - 1, 0, ['Cashback', formatRupiah(order.cashback || 0)]);
  rows.forEach(([label, value]) => {
    const row = el('div', 'row' + (label === 'Total Bayar' ? ' total' : ''));
    row.appendChild(el('span', '', label));
    row.appendChild(el('span', '', value));
    summary.appendChild(row);
  });
  detail.appendChild(summary);

  const methods = el('div', 'payment-methods');
  methods.id = 'payment-methods';
  methods.appendChild(el('h4', '', 'Metode Pembayaran'));
  const options = el('div', 'pay-options');
  options.id = 'pay-options';
  methods.appendChild(options);
  detail.appendChild(methods);
  renderPaymentMethodOptions(options);

  const qris = el('div', '');
  qris.id = 'qris-section';
  qris.style.textAlign = 'center';
  qris.style.marginTop = '16px';
  const scanTitle = el('h4', '', 'Pindai QRIS untuk Bayar');
  scanTitle.id = 'pay-scan-title';
  scanTitle.style.marginBottom = '10px';
  qris.appendChild(scanTitle);
  const orderIdNote = el('p', '', 'Kode Pesanan: ' + order.id);
  orderIdNote.id = 'qris-order-id';
  qris.appendChild(orderIdNote);
  const brand = el('div', 'pay-method-brand');
  brand.id = 'pay-method-brand';
  brand.hidden = true;
  qris.appendChild(brand);
  const img = document.createElement('img');
  img.id = 'pay-qr-image';
  img.src = QRIS_IMAGE;
  img.alt = 'QRIS';
  img.style.width = '100%';
  img.style.maxWidth = '280px';
  img.style.borderRadius = '12px';
  img.style.border = '1px solid #e2e8f0';
  qris.appendChild(img);
  const methodHint = el('p', 'pay-method-hint');
  methodHint.id = 'pay-method-hint';
  methodHint.hidden = true;
  qris.appendChild(methodHint);
  const hint = el('p', '', 'Bayar sesuai nominal di atas, lalu klik tombol di bawah.');
  hint.style.fontSize = '12px';
  hint.style.color = '#64748b';
  hint.style.marginTop = '8px';
  qris.appendChild(hint);
  const paidBtn = el('button', 'btn-primary', 'Konfirmasi');
  paidBtn.id = 'btn-sudah-bayar';
  paidBtn.style.marginTop = '12px';
  paidBtn.style.background = '#16a34a';
  qris.appendChild(paidBtn);
  detail.appendChild(qris);
  applySelectedPaymentToQrSection();

  closeModal('modal-order-detail');
  openModal('modal-product');
  bindPaidButton(order.id);
}

// ===== Auth =====
function setLockedSaldo(amountEl, cardEl, message) {
  if (cardEl) cardEl.classList.add('locked');
  if (!amountEl) return;
  amountEl.classList.add('locked-text');
  amountEl.replaceChildren();
  const lock = document.createElement('i');
  lock.className = 'fas fa-lock saldo-lock';
  amountEl.appendChild(lock);
  amountEl.appendChild(document.createTextNode(' ' + message));
}

function setOpenSaldo(amountEl, cardEl, amount) {
  if (cardEl) cardEl.classList.remove('locked');
  if (!amountEl) return;
  amountEl.classList.remove('locked-text');
  amountEl.textContent = formatRupiah(amount);
}

function renderLoginButton() {
  const btn = document.getElementById('btn-login');
  if (!btn) return;
  btn.replaceChildren();
  const icon = document.createElement('i');
  icon.className = 'fas fa-user';
  const span = document.createElement('span');
  const nama = user && user.nama ? String(user.nama).trim() : '';
  span.textContent = nama ? nama.split(' ')[0] : 'Pengguna';
  btn.appendChild(icon);
  btn.appendChild(span);
}

function updateUserUI() {
  const cashbackEl = document.getElementById('saldo-cashback');
  const cashbackCard = document.getElementById('card-cashback');
  const headerSaldo = document.getElementById('saldo-header');

  if (isMember()) {
    const cashback = user.cashback || 0;
    setOpenSaldo(cashbackEl, cashbackCard, cashback);
    if (headerSaldo) headerSaldo.textContent = formatRupiah(cashback);
  } else {
    setLockedSaldo(cashbackEl, cashbackCard, 'Masuk untuk dapat cashback');
    if (headerSaldo) {
      headerSaldo.replaceChildren();
      const lock = document.createElement('i');
      lock.className = 'fas fa-lock';
      headerSaldo.appendChild(lock);
    }
  }

  renderLoginButton();
  renderHeaderAuth();
  refreshCheckoutMembership();
}

// ===== Pages =====
function emptyStateMessage(status) {
  if (status === 'Belum Dibayar') return 'Belum ada pesanan yang belum dibayar';
  if (status === 'Diproses') return 'Belum ada pesanan yang diproses';
  if (status === 'Selesai') return 'Belum ada pesanan yang selesai';
  return 'Belum ada pesanan yang dibatalkan';
}

function renderOrderCard(order) {
  const card = el('div', 'order-card');
  card.dataset.orderId = order.id;

  const top = el('div', 'order-card-top');
  top.appendChild(el('div', 'order-card-name', order.product));
  top.appendChild(el('span', 'status-chip ' + statusClass(order.status), order.status));
  card.appendChild(top);

  card.appendChild(el('div', 'order-card-meta', 'Kode Pesanan: ' + order.id));
  card.appendChild(el('div', 'order-card-meta', 'Nominal: ' + order.denom));
  card.appendChild(el('div', 'order-card-meta', 'ID: ' + order.userId));
  card.appendChild(el('div', 'order-card-meta', formatOrderDate(order.createdAt)));
  card.appendChild(el('div', 'order-card-total', formatRupiah(order.price)));

  if (order.status === 'Belum Dibayar') {
    const cancelBtn = el('button', 'btn-danger-outline order-card-action', 'Batalkan');
    cancelBtn.type = 'button';
    cancelBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openCancelConfirm(order.id);
    });
    card.appendChild(cancelBtn);
  }

  if (order.status === 'Diproses') {
    card.appendChild(el('div', 'order-note', 'Menunggu konfirmasi admin'));
    const askBtn = el('button', 'btn-wa order-card-action', 'Tanya Admin');
    askBtn.type = 'button';
    askBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openWhatsApp(askAdminWhatsAppMessage(order));
    });
    card.appendChild(askBtn);
  }

  card.addEventListener('click', () => openOrderDetail(order.id));
  return card;
}

function renderRiwayatPage(container) {
  container.replaceChildren();

  const title = el('h3', 'riwayat-title');
  const icon = document.createElement('i');
  icon.className = 'fas fa-receipt';
  title.appendChild(icon);
  title.appendChild(document.createTextNode(' Riwayat Transaksi'));
  container.appendChild(title);

  const tabs = el('div', 'riwayat-tabs');
  ORDER_STATUSES.forEach(status => {
    const tab = el('button', 'riwayat-tab' + (currentHistoryTab === status ? ' active' : ''));
    tab.type = 'button';
    tab.dataset.status = status;
    tab.appendChild(document.createTextNode(status));
    tab.appendChild(el('span', 'tab-badge', String(countByStatus(status))));
    tab.addEventListener('click', () => {
      currentHistoryTab = status;
      renderRiwayatPage(container);
    });
    tabs.appendChild(tab);
  });
  container.appendChild(tabs);

  if (pendingMissingOrderInfo) {
    const info = pendingMissingOrderInfo;
    const notice = el('div', 'order-card missing-order-card');
    notice.appendChild(el('div', 'order-card-name', 'Pesanan tidak ada di perangkat ini'));
    notice.appendChild(el('div', 'order-card-meta', 'Kode Pesanan: ' + info.code));
    if (info.gameId) notice.appendChild(el('div', 'order-card-meta', 'ID Game: ' + info.gameId));
    if (info.nominal) notice.appendChild(el('div', 'order-card-meta', 'Nominal Harga: ' + info.nominal));
    notice.appendChild(el('div', 'order-note', 'Buka link ini di HP yang dipakai saat memesan untuk memperbarui status.'));
    container.appendChild(notice);
  }

  const orders = history.filter(order => order.status === currentHistoryTab);
  if (orders.length === 0) {
    const empty = el('div', 'empty-state');
    const emptyIcon = document.createElement('i');
    emptyIcon.className = 'fas fa-receipt';
    empty.appendChild(emptyIcon);
    empty.appendChild(el('p', '', emptyStateMessage(currentHistoryTab)));
    container.appendChild(empty);
    return;
  }

  orders.forEach(order => container.appendChild(renderOrderCard(order)));
}

function addDetailRow(list, label, value) {
  const row = el('div', 'order-detail-row');
  row.appendChild(el('span', '', label));
  row.appendChild(el('span', '', value));
  list.appendChild(row);
}

function openOrderDetail(orderId) {
  const order = findOrder(orderId);
  if (!order) return;

  const body = document.getElementById('order-detail-body');
  body.replaceChildren();
  body.appendChild(el('h2', 'order-detail-title', 'Detail Pesanan'));

  const chipWrap = el('div', '');
  chipWrap.style.marginBottom = '12px';
  chipWrap.appendChild(el('span', 'status-chip ' + statusClass(order.status), order.status));
  body.appendChild(chipWrap);

  const list = el('div', 'order-detail-list');
  addDetailRow(list, 'Kode Pesanan', order.id);
  addDetailRow(list, 'Produk', order.product);
  if (order.provider) addDetailRow(list, 'Penyedia', order.provider);
  addDetailRow(list, 'Nominal', order.denom);
  addDetailRow(list, 'ID / No', order.userId);
  addDetailRow(list, 'Harga', formatRupiah(order.price));
  addDetailRow(list, 'Pembeli', buyerLabel(order.buyer));
  if (order.buyer === 'Member' && order.memberWa) addDetailRow(list, 'WA Anggota', order.memberWa);
  if (order.buyer === 'Member') addDetailRow(list, 'Cashback', formatRupiah(order.cashback || 0));
  addDetailRow(list, 'Waktu', formatOrderDate(order.createdAt));
  addDetailRow(list, 'Metode Bayar', getPaymentMethod(order.payment || 'QRIS').label);
  addDetailRow(list, 'Status', order.status);
  body.appendChild(list);

  const actions = el('div', 'order-actions');

  if (order.status === 'Belum Dibayar') {
    const payBtn = el('button', 'btn-primary', 'Bayar Sekarang');
    payBtn.type = 'button';
    payBtn.addEventListener('click', () => openOrderPayment(order));
    actions.appendChild(payBtn);

    const cancelBtn = el('button', 'btn-danger-outline', 'Batalkan');
    cancelBtn.type = 'button';
    cancelBtn.addEventListener('click', () => openCancelConfirm(order.id));
    actions.appendChild(cancelBtn);
  }

  if (order.status === 'Diproses') {
    body.appendChild(el('div', 'order-note', 'Menunggu konfirmasi admin'));
    const askBtn = el('button', 'btn-wa', 'Tanya Admin');
    askBtn.type = 'button';
    askBtn.addEventListener('click', () => openWhatsApp(askAdminWhatsAppMessage(order)));
    actions.appendChild(askBtn);

    const cancelNote = el('div', 'order-note', 'Hubungi admin untuk pembatalan');
    body.appendChild(cancelNote);
    const cancelWa = document.createElement('a');
    cancelWa.className = 'btn-wa';
    cancelWa.href = waUrl(cancelWhatsAppMessage(order));
    cancelWa.target = '_blank';
    cancelWa.rel = 'noopener noreferrer';
    cancelWa.textContent = 'Hubungi Admin via WhatsApp';
    cancelWa.style.display = 'block';
    cancelWa.style.textAlign = 'center';
    cancelWa.style.textDecoration = 'none';
    actions.appendChild(cancelWa);
  }

  if (isAdminMode() && order.status === 'Diproses') {
    const doneBtn = el('button', 'btn-primary admin-complete', 'Tandai Selesai');
    doneBtn.type = 'button';
    doneBtn.addEventListener('click', () => {
      const updated = markOrderCompleted(order.id);
      if (!updated) {
        showToast('Pesanan tidak dapat ditandai selesai');
        return;
      }
      showToast('Pesanan ditandai selesai');
      closeModal('modal-order-detail');
      currentHistoryTab = 'Selesai';
      refreshRiwayatIfVisible();
    });
    actions.appendChild(doneBtn);
  }

  if (actions.childNodes.length) body.appendChild(actions);
  openModal('modal-order-detail');
}

function openCancelConfirm(orderId) {
  const order = findOrder(orderId);
  if (!order || order.status !== 'Belum Dibayar') {
    showToast('Pesanan ini tidak dapat dibatalkan');
    return;
  }
  cancelOrderId = order.id;
  const text = document.getElementById('cancel-confirm-text');
  if (text) {
    text.textContent = 'Pesanan ' + order.id + ' akan dipindahkan ke Dibatalkan.';
  }
  openModal('modal-cancel-confirm');
}

function appendAdminAccountControls(container) {
  if (!container || !adminLoggedIn) return;
  const panelBtn = el('button', 'btn-primary', 'Panel Admin');
  panelBtn.type = 'button';
  panelBtn.style.marginTop = '12px';
  panelBtn.addEventListener('click', () => showAdminPanel());
  container.appendChild(panelBtn);

  const logoutBtn = el('button', 'admin-entry', 'Keluar Admin');
  logoutBtn.type = 'button';
  logoutBtn.addEventListener('click', () => {
    setAdminSession(false);
    showToast('Keluar dari mode admin');
    showPage('akun');
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const akunNav = document.querySelector('[data-page="akun"]');
    if (akunNav) akunNav.classList.add('active');
  });
  container.appendChild(logoutBtn);
}

function readAdminForm() {
  return {
    code: normalizeOrderCode(document.getElementById('admin-invoice') && document.getElementById('admin-invoice').value),
    gameId: (document.getElementById('admin-game-id') && document.getElementById('admin-game-id').value.trim()) || '',
    nominal: (document.getElementById('admin-nominal') && document.getElementById('admin-nominal').value.trim()) || '',
    wa: (document.getElementById('admin-customer-wa') && document.getElementById('admin-customer-wa').value.trim()) || '',
  };
}

function fillAdminForm(fields) {
  const codeInput = document.getElementById('admin-invoice');
  const gameInput = document.getElementById('admin-game-id');
  const nominalInput = document.getElementById('admin-nominal');
  const waInput = document.getElementById('admin-customer-wa');
  if (codeInput && fields.code != null) codeInput.value = fields.code;
  if (gameInput && fields.gameId != null) gameInput.value = fields.gameId;
  if (nominalInput && fields.nominal != null) nominalInput.value = fields.nominal;
  if (waInput && fields.wa != null) waInput.value = fields.wa;
}

function adminFormIsComplete(fields) {
  if (!fields.code) {
    showToast('Isi kode pesanan terlebih dahulu');
    return false;
  }
  if (!isAcceptedOrderCode(fields.code)) {
    showToast('Kode pesanan tidak valid');
    return false;
  }
  if (!fields.gameId) {
    showToast('Isi ID Game terlebih dahulu');
    return false;
  }
  if (!fields.nominal) {
    showToast('Isi nominal harga terlebih dahulu');
    return false;
  }
  return true;
}

function generateAdminStatusLink(fields, status) {
  generatedStatusInvoice = fields.code;
  generatedStatusKind = status;
  generatedCustomerWa = fields.wa;
  generatedStatusGameId = fields.gameId;
  generatedStatusNominal = formatNominalInput(fields.nominal) || fields.nominal;
  generatedStatusLink = buildStatusLink(fields.code, status, {
    gameId: generatedStatusGameId,
    nominal: generatedStatusNominal,
  });
}

function showAdminPanel() {
  if (!adminLoggedIn) {
    openModal('modal-admin-login');
    return;
  }

  const mainSections = document.querySelectorAll('.banner, .hero-banner, .saldo-section, .category-menu, .promo-text, .promo-box, .produk-harian, .game-section, .bottom-promo, .home-features, .home-about, .home-footer');
  const existingPage = document.getElementById('dynamic-page');
  if (existingPage) existingPage.remove();
  mainSections.forEach(s => s.classList.add('hidden'));
  setHeaderBackVisible(false);

  const container = document.createElement('div');
  container.id = 'dynamic-page';
  container.className = 'page-content active';
  document.querySelector('.header').after(container);

  const card = el('div', 'admin-panel-card');
  card.appendChild(el('h3', '', 'Panel Admin'));
  card.appendChild(el('p', 'admin-local-note', 'Masuk sebagai ' + adminUsername));
  card.appendChild(el('p', 'admin-local-note', 'Daftar ini tersimpan di perangkat ini saja.'));

  const pasteGroup = el('div', 'form-group');
  pasteGroup.appendChild(el('label', '', 'Tempel Pesan WhatsApp'));
  const pasteInput = document.createElement('textarea');
  pasteInput.id = 'admin-wa-paste';
  pasteInput.rows = 5;
  pasteInput.placeholder = 'Tempel pesan Konfirmasi dari pembeli';
  pasteGroup.appendChild(pasteInput);
  const autofillBtn = el('button', 'btn-secondary', 'Isi Otomatis');
  autofillBtn.type = 'button';
  autofillBtn.id = 'btn-admin-autofill';
  pasteGroup.appendChild(autofillBtn);
  card.appendChild(pasteGroup);

  const invoiceGroup = el('div', 'form-group');
  invoiceGroup.appendChild(el('label', '', 'Kode Pesanan'));
  const invoiceInput = document.createElement('input');
  invoiceInput.type = 'text';
  invoiceInput.id = 'admin-invoice';
  invoiceInput.placeholder = 'HT-7K2QX';
  invoiceInput.autocomplete = 'off';
  invoiceGroup.appendChild(invoiceInput);
  card.appendChild(invoiceGroup);

  const gameGroup = el('div', 'form-group');
  gameGroup.appendChild(el('label', '', 'ID Game'));
  const gameInput = document.createElement('input');
  gameInput.type = 'text';
  gameInput.id = 'admin-game-id';
  gameInput.placeholder = 'ID yang diisi pembeli';
  gameInput.autocomplete = 'off';
  gameGroup.appendChild(gameInput);
  card.appendChild(gameGroup);

  const nominalGroup = el('div', 'form-group');
  nominalGroup.appendChild(el('label', '', 'Nominal Harga'));
  const nominalInput = document.createElement('input');
  nominalInput.type = 'text';
  nominalInput.id = 'admin-nominal';
  nominalInput.placeholder = 'Rp20.000';
  nominalInput.autocomplete = 'off';
  nominalGroup.appendChild(nominalInput);
  card.appendChild(nominalGroup);

  const waGroup = el('div', 'form-group');
  waGroup.appendChild(el('label', '', 'WA Pelanggan (khusus anggota)'));
  const waInput = document.createElement('input');
  waInput.type = 'text';
  waInput.id = 'admin-customer-wa';
  waInput.placeholder = '08xxxxxxxxxx';
  waInput.autocomplete = 'off';
  waGroup.appendChild(waInput);
  card.appendChild(waGroup);

  const actions = el('div', 'admin-actions');
  const saveBtn = el('button', 'btn-secondary', 'Simpan ke Daftar');
  saveBtn.type = 'button';
  const doneBtn = el('button', 'btn-primary', 'Tandai Selesai');
  doneBtn.type = 'button';
  const cancelBtn = el('button', 'btn-danger-outline', 'Batalkan');
  cancelBtn.type = 'button';
  actions.appendChild(saveBtn);
  actions.appendChild(doneBtn);
  actions.appendChild(cancelBtn);
  card.appendChild(actions);

  const result = el('div', '');
  result.id = 'admin-link-result';
  card.appendChild(result);
  container.appendChild(card);

  const listCard = el('div', 'admin-panel-card admin-task-card');
  listCard.appendChild(el('h3', '', 'Daftar Pesanan'));
  const search = document.createElement('input');
  search.type = 'search';
  search.id = 'admin-task-search';
  search.placeholder = 'Cari kode atau ID game';
  search.value = adminTaskQuery;
  search.autocomplete = 'off';
  listCard.appendChild(search);

  const tabs = el('div', 'riwayat-tabs admin-task-tabs');
  const belumTab = el('button', 'riwayat-tab' + (adminTaskTab === 'belum' ? ' active' : ''));
  belumTab.type = 'button';
  belumTab.dataset.tab = 'belum';
  const selesaiTab = el('button', 'riwayat-tab' + (adminTaskTab === 'selesai' ? ' active' : ''));
  selesaiTab.type = 'button';
  selesaiTab.dataset.tab = 'selesai';
  tabs.appendChild(belumTab);
  tabs.appendChild(selesaiTab);
  listCard.appendChild(tabs);

  const list = el('div', 'admin-task-list');
  list.id = 'admin-task-list';
  listCard.appendChild(list);
  container.appendChild(listCard);

  const logoutBtn = el('button', 'admin-entry', 'Keluar Admin');
  logoutBtn.type = 'button';
  logoutBtn.addEventListener('click', () => {
    setAdminSession(false);
    showToast('Keluar dari mode admin');
    showPage('akun');
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const akunNav = document.querySelector('[data-page="akun"]');
    if (akunNav) akunNav.classList.add('active');
  });
  container.appendChild(logoutBtn);

  const refreshList = () => renderAdminTaskList(list, belumTab, selesaiTab, result);

  const applyExistingTask = () => {
    const code = normalizeOrderCode(invoiceInput.value);
    const existing = findAdminTask(code);
    highlightedAdminTask = existing ? existing.code : '';
    if (existing) {
      gameInput.value = existing.gameId;
      nominalInput.value = existing.nominal;
      waInput.value = existing.wa;
      adminTaskTab = existing.status === 'belum' ? 'belum' : 'selesai';
    }
    refreshList();
  };

  invoiceInput.addEventListener('input', applyExistingTask);
  invoiceInput.addEventListener('change', applyExistingTask);

  autofillBtn.addEventListener('click', () => {
    const parsed = parseWhatsAppOrderMessage(pasteInput.value);
    if (!parsed.code && !parsed.gameId && !parsed.nominal && !parsed.wa) {
      showToast('Pesan WhatsApp tidak dikenali');
      return;
    }
    fillAdminForm({
      code: parsed.code || invoiceInput.value,
      gameId: parsed.gameId || gameInput.value,
      nominal: parsed.nominal || nominalInput.value,
      wa: parsed.wa || waInput.value,
    });
    applyExistingTask();
    showToast('Formulir terisi dari pesan WhatsApp');
  });

  saveBtn.addEventListener('click', () => {
    const fields = readAdminForm();
    if (!adminFormIsComplete(fields)) return;
    const existing = findAdminTask(fields.code);
    upsertAdminTask(fields, existing ? existing.status : 'belum');
    highlightedAdminTask = fields.code;
    adminTaskTab = existing && existing.status !== 'belum' ? 'selesai' : 'belum';
    refreshList();
    showToast(existing ? 'Pesanan diperbarui' : 'Pesanan disimpan ke daftar');
  });

  const generate = (status) => {
    const fields = readAdminForm();
    if (!adminFormIsComplete(fields)) return;
    upsertAdminTask(fields, status === 'dibatalkan' ? 'dibatalkan' : 'selesai');
    highlightedAdminTask = fields.code;
    adminTaskTab = 'selesai';
    generateAdminStatusLink(fields, status);
    renderAdminLinkResult(result);
    refreshList();
  };

  doneBtn.addEventListener('click', () => generate('selesai'));
  cancelBtn.addEventListener('click', () => generate('dibatalkan'));

  belumTab.addEventListener('click', () => {
    adminTaskTab = 'belum';
    refreshList();
  });
  selesaiTab.addEventListener('click', () => {
    adminTaskTab = 'selesai';
    refreshList();
  });
  search.addEventListener('input', () => {
    adminTaskQuery = search.value;
    refreshList();
  });

  if (generatedStatusLink) renderAdminLinkResult(result);
  refreshList();
}

function renderAdminTaskList(list, belumTab, selesaiTab, result) {
  const belumCount = adminTasks.filter(task => task.status === 'belum').length;
  const selesaiCount = adminTasks.filter(task => task.status !== 'belum').length;
  belumTab.replaceChildren();
  selesaiTab.replaceChildren();
  belumTab.appendChild(document.createTextNode('Belum Selesai'));
  belumTab.appendChild(el('span', 'tab-badge', String(belumCount)));
  selesaiTab.appendChild(document.createTextNode('Selesai'));
  selesaiTab.appendChild(el('span', 'tab-badge', String(selesaiCount)));
  belumTab.classList.toggle('active', adminTaskTab === 'belum');
  selesaiTab.classList.toggle('active', adminTaskTab === 'selesai');

  const query = String(adminTaskQuery || '').trim().toLowerCase();
  const items = adminTasks.filter(task => {
    const inTab = adminTaskTab === 'belum' ? task.status === 'belum' : task.status !== 'belum';
    if (!inTab) return false;
    if (!query) return true;
    return task.code.toLowerCase().includes(query) || String(task.gameId).toLowerCase().includes(query);
  });

  list.replaceChildren();
  if (items.length === 0) {
    const empty = el('div', 'empty-state admin-task-empty');
    empty.appendChild(el('p', '', adminTaskTab === 'belum' ? 'Belum ada pesanan yang belum selesai' : 'Belum ada pesanan selesai'));
    list.appendChild(empty);
    return;
  }

  items.forEach(task => {
    const card = el('div', 'admin-task-item' + (highlightedAdminTask === task.code ? ' highlighted' : ''));
    card.dataset.code = task.code;
    const top = el('div', 'order-card-top');
    top.appendChild(el('div', 'order-card-name', task.code));
    if (task.status === 'dibatalkan') {
      top.appendChild(el('span', 'status-chip dibatalkan', 'Dibatalkan'));
    } else if (task.status === 'selesai') {
      top.appendChild(el('span', 'status-chip selesai', 'Selesai'));
    } else {
      top.appendChild(el('span', 'status-chip belum-dibayar', 'Belum Selesai'));
    }
    card.appendChild(top);
    card.appendChild(el('div', 'order-card-meta', 'ID Game: ' + (task.gameId || '-')));
    card.appendChild(el('div', 'order-card-meta', 'Nominal: ' + (task.nominal || '-')));
    if (task.wa) card.appendChild(el('div', 'order-card-meta', 'WA Anggota: ' + task.wa));
    card.appendChild(el('div', 'order-card-meta', formatOrderDate(task.updatedAt || task.createdAt)));

    const actions = el('div', 'admin-task-actions');
    if (task.status === 'belum') {
      const doneBtn = el('button', 'btn-primary', 'Tandai Selesai');
      doneBtn.type = 'button';
      doneBtn.addEventListener('click', () => {
        fillAdminForm(task);
        upsertAdminTask(task, 'selesai');
        highlightedAdminTask = task.code;
        adminTaskTab = 'selesai';
        generateAdminStatusLink(task, 'selesai');
        renderAdminLinkResult(result);
        showAdminPanel();
      });
      actions.appendChild(doneBtn);

      const cancelBtn = el('button', 'btn-danger-outline', 'Batalkan');
      cancelBtn.type = 'button';
      cancelBtn.addEventListener('click', () => {
        fillAdminForm(task);
        upsertAdminTask(task, 'dibatalkan');
        highlightedAdminTask = task.code;
        adminTaskTab = 'selesai';
        generateAdminStatusLink(task, 'dibatalkan');
        renderAdminLinkResult(result);
        showAdminPanel();
      });
      actions.appendChild(cancelBtn);
    }

    const deleteBtn = el('button', 'btn-danger-outline', 'Hapus');
    deleteBtn.type = 'button';
    deleteBtn.addEventListener('click', () => {
      if (!window.confirm('Hapus ' + task.code + ' dari daftar?')) return;
      adminTasks = adminTasks.filter(item => item.code !== task.code);
      saveAdminTasks();
      if (highlightedAdminTask === task.code) highlightedAdminTask = '';
      renderAdminTaskList(list, belumTab, selesaiTab, result);
      showToast('Pesanan dihapus dari daftar');
    });
    actions.appendChild(deleteBtn);
    card.appendChild(actions);
    list.appendChild(card);
  });
}

function renderAdminLinkResult(result) {
  result.replaceChildren();
  if (!generatedStatusLink) return;

  result.appendChild(el('div', 'admin-link-box', generatedStatusLink));

  const waBtn = el('button', 'btn-wa', 'Kirim via WhatsApp');
  waBtn.type = 'button';
  waBtn.addEventListener('click', () => {
    const label = generatedStatusKind === 'dibatalkan' ? 'DIBATALKAN' : 'SELESAI';
    const message =
      'Kode Pesanan: ' + generatedStatusInvoice + '\n' +
      'ID Game: ' + (generatedStatusGameId || '-') + '\n' +
      'Nominal Harga: ' + (generatedStatusNominal || '-') + '\n' +
      'Status: ' + label + '\n\n' +
      'Klik tautan ini untuk memperbarui riwayat: ' + generatedStatusLink;
    const waTarget = normalizeWaNumber(generatedCustomerWa);
    const url = waTarget
      ? 'https://wa.me/' + waTarget + '?text=' + encodeURIComponent(message)
      : 'https://wa.me/?text=' + encodeURIComponent(message);
    window.open(url, '_blank');
  });
  result.appendChild(waBtn);

  const copyBtn = el('button', 'btn-secondary', 'Salin Tautan');
  copyBtn.type = 'button';
  copyBtn.style.marginTop = '8px';
  copyBtn.addEventListener('click', async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(generatedStatusLink);
      } else {
        const temp = document.createElement('textarea');
        temp.value = generatedStatusLink;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
      }
      showToast('Tautan disalin');
    } catch (e) {
      showToast('Gagal menyalin tautan');
    }
  });
  result.appendChild(copyBtn);
}

function statusTokenMatches(invoice, status, token) {
  const raw = String(invoice || '').trim();
  return simpleStatusHash(raw, status) === token || simpleStatusHash(normalizeOrderCode(raw), status) === token;
}

function cleanStatusQuery() {
  const url = new URL(window.location.href);
  url.searchParams.delete('order');
  url.searchParams.delete('status');
  url.searchParams.delete('t');
  url.searchParams.delete('uid');
  url.searchParams.delete('nominal');
  const next = url.pathname + (url.searchParams.toString() ? '?' + url.searchParams.toString() : '') + url.hash;
  window.history.replaceState({}, '', next);
}

function applyCustomerStatusLink() {
  const params = new URLSearchParams(window.location.search);
  const invoice = (params.get('order') || '').trim();
  const status = (params.get('status') || '').trim().toLowerCase();
  const token = (params.get('t') || '').trim();
  const gameId = (params.get('uid') || '').trim();
  const nominal = (params.get('nominal') || '').trim();
  if (!invoice && !status && !token) return false;
  if (!invoice || !status || !token) {
    showToast('Tautan status tidak lengkap');
    cleanStatusQuery();
    return true;
  }
  if (status !== 'selesai' && status !== 'dibatalkan') {
    showToast('Tautan status tidak valid');
    cleanStatusQuery();
    return true;
  }
  if (!statusTokenMatches(invoice, status, token)) {
    showToast('Tautan status tidak valid');
    cleanStatusQuery();
    return true;
  }

  const order = findOrder(invoice);
  if (!order) {
    pendingMissingOrderInfo = {
      code: normalizeOrderCode(invoice) || invoice,
      gameId,
      nominal,
    };
    showToast('Pesanan tidak ditemukan di perangkat ini. Buka tautan ini di HP yang dipakai saat memesan.');
    showPage('riwayat');
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const riwayatNav = document.querySelector('[data-page="riwayat"]');
    if (riwayatNav) riwayatNav.classList.add('active');
    cleanStatusQuery();
    return true;
  }

  pendingMissingOrderInfo = null;

  if (status === 'selesai') {
    if (order.status !== 'Diproses') {
      showToast(order.status === 'Selesai' ? 'Pesanan ini sudah selesai' : 'Pesanan ini belum bisa ditandai selesai');
      currentHistoryTab = order.status;
    } else {
      order.status = 'Selesai';
      saveHistory();
      currentHistoryTab = 'Selesai';
      showToast('Pesanan ditandai selesai');
    }
  } else {
    if (order.status !== 'Belum Dibayar' && order.status !== 'Diproses') {
      showToast(order.status === 'Dibatalkan' ? 'Pesanan ini sudah dibatalkan' : 'Pesanan ini tidak dapat dibatalkan');
      currentHistoryTab = order.status;
    } else {
      order.status = 'Dibatalkan';
      saveHistory();
      currentHistoryTab = 'Dibatalkan';
      showToast('Pesanan dibatalkan');
    }
  }

  showPage('riwayat');
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const riwayatNav = document.querySelector('[data-page="riwayat"]');
  if (riwayatNav) riwayatNav.classList.add('active');
  cleanStatusQuery();
  return true;
}

function findCatalogProduct(id) {
  const key = String(id || '').trim().toLowerCase();
  if (!key) return null;
  const game = GAMES.find(item => item.id === key);
  if (game) return { product: game, type: 'game' };
  if (key === EWALLET.id) return { product: EWALLET, type: 'ewallet' };
  if (key === PULSA.id) return { product: PULSA, type: 'pulsa' };
  return null;
}

function productShareUrl(product) {
  const id = product && product.id ? String(product.id) : '';
  return id ? STORE_SHARE_URL + '?produk=' + encodeURIComponent(id) : STORE_SHARE_URL;
}

function sharePayload(title, text, url) {
  return { title: title || 'HOUSE TOP UP STORE', text: text || STORE_SHARE_TEXT, url: url || STORE_SHARE_URL };
}

async function shareNativeOrSheet(payload) {
  pendingShare = payload;
  if (navigator.share) {
    try {
      await navigator.share({ title: payload.title, text: payload.text, url: payload.url });
      return;
    } catch (e) {
      if (e && e.name === 'AbortError') return;
    }
  }
  openShareSheet(payload);
}

function shareStore() {
  shareNativeOrSheet(sharePayload('HOUSE TOP UP STORE', STORE_SHARE_TEXT, STORE_SHARE_URL));
}

function shareProduct(product) {
  const name = product && product.name ? product.name : 'Produk';
  shareNativeOrSheet(sharePayload(
    name + ' - HOUSE TOP UP STORE',
    'Top up ' + name + ' di HOUSE TOP UP STORE',
    productShareUrl(product)
  ));
}

function openShareSheet(payload) {
  pendingShare = payload;
  const textEl = document.getElementById('share-sheet-text');
  if (textEl) textEl.textContent = payload.text + ' ' + payload.url;
  const combined = encodeURIComponent(payload.text + ' ' + payload.url);
  const encodedUrl = encodeURIComponent(payload.url);
  const encodedText = encodeURIComponent(payload.text);
  const wa = document.getElementById('share-wa');
  const fb = document.getElementById('share-fb');
  const tg = document.getElementById('share-tg');
  const x = document.getElementById('share-x');
  if (wa) wa.href = 'https://wa.me/?text=' + combined;
  if (fb) fb.href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodedUrl;
  if (tg) tg.href = 'https://t.me/share/url?url=' + encodedUrl + '&text=' + encodedText;
  if (x) x.href = 'https://twitter.com/intent/tweet?text=' + encodedText + '&url=' + encodedUrl;
  openModal('modal-share');
}

async function copyShareLink() {
  const url = pendingShare && pendingShare.url ? pendingShare.url : STORE_SHARE_URL;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(url);
    } else {
      const temp = document.createElement('textarea');
      temp.value = url;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      temp.remove();
    }
    showToast('Tautan disalin');
  } catch (e) {
    showToast('Gagal menyalin tautan');
  }
}

function openProductFromQuery() {
  const produk = new URLSearchParams(window.location.search).get('produk');
  const found = findCatalogProduct(produk);
  if (found) openProduct(found.product, found.type);
}

function setHeaderBackVisible(visible) {
  const btn = document.getElementById('btn-header-back');
  if (btn) btn.classList.toggle('hidden', !visible);
}

function currentEwalletRoute() {
  const hash = String(window.location.hash || '').replace(/^#/, '').toLowerCase();
  const pageParam = String(new URLSearchParams(window.location.search).get('page') || '').toLowerCase();
  return hash === 'ewallet' || pageParam === 'ewallet';
}

function ewalletRouteUrl() {
  const url = new URL(window.location.href);
  url.searchParams.delete('page');
  url.hash = 'ewallet';
  return url.pathname + url.search + url.hash;
}

function clearEwalletRoute() {
  if (!currentEwalletRoute() && !(window.history.state && window.history.state.page === 'ewallet')) return;
  const url = new URL(window.location.href);
  url.searchParams.delete('page');
  url.hash = '';
  window.history.replaceState({}, '', url.pathname + url.search);
}

function navigateToEwalletPage() {
  if (!currentEwalletRoute()) {
    window.history.pushState({ page: 'ewallet' }, '', ewalletRouteUrl());
  }
  showPage('ewallet');
}

function goBackFromEwalletPage() {
  if (window.history.state && window.history.state.page === 'ewallet') {
    window.history.back();
    return;
  }
  clearEwalletRoute();
  showPage('beranda');
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const homeNav = document.querySelector('[data-page="beranda"]');
  if (homeNav) homeNav.classList.add('active');
}

function renderEwalletPage(container) {
  container.replaceChildren();
  const title = el('h3', 'ewallet-page-title');
  const titleIcon = document.createElement('i');
  titleIcon.className = 'fas fa-wallet';
  title.appendChild(titleIcon);
  title.appendChild(document.createTextNode(' E-Wallet'));
  container.appendChild(title);
  container.appendChild(el('p', 'ewallet-page-sub', 'Pilih e-wallet untuk top up saldo'));

  const list = el('div', 'ewallet-provider-list');
  (EWALLET.providers || []).forEach(name => {
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'ewallet-provider-row';
    row.dataset.provider = name;

    const icon = el('div', 'ewallet-provider-icon');
    fillAppIcon(icon, PROVIDER_ICONS[name] || '', name, name.charAt(0));

    const info = el('div', 'ewallet-provider-info');
    info.appendChild(el('h4', '', name));
    info.appendChild(el('p', '', 'Top Up Saldo ' + name));

    const arrow = document.createElement('i');
    arrow.className = 'fas fa-chevron-right';

    row.appendChild(icon);
    row.appendChild(info);
    row.appendChild(arrow);
    row.addEventListener('click', () => selectEwalletProvider(name));
    list.appendChild(row);
  });
  container.appendChild(list);

  const checkout = el('div', 'ewallet-checkout hidden');
  checkout.id = 'ewallet-checkout';
  container.appendChild(checkout);
}

function selectEwalletProvider(name) {
  const list = document.querySelector('.ewallet-provider-list');
  const checkout = document.getElementById('ewallet-checkout');
  if (!list || !checkout) return;

  list.querySelectorAll('.ewallet-provider-row').forEach(row => {
    row.classList.toggle('selected', row.dataset.provider === name);
  });

  const phoneInput = document.getElementById('user-id-input');
  const preservePhone = phoneInput ? phoneInput.value : '';
  const qrisSection = document.getElementById('qris-section');
  const qrisVisible = qrisSection && qrisSection.style.display !== 'none';
  const providerField = document.getElementById('provider-select');
  const formReady = checkout.dataset.ready === '1' && providerField && !qrisVisible;

  if (formReady) {
    providerField.value = name;
    const title = checkout.querySelector('.product-header h3');
    if (title) title.textContent = name;
    const icon = checkout.querySelector('.product-icon');
    if (icon) fillAppIcon(icon, PROVIDER_ICONS[name] || '', name, name.charAt(0));
  } else {
    checkout.classList.remove('hidden');
    checkout.dataset.ready = '1';
    renderCheckoutForm(checkout, EWALLET, 'ewallet', {
      provider: name,
      inline: true,
      preservePhone: preservePhone,
    });
  }

  checkout.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function applyRouteFromLocation() {
  if (currentEwalletRoute()) {
    showPage('ewallet');
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const homeNav = document.querySelector('[data-page="beranda"]');
    if (homeNav) homeNav.classList.add('active');
    return true;
  }
  return false;
}

function showPage(page) {
  // Hide main content sections for non-home
  const mainSections = document.querySelectorAll('.banner, .hero-banner, .saldo-section, .category-menu, .promo-text, .promo-box, .produk-harian, .game-section, .bottom-promo, .home-features, .home-about, .home-footer');
  const existingPage = document.getElementById('dynamic-page');

  if (existingPage) existingPage.remove();

  if (page === 'beranda') {
    mainSections.forEach(s => s.classList.remove('hidden'));
    setHeaderBackVisible(false);
    return;
  }

  mainSections.forEach(s => s.classList.add('hidden'));
  setHeaderBackVisible(page === 'ewallet');

  const container = document.createElement('div');
  container.id = 'dynamic-page';
  container.className = 'page-content active';

  if (page === 'ewallet') {
    document.querySelector('.header').after(container);
    renderEwalletPage(container);
  } else if (page === 'cari') {
    document.querySelector('.header').after(container);
    renderSearchPage(container);
  } else if (page === 'riwayat') {
    document.querySelector('.header').after(container);
    renderRiwayatPage(container);
  } else if (page === 'akun') {
    if (!user) {
      container.innerHTML = `
        <div class="empty-state">
          <i class="fas fa-user-circle"></i>
          <p>Silakan masuk untuk melihat akun</p>
          <button class="btn-primary" style="margin-top:16px;width:auto;padding:10px 24px" id="btn-login-akun">Masuk / Daftar</button>
        </div>
      `;
      document.querySelector('.header').after(container);
      document.getElementById('btn-login-akun').addEventListener('click', () => openModal('modal-login'));
      appendBantuanCsMenu(container);
      appendAdminAccountControls(container);
      return;
    }

    container.innerHTML = `
      <div class="akun-card">
        <div class="akun-avatar" id="akun-avatar"></div>
        <h3 id="akun-nama"></h3>
        <p id="akun-wa" style="color:var(--text-light);font-size:13px"></p>
      </div>
      <div class="akun-menu">
        <div class="akun-menu-item" id="akun-cashback"><i class="fas fa-coins"></i> <span></span></div>
        <div class="akun-menu-item" id="akun-riwayat"><i class="fas fa-history"></i> Riwayat Transaksi</div>
        <div class="akun-menu-item logout" id="btn-logout"><i class="fas fa-sign-out-alt"></i> Keluar</div>
      </div>
    `;
    document.querySelector('.header').after(container);
    appendBantuanCsMenu(container);
    appendAdminAccountControls(container);
    const nama = user.nama ? String(user.nama) : '';
    document.getElementById('akun-avatar').textContent = nama ? nama.charAt(0).toUpperCase() : '?';
    document.getElementById('akun-nama').textContent = nama;
    document.getElementById('akun-wa').textContent = user.wa ? String(user.wa) : '';
    document.querySelector('#akun-cashback span').textContent = 'Saldo Cashback: ' + formatRupiah(user.cashback || 0);
    document.getElementById('akun-riwayat').addEventListener('click', () => {
      showPage('riwayat');
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      document.querySelector('[data-page="riwayat"]').classList.add('active');
    });
    document.getElementById('btn-logout').addEventListener('click', () => {
      user = null;
      localStorage.removeItem('rumah_topup_user');
      updateUserUI();
      showToast('Berhasil keluar');
      showPage('beranda');
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      document.querySelector('[data-page="beranda"]').classList.add('active');
    });
  }
}

function initHeroCarousel() {
  const root = document.getElementById('hero-carousel');
  const track = document.getElementById('hero-track');
  const dotsWrap = document.getElementById('hero-dots');
  if (!root || !track || !dotsWrap) return;

  const slides = Array.from(track.querySelectorAll('.hero-slide'));
  if (slides.length < 2) return;

  let index = 0;
  let timer = null;
  let startX = 0;
  let deltaX = 0;
  let touching = false;

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'hero-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'Geser ' + (i + 1));
    dot.addEventListener('click', () => {
      goTo(i);
      restart();
    });
    dotsWrap.appendChild(dot);
  });

  function render() {
    track.style.transform = 'translateX(' + (-index * 100) + '%)';
    dotsWrap.querySelectorAll('.hero-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
  }

  function goTo(next) {
    index = (next + slides.length) % slides.length;
    render();
  }

  function stop() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function start() {
    stop();
    timer = setInterval(() => goTo(index + 1), 4000);
  }

  function restart() {
    if (!touching) start();
  }

  root.addEventListener('touchstart', (e) => {
    touching = true;
    stop();
    startX = e.changedTouches[0].clientX;
    deltaX = 0;
  }, { passive: true });

  root.addEventListener('touchmove', (e) => {
    deltaX = e.changedTouches[0].clientX - startX;
  }, { passive: true });

  root.addEventListener('touchend', () => {
    if (Math.abs(deltaX) > 40) {
      goTo(deltaX < 0 ? index + 1 : index - 1);
    }
    touching = false;
    deltaX = 0;
    start();
  });

  root.addEventListener('touchcancel', () => {
    touching = false;
    deltaX = 0;
    start();
  });

  root.querySelectorAll('.hero-cta').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (btn.dataset.heroAction === 'akun') {
        openHeroAkun();
      } else {
        scrollHeroToGames();
      }
    });
  });

  render();
  start();
}

function scrollHeroToGames() {
  showPage('beranda');
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const homeNav = document.querySelector('[data-page="beranda"]');
  if (homeNav) homeNav.classList.add('active');
  const games = document.querySelector('.game-section');
  if (games) games.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function openHeroAkun() {
  if (user) {
    showPage('akun');
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const akunNav = document.querySelector('[data-page="akun"]');
    if (akunNav) akunNav.classList.add('active');
    return;
  }
  openModal('modal-login');
}

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
  // Load saved data
  try {
    user = JSON.parse(localStorage.getItem('rumah_topup_user'));
    const storedHistory = JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
    history = Array.isArray(storedHistory) ? storedHistory.map(normalizeOrder).filter(Boolean) : [];
    saveHistory();
  } catch (e) {
    user = null;
    history = [];
  }
  initHeroCarousel();
  loadAdminSession();
  loadAdminTasks();
  updateUserUI();
  fetchUserCount();

  // Game cards on homepage (static)
  document.querySelectorAll('.game-section .game-card').forEach(card => {
    card.addEventListener('click', () => {
      const game = GAMES.find(g => g.id === card.dataset.id);
      if (game) openProduct(game, 'game');
    });
  });

  // Login button
  document.getElementById('btn-login').addEventListener('click', () => {
    if (user) {
      showPage('akun');
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      document.querySelector('[data-page="akun"]').classList.add('active');
    } else {
      openModal('modal-login');
    }
  });

  // Modal close buttons
  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => closeAllModals());
  });

  // Click outside modal
  document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeAllModals();
    });
  });

  // Login form
  document.getElementById('form-login').addEventListener('submit', async (e) => {
    e.preventDefault();
    const input = document.getElementById('login-input').value.trim();
    const pass = document.getElementById('login-pass').value;

    if (!input || !pass) {
      showToast('Isi semua kolom');
      return;
    }

    const account = findAccount(input);
    const passHash = await hashPassword(pass);
    if (!account || account.passHash !== passHash) {
      showToast('Email, nomor WA, atau sandi salah');
      return;
    }

    user = sessionFromAccount(account);
    localStorage.setItem('rumah_topup_user', JSON.stringify(user));
    updateUserUI();
    closeModal('modal-login');
    showToast('Berhasil masuk! Selamat datang 👋');
    refreshCheckoutMembership();
  });

  // Register form
  document.getElementById('form-register').addEventListener('submit', async (e) => {
    e.preventDefault();
    const nama = document.getElementById('reg-nama').value.trim();
    const wa = document.getElementById('reg-wa').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const pass = document.getElementById('reg-pass').value;
    const confirm = document.getElementById('reg-pass-confirm').value;
    showRegisterError('');

    if (!nama || !wa || !email || !pass || !confirm) {
      showRegisterError('Isi semua kolom');
      return;
    }
    if (!isValidWaNumber(wa)) {
      showRegisterError('Nomor WA tidak valid');
      return;
    }
    if (!isValidEmail(email)) {
      showRegisterError('Format email tidak valid');
      return;
    }
    if (pass.length < 6) {
      showRegisterError('Sandi minimal 6 karakter');
      return;
    }
    if (pass !== confirm) {
      showRegisterError('Konfirmasi sandi tidak sama');
      return;
    }

    const accounts = loadAccounts();
    if (accounts.some(account => String(account.email || '').toLowerCase() === email.toLowerCase())) {
      showRegisterError('Email sudah terdaftar');
      return;
    }
    if (accounts.some(account => sameWa(account.wa, wa))) {
      showRegisterError('Nomor WA sudah terdaftar');
      return;
    }

    const account = {
      nama,
      wa,
      email,
      passHash: await hashPassword(pass),
      cashback: 0,
    };
    accounts.push(account);
    saveAccounts(accounts);
    user = sessionFromAccount(account);
    localStorage.setItem('rumah_topup_user', JSON.stringify(user));
    updateUserUI();
    closeModal('modal-register');
    showToast('Pendaftaran berhasil! Selamat datang 🎉');
    refreshCheckoutMembership();
  });

  // Switch login/register
  document.getElementById('link-register').addEventListener('click', (e) => {
    e.preventDefault();
    closeModal('modal-login');
    showRegisterError('');
    openModal('modal-register');
  });
  document.getElementById('link-login').addEventListener('click', (e) => {
    e.preventDefault();
    closeModal('modal-register');
    openModal('modal-login');
  });

  // Success close
  document.getElementById('btn-close-success').addEventListener('click', () => {
    closeModal('modal-success');
  });

  document.getElementById('btn-confirm-cancel').addEventListener('click', () => {
    if (!cancelOrderId) return;
    const updated = markOrderCancelled(cancelOrderId);
    cancelOrderId = null;
    closeModal('modal-cancel-confirm');
    closeModal('modal-order-detail');
    if (!updated) {
      showToast('Pesanan tidak dapat dibatalkan');
      return;
    }
    showToast('Pesanan dibatalkan');
    currentHistoryTab = 'Dibatalkan';
    refreshRiwayatIfVisible();
  });

  document.getElementById('btn-abort-cancel').addEventListener('click', () => {
    cancelOrderId = null;
    closeModal('modal-cancel-confirm');
  });

  const adminForm = document.getElementById('form-admin-login');
  if (adminForm) {
    adminForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const username = document.getElementById('admin-user').value.trim();
      const password = document.getElementById('admin-pass').value;
      const account = findAdminAccount(username, password);
      if (!account) {
        showToast('Nama pengguna atau kata sandi admin salah');
        return;
      }
      setAdminSession(account.username);
      closeModal('modal-admin-login');
      showToast('Berhasil masuk sebagai admin');
      showAdminPanel();
    });
  }

  // Category buttons
  document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.category;
      if (cat === 'ewallet') navigateToEwalletPage();
      else if (cat === 'pulsa') openProduct(PULSA, 'pulsa');
      else if (cat === 'jual-beli-akun') {
        showToast('Segera Hadir: fitur Jual Beli Akun segera hadir');
      }
    });
  });

  // Produk harian cards
  document.querySelectorAll('.produk-card').forEach(card => {
    card.addEventListener('click', () => {
      const cat = card.dataset.category;
      if (cat === 'ewallet') navigateToEwalletPage();
      else if (cat === 'pulsa') openProduct(PULSA, 'pulsa');
    });
  });

  const headerBackBtn = document.getElementById('btn-header-back');
  if (headerBackBtn) {
    headerBackBtn.addEventListener('click', () => goBackFromEwalletPage());
  }

  window.addEventListener('popstate', () => {
    closeAllModals();
    if (currentEwalletRoute()) {
      showPage('ewallet');
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      const homeNav = document.querySelector('[data-page="beranda"]');
      if (homeNav) homeNav.classList.add('active');
      return;
    }
    showPage('beranda');
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const homeNav = document.querySelector('[data-page="beranda"]');
    if (homeNav) homeNav.classList.add('active');
  });

  // Bottom nav
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      item.classList.add('active');
      if (item.dataset.page !== 'ewallet') clearEwalletRoute();
      showPage(item.dataset.page);
    });
  });

  const supportFeature = document.getElementById('feature-support');
  if (supportFeature) {
    supportFeature.addEventListener('click', () => openHubungiCsWhatsApp());
  }
  const footerCs = document.getElementById('footer-hubungi-cs');
  if (footerCs) {
    footerCs.addEventListener('click', () => openHubungiCsWhatsApp());
  }
  updateCsStatusBadge();
  setInterval(updateCsStatusBadge, 60000);

  const shareStoreBtn = document.getElementById('btn-share-store');
  if (shareStoreBtn) {
    shareStoreBtn.addEventListener('click', () => shareStore());
  }
  const copyShareBtn = document.getElementById('btn-copy-share');
  if (copyShareBtn) {
    copyShareBtn.addEventListener('click', () => copyShareLink());
  }

  const handledStatusLink = applyCustomerStatusLink();
  if (!handledStatusLink && new URLSearchParams(window.location.search).get('admin') === '1') {
    if (adminLoggedIn) showAdminPanel();
    else openModal('modal-admin-login');
  } else if (!handledStatusLink) {
    applyRouteFromLocation();
    openProductFromQuery();
  }
});
