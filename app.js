// ===== Data =====
const GAMES = [
  { id: 'mlbb', name: 'Mobile Legends', short: 'MLBB', icon: '⚔️', class: 'mlbb', denoms: [
    { id: 'ml-86', name: '86 Diamonds', price: 20000, old: 22000 },
    { id: 'ml-172', name: '172 Diamonds', price: 40000, old: 44000 },
    { id: 'ml-257', name: '257 Diamonds', price: 58000, old: 65000 },
    { id: 'ml-344', name: '344 Diamonds', price: 78000, old: 86000 },
    { id: 'ml-429', name: '429 Diamonds', price: 95000, old: 105000 },
    { id: 'ml-514', name: '514 Diamonds', price: 115000, old: 128000 },
    { id: 'ml-706', name: '706 Diamonds', price: 155000, old: 172000 },
    { id: 'ml-1050', name: '1050 Diamonds', price: 230000, old: 255000 },
  ]},
  { id: 'ff', name: 'Free Fire', short: 'FF', icon: '🔥', class: 'ff', denoms: [
    { id: 'ff-70', name: '70 Diamonds', price: 10000, old: 12000 },
    { id: 'ff-140', name: '140 Diamonds', price: 20000, old: 23000 },
    { id: 'ff-355', name: '355 Diamonds', price: 48000, old: 55000 },
    { id: 'ff-720', name: '720 Diamonds', price: 95000, old: 110000 },
    { id: 'ff-1450', name: '1450 Diamonds', price: 190000, old: 215000 },
    { id: 'ff-2180', name: '2180 Diamonds', price: 280000, old: 320000 },
  ]},
  { id: 'pubg', name: 'PUBG Mobile', short: 'PUBG', icon: '🎯', class: 'pubg', denoms: [
    { id: 'pubg-60', name: '60 UC', price: 15000, old: 17000 },
    { id: 'pubg-325', name: '325 UC', price: 70000, old: 80000 },
    { id: 'pubg-660', name: '660 UC', price: 140000, old: 155000 },
    { id: 'pubg-1800', name: '1800 UC', price: 370000, old: 410000 },
  ]},
  { id: 'genshin', name: 'Genshin Impact', short: 'Genshin', icon: '🌟', class: 'genshin', denoms: [
    { id: 'gi-60', name: '60 Genesis Crystal', price: 16000, old: 18000 },
    { id: 'gi-300', name: '300 Genesis Crystal', price: 79000, old: 89000 },
    { id: 'gi-980', name: '980 Genesis Crystal', price: 249000, old: 279000 },
    { id: 'gi-1980', name: '1980 Genesis Crystal', price: 479000, old: 529000 },
  ]},
  { id: 'valorant', name: 'Valorant', short: 'Valorant', icon: '🔫', class: 'valorant', denoms: [
    { id: 'val-125', name: '125 Points', price: 15000, old: 17000 },
    { id: 'val-420', name: '420 Points', price: 50000, old: 55000 },
    { id: 'val-700', name: '700 Points', price: 80000, old: 90000 },
    { id: 'val-1375', name: '1375 Points', price: 150000, old: 170000 },
  ]},
  { id: 'codm', name: 'Call of Duty Mobile', short: 'CODM', icon: '💣', class: 'codm', denoms: [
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

const TOKEN = {
  id: 'token',
  name: 'Token PLN',
  icon: '⚡',
  class: 'token',
  denoms: [
    { id: 't-20', name: 'Rp20.000', price: 20500 },
    { id: 't-50', name: 'Rp50.000', price: 50500 },
    { id: 't-100', name: 'Rp100.000', price: 100500 },
    { id: 't-200', name: 'Rp200.000', price: 200500 },
    { id: 't-500', name: 'Rp500.000', price: 500500 },
  ]
};

const PAYMENTS = ['DANA', 'OVO', 'GoPay', 'QRIS', 'Transfer Bank', 'ShopeePay'];

// ===== State =====
let user = null;
let history = [];
let selectedDenom = null;
let selectedPay = null;
let currentProduct = null;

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

// ===== Render Games =====
function renderGames() {
  const grid = document.getElementById('game-grid');
  grid.innerHTML = GAMES.map(g => `
    <div class="game-card" data-id="${g.id}">
      <div class="game-img ${g.class}">${g.icon}</div>
      <div class="game-info">
        <h4>${g.short}</h4>
        <p>${g.name}</p>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('.game-card').forEach(card => {
    card.addEventListener('click', () => {
      const game = GAMES.find(g => g.id === card.dataset.id);
      openProduct(game, 'game');
    });
  });
}

// ===== Open Product Modal =====
function openProduct(product, type) {
  currentProduct = { ...product, type };
  selectedDenom = null;
  selectedPay = null;

  const isGame = type === 'game';  const needsProvider = type === 'ewallet' || type === 'pulsa';
  const needsId = type === 'game' || type === 'token' || type === 'ewallet' || type === 'pulsa';

  let html = `
    <div class="product-header">
      <div class="product-icon" style="background: linear-gradient(135deg, #1e88e5, #42a5f5)">
        ${product.icon || '🎮'}
      </div>
      <div>
        <h3>${product.name}</h3>
        <p>${isGame ? 'Top Up Diamonds / UC / Points' : type === 'token' ? 'Token Listrik PLN' : 'Top Up Saldo'}</p>
      </div>
    </div>
  `;

  if (needsProvider && product.providers) {
    html += `
      <div class="form-group">
        <label>Pilih Provider</label>
        <select id="provider-select">
          ${product.providers.map(p => `<option value="${p}">${p}</option>`).join('')}
        </select>
      </div>
    `;
  }

  if (needsId) {
    const label = type === 'game' ? 'User ID / Player ID' :
                  type === 'token' ? 'Nomor Meter / ID Pelanggan' :
                  'Nomor HP / Akun';
    const placeholder = type === 'game' ? 'Contoh: 123456789 (1234)' :
                        type === 'token' ? 'Contoh: 12345678901' :
                        '08xxxxxxxxxx';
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

    <div class="payment-methods">
      <h4>Metode Pembayaran</h4>
      <div class="pay-options" id="pay-options">
        ${PAYMENTS.map(p => `<div class="pay-option" data-pay="${p}">${p}</div>`).join('')}
      </div>
    </div>

    <div class="order-summary" id="order-summary" style="display:none">
      <div class="row"><span>Produk</span><span id="sum-produk">-</span></div>
      <div class="row"><span>Harga</span><span id="sum-harga">-</span></div>
      <div class="row"><span>Biaya Admin</span><span>Rp0</span></div>
      <div class="row total"><span>Total Bayar</span><span id="sum-total">-</span></div>
    </div>

    <button class="btn-primary" id="btn-order" disabled>Pesan Sekarang</button>
  `;

  document.getElementById('product-detail').innerHTML = html;
  openModal('modal-product');

  // Events
  document.querySelectorAll('.denom-item').forEach(el => {
    el.addEventListener('click', () => {
      document.querySelectorAll('.denom-item').forEach(e => e.classList.remove('selected'));
      el.classList.add('selected');
      selectedDenom = product.denoms.find(d => d.id === el.dataset.id);
      updateSummary();
    });
  });

  document.querySelectorAll('.pay-option').forEach(el => {
    el.addEventListener('click', () => {
      document.querySelectorAll('.pay-option').forEach(e => e.classList.remove('selected'));
      el.classList.add('selected');
      selectedPay = el.dataset.pay;
      updateSummary();
    });
  });

  document.getElementById('btn-order').addEventListener('click', placeOrder);
}

function updateSummary() {
  const summary = document.getElementById('order-summary');
  const btn = document.getElementById('btn-order');
  if (selectedDenom) {
    summary.style.display = 'block';
    document.getElementById('sum-produk').textContent = selectedDenom.name;
    document.getElementById('sum-harga').textContent = formatRupiah(selectedDenom.price);
    document.getElementById('sum-total').textContent = formatRupiah(selectedDenom.price);
    btn.disabled = !selectedPay;
  }
}

function placeOrder() {
  if (!selectedDenom || !selectedPay) {
    showToast('Pilih nominal dan metode pembayaran');
    return;
  }

  const userIdInput = document.getElementById('user-id-input');
  const userId = userIdInput ? userIdInput.value.trim() : '';

  if (userIdInput && !userId) {
    showToast('Harap isi User ID / Nomor terlebih dahulu');
    return;
  }

  if (!user) {
    showToast('Silakan masuk terlebih dahulu');
    closeModal('modal-product');
    openModal('modal-login');
    return;
  }

  // Simulate processing
  const btn = document.getElementById('btn-order');
  btn.disabled = true;
  btn.textContent = 'Memproses...';

  setTimeout(() => {
    const order = {
      id: 'INV' + Date.now().toString().slice(-8),
      product: currentProduct.name,
      denom: selectedDenom.name,
      price: selectedDenom.price,
      payment: selectedPay,
      userId: userId || '-',
      status: 'Sukses',
      date: new Date().toLocaleString('id-ID'),
    };

    history.unshift(order);
    localStorage.setItem('rumah_topup_history', JSON.stringify(history));

    // Update saldo cashback (fake 1%)
    if (user) {
      user.cashback = (user.cashback || 0) + Math.floor(selectedDenom.price * 0.01);
      localStorage.setItem('rumah_topup_user', JSON.stringify(user));
      updateUserUI();
    }

    closeModal('modal-product');

    // Show success
    document.getElementById('success-msg').textContent = `${currentProduct.name} - ${selectedDenom.name} berhasil diproses!`;
    document.getElementById('order-info').innerHTML = `
      <div class="row"><span>No. Invoice</span><span>${order.id}</span></div>
      <div class="row"><span>Produk</span><span>${order.product}</span></div>
      <div class="row"><span>Nominal</span><span>${order.denom}</span></div>
      <div class="row"><span>Total</span><span>${formatRupiah(order.price)}</span></div>
      <div class="row"><span>Pembayaran</span><span>${order.payment}</span></div>
      <div class="row"><span>Status</span><span style="color:#16a34a;font-weight:600">Sukses</span></div>
    `;
    openModal('modal-success');
  }, 1500);
}

// ===== Auth =====
function updateUserUI() {
  if (user) {
    document.getElementById('saldo-cashback').textContent = formatRupiah(user.cashback || 0);
    document.getElementById('saldo-reseller').textContent = formatRupiah(user.reseller || 0);
    document.querySelector('.saldo-header').textContent = formatRupiah(user.cashback || 0);
    document.getElementById('btn-login').innerHTML = `<i class="fas fa-user"></i><span>${user.nama.split(' ')[0]}</span>`;
  } else {
    document.getElementById('saldo-cashback').textContent = 'Rp0';
    document.getElementById('saldo-reseller').textContent = 'Rp0';
    document.querySelector('.saldo-header').textContent = 'Rp0';
    document.getElementById('btn-login').innerHTML = `<i class="fas fa-sign-in-alt"></i><span>Masuk</span>`;
  }
}

// ===== Pages =====
function showPage(page) {
  // Hide main content sections for non-home
  const mainSections = document.querySelectorAll('.banner, .saldo-section, .category-menu, .promo-text, .produk-harian, .game-section');
  const existingPage = document.getElementById('dynamic-page');

  if (existingPage) existingPage.remove();

  if (page === 'beranda') {
    mainSections.forEach(s => s.classList.remove('hidden'));
    return;
  }

  mainSections.forEach(s => s.classList.add('hidden'));

  const container = document.createElement('div');
  container.id = 'dynamic-page';
  container.className = 'page-content active';

  if (page === 'game') {
    container.innerHTML = `
      <h3 style="margin-bottom:16px"><i class="fas fa-gamepad"></i> Semua Game</h3>
      <div class="game-grid" id="all-games"></div>
    `;
    document.querySelector('.header').after(container);
    document.getElementById('all-games').innerHTML = GAMES.map(g => `
      <div class="game-card" data-id="${g.id}">
        <div class="game-img ${g.class}">${g.icon}</div>
        <div class="game-info">
          <h4>${g.short}</h4>
          <p>${g.name}</p>
        </div>
      </div>
    `).join('');
    document.querySelectorAll('#all-games .game-card').forEach(card => {
      card.addEventListener('click', () => {
        const game = GAMES.find(g => g.id === card.dataset.id);
        openProduct(game, 'game');
      });
    });
  } else if (page === 'riwayat') {
    if (!user) {
      container.innerHTML = `
        <div class="empty-state">
          <i class="fas fa-shopping-cart"></i>
          <p>Silakan masuk untuk melihat riwayat transaksi</p>
          <button class="btn-primary" style="margin-top:16px;width:auto;padding:10px 24px" id="btn-login-riwayat">Masuk</button>
        </div>
      `;
      document.querySelector('.header').after(container);
      document.getElementById('btn-login-riwayat').addEventListener('click', () => openModal('modal-login'));
      return;
    }

    if (history.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <i class="fas fa-receipt"></i>
          <p>Belum ada transaksi</p>
        </div>
      `;
    } else {
      container.innerHTML = `
        <h3 style="margin-bottom:16px"><i class="fas fa-receipt"></i> Riwayat Transaksi</h3>
        ${history.map(h => `
          <div class="history-item">
            <div class="top">
              <span class="name">${h.product} - ${h.denom}</span>
              <span class="status">${h.status}</span>
            </div>
            <div class="detail">${h.id} • ${formatRupiah(h.price)} • ${h.date}</div>
          </div>
        `).join('')}
      `;
    }
    document.querySelector('.header').after(container);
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
      return;
    }

    container.innerHTML = `
      <div class="akun-card">
        <div class="akun-avatar">${user.nama.charAt(0).toUpperCase()}</div>
        <h3>${user.nama}</h3>
        <p style="color:var(--text-light);font-size:13px">${user.wa}</p>
      </div>
      <div class="akun-menu">
        <div class="akun-menu-item"><i class="fas fa-coins"></i> Saldo Cashback: ${formatRupiah(user.cashback || 0)}</div>
        <div class="akun-menu-item"><i class="fas fa-wallet"></i> Saldo Reseller: ${formatRupiah(user.reseller || 0)}</div>
        <div class="akun-menu-item"><i class="fas fa-history"></i> Riwayat Transaksi</div>
        <div class="akun-menu-item"><i class="fas fa-headset"></i> Bantuan & CS</div>
        <div class="akun-menu-item logout" id="btn-logout"><i class="fas fa-sign-out-alt"></i> Keluar</div>
      </div>
    `;
    document.querySelector('.header').after(container);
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

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
  // Load saved data
  try {
    user = JSON.parse(localStorage.getItem('rumah_topup_user'));
    history = JSON.parse(localStorage.getItem('rumah_topup_history')) || [];
  } catch (e) {
    user = null;
    history = [];
  }
  updateUserUI();
  renderGames();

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
  document.getElementById('form-login').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('login-input').value.trim();
    const pass = document.getElementById('login-pass').value;

    if (!input || !pass) {
      showToast('Isi semua field');
      return;
    }

    // Demo login - accept any
    user = {
      nama: input.includes('@') ? input.split('@')[0] : 'Pengguna',
      wa: input,
      cashback: 0,
      reseller: 0,
    };
    localStorage.setItem('rumah_topup_user', JSON.stringify(user));
    updateUserUI();
    closeModal('modal-login');
    showToast('Berhasil masuk! Selamat datang 👋');
  });

  // Register form
  document.getElementById('form-register').addEventListener('submit', (e) => {
    e.preventDefault();
    const nama = document.getElementById('reg-nama').value.trim();
    const wa = document.getElementById('reg-wa').value.trim();
    const pass = document.getElementById('reg-pass').value;

    if (!nama || !wa || pass.length < 6) {
      showToast('Isi semua field dengan benar (password min 6 karakter)');
      return;
    }

    user = { nama, wa, cashback: 0, reseller: 0 };
    localStorage.setItem('rumah_topup_user', JSON.stringify(user));
    updateUserUI();
    closeModal('modal-register');
    showToast('Pendaftaran berhasil! Selamat datang 🎉');
  });

  // Switch login/register
  document.getElementById('link-register').addEventListener('click', (e) => {
    e.preventDefault();
    closeModal('modal-login');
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

  // Category buttons
  document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.category;
      if (cat === 'ewallet') openProduct(EWALLET, 'ewallet');
      else if (cat === 'pulsa') openProduct(PULSA, 'pulsa');
      else if (cat === 'game') {
        showPage('game');
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        document.querySelector('[data-page="game"]').classList.add('active');
      } else if (cat === 'aplikasi') {
        showToast('Fitur Aplikasi segera hadir!');
      }
    });
  });

  // Produk harian cards
  document.querySelectorAll('.produk-card').forEach(card => {
    card.addEventListener('click', () => {
      const cat = card.dataset.category;
      if (cat === 'ewallet') openProduct(EWALLET, 'ewallet');
      else if (cat === 'pulsa') openProduct(PULSA, 'pulsa');
      else if (cat === 'token') openProduct(TOKEN, 'token');
    });
  });

  // Bottom nav
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      item.classList.add('active');
      showPage(item.dataset.page);
    });
  });

  // Close download banner
  document.querySelector('.close-download').addEventListener('click', () => {
    document.querySelector('.download-banner').style.display = 'none';
  });

  document.querySelector('.btn-unduh').addEventListener('click', () => {
    showToast('Link download akan segera tersedia!');
  });
});
