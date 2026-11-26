/**
 * ADMIN PANEL MANTIQI (ADMIN.JS)
 * Parolli himoya, buyurtmalarni ko'rish/holatini o'zgartirish va mahsulotlar CRUD
 */

document.addEventListener('DOMContentLoaded', () => {
  initAdmin();
});

function initAdmin() {
  const loginSection = document.getElementById('adminLoginSection');
  const dashboardSection = document.getElementById('adminDashboardSection');
  const loginForm = document.getElementById('adminLoginForm');
  const logoutBtn = document.getElementById('adminLogoutBtn');

  // Kirish holatini tekshirish
  if (isAdminLoggedIn()) {
    showDashboard();
  } else {
    showLogin();
  }

  // Kirish formasi
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const pin = document.getElementById('adminPinInput').value.trim();
      if (loginAdmin(pin)) {
        showDashboard();
        showToast('Admin panelga xush kelibsiz!');
      } else {
        const errorEl = document.getElementById('loginErrorMsg');
        if (errorEl) {
          errorEl.textContent = 'Noto\'g\'ri parol! (Standart parol: 1234)';
          errorEl.style.display = 'block';
        }
      }
    });
  }

  // Chiqish
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      logoutAdmin();
      showLogin();
      showToast('Tizimdan chiqildi');
    });
  }

  // Tablar almashinuvi
  setupAdminTabs();

  // Mahsulot qo'shish formasi
  setupAddProductForm();

  // Telegram bot test tugmasi
  setupTelegramTest();
}

function setupTelegramTest() {
  const testBtn = document.getElementById('testTelegramBtn');
  if (!testBtn) return;

  testBtn.addEventListener('click', async () => {
    testBtn.disabled = true;
    testBtn.textContent = 'Yuborilmoqda...';

    const token = '9173940461:AAGQebusNvxJQsYv6jYOdQLRsC-PEMt4uEg';
    const chatId = '5873664151';

    let success = false;
    let lastError = '';

    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: '🔔 <b>MARJON Atelier:</b> Telegram bot muvaffaqiyatli ishlamoqda!\n\nDo\'kondagi barcha yangi buyurtmalar ushbu bot orqali sizga yuboriladi.',
            parse_mode: 'HTML'
          })
        });

        const data = await res.json();
        if (data.ok) {
          success = true;
          break;
        } else {
          lastError = data.description || 'Noma\'lum xatolik';
        }
      } catch (err) {
        lastError = err.message || 'Aloqa xatosi';
      }
      await new Promise(r => setTimeout(r, 1000));
    }

    testBtn.disabled = false;
    testBtn.textContent = 'Test xabar yuborish';

    if (success) {
      showToast('Telegram botga test xabar yuborildi!');
    } else {
      alert(`Telegram xatosi: ${lastError}\n\nEslatma: Telegramda @eueiieueududuegsgbot ga kirib "/start" tugmasini bosganingizga ishonch hosil qiling.`);
    }
  });
}

function showLogin() {
  const loginSection = document.getElementById('adminLoginSection');
  const dashboardSection = document.getElementById('adminDashboardSection');
  if (loginSection) loginSection.style.display = 'flex';
  if (dashboardSection) dashboardSection.style.display = 'none';
  const pinInput = document.getElementById('adminPinInput');
  if (pinInput) pinInput.value = '';
  const logoutBtn = document.getElementById('adminLogoutBtn');
  if (logoutBtn) logoutBtn.style.display = 'none';
}

function showDashboard() {
  const loginSection = document.getElementById('adminLoginSection');
  const dashboardSection = document.getElementById('adminDashboardSection');
  if (loginSection) loginSection.style.display = 'none';
  if (dashboardSection) dashboardSection.style.display = 'block';
  const logoutBtn = document.getElementById('adminLogoutBtn');
  if (logoutBtn) logoutBtn.style.display = 'inline-flex';

  renderOrdersTable();
  renderProductsTable();
}

function setupAdminTabs() {
  const tabBtns = document.querySelectorAll('.admin-tab-btn');
  const tabPanes = document.querySelectorAll('.admin-tab-pane');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');

      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.style.display = 'none');

      btn.classList.add('active');
      const targetPane = document.getElementById(target);
      if (targetPane) targetPane.style.display = 'block';
    });
  });
}

// --------------------------------------------------------------------------
// 1. BUYURTMALAR BOSHQARUVI (ORDERS)
// --------------------------------------------------------------------------
function renderOrdersTable() {
  const tbody = document.getElementById('ordersTableBody');
  const cardsContainer = document.getElementById('ordersCardsContainer');
  const countEl = document.getElementById('ordersCountBadge');

  const orders = getOrders();

  if (countEl) {
    countEl.textContent = `${orders.length} ta buyurtma`;
  }

  if (orders.length === 0) {
    if (tbody) {
      tbody.innerHTML = `
        <tr>
          <td colspan="8" style="text-align: center; padding: 3rem; color: var(--ink-secondary);">
            Hozircha hech qanday buyurtma kelib tushmagan.
          </td>
        </tr>
      `;
    }
    if (cardsContainer) {
      cardsContainer.innerHTML = `
        <div class="admin-empty-state">
          Hozircha hech qanday buyurtma kelib tushmagan.
        </div>
      `;
    }
    return;
  }

  // 1. Desktop jadval
  if (tbody) {
    tbody.innerHTML = orders.map(order => {
      const itemsList = (order.items || []).map(item => `
        <div style="margin-bottom: 4px;">
          • <strong>${item.name}</strong> (${item.colorName}) x ${item.quantity} dona
        </div>
      `).join('');

      return `
        <tr>
          <td>
            <strong style="font-family: monospace; font-size: 0.85rem;">#${order.id}</strong>
          </td>
          <td style="color: var(--ink-secondary); font-size: 0.8rem; white-space: nowrap;">
            ${formatDate(order.createdAt)}
          </td>
          <td>
            <strong>${order.customer?.fullName || '-'}</strong>
            ${order.customer?.note ? `<div style="font-size: 0.75rem; color: var(--ink-muted); margin-top: 2px;">Izoh: "${order.customer.note}"</div>` : ''}
          </td>
          <td>
            <a href="tel:${order.customer?.phone}" style="color: var(--ink-primary); font-weight: 500; text-decoration: underline;">
              ${order.customer?.phone || '-'}
            </a>
          </td>
          <td style="max-width: 200px; font-size: 0.8rem; color: var(--ink-secondary);">
            ${order.customer?.address || '-'}
          </td>
          <td style="font-size: 0.8rem;">
            ${itemsList}
          </td>
          <td>
            <strong>${formatPrice(order.totalAmount)}</strong>
          </td>
          <td>
            <select 
              class="status-select" 
              onchange="handleOrderStatusChange('${order.id}', this.value)">
              <option value="Yangi" ${order.status === 'Yangi' ? 'selected' : ''}>Yangi</option>
              <option value="Bog'lanildi" ${order.status === 'Bog\'lanildi' ? 'selected' : ''}>Bog'lanildi</option>
              <option value="Yetkazildi" ${order.status === 'Yetkazildi' ? 'selected' : ''}>Yetkazildi</option>
            </select>
          </td>
        </tr>
      `;
    }).join('');
  }

  // 2. Mobil kartochkalar
  if (cardsContainer) {
    cardsContainer.innerHTML = orders.map(order => {
      const itemsList = (order.items || []).map(item => `
        <div class="mobile-order-item">
          • <strong>${item.name}</strong> (${item.colorName}) — ${item.quantity} dona × ${formatPrice(item.price)}
        </div>
      `).join('');

      return `
        <div class="admin-order-card">
          <div class="admin-order-card-header">
            <div class="admin-order-id-wrap">
              <span class="admin-order-badge">#${order.id}</span>
              <span class="admin-order-date">${formatDate(order.createdAt)}</span>
            </div>
            <div class="admin-order-status-wrap">
              <select 
                class="status-select" 
                onchange="handleOrderStatusChange('${order.id}', this.value)">
                <option value="Yangi" ${order.status === 'Yangi' ? 'selected' : ''}>Yangi</option>
                <option value="Bog'lanildi" ${order.status === 'Bog\'lanildi' ? 'selected' : ''}>Bog'lanildi</option>
                <option value="Yetkazildi" ${order.status === 'Yetkazildi' ? 'selected' : ''}>Yetkazildi</option>
              </select>
            </div>
          </div>

          <div class="admin-order-card-body">
            <div class="admin-order-customer">
              <div class="customer-name">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                <strong>${order.customer?.fullName || '-'}</strong>
              </div>
              <a href="tel:${order.customer?.phone}" class="customer-phone">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                ${order.customer?.phone || '-'}
              </a>
              <div class="customer-address">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                <span>${order.customer?.address || '-'}</span>
              </div>
              ${order.customer?.note ? `
                <div class="customer-note">
                  <span class="note-label">Izoh:</span> "${order.customer.note}"
                </div>
              ` : ''}
            </div>

            <div class="admin-order-items">
              <div class="order-items-title">Mahsulotlar:</div>
              ${itemsList}
            </div>
          </div>

          <div class="admin-order-card-footer">
            <span class="order-total-label">Jami to'lov:</span>
            <span class="order-total-val">${formatPrice(order.totalAmount)}</span>
          </div>
        </div>
      `;
    }).join('');
  }
}

window.handleOrderStatusChange = function(orderId, newStatus) {
  if (updateOrderStatus(orderId, newStatus)) {
    showToast(`Buyurtma #${orderId} holati "${newStatus}" ga o'zgartirildi`);
  }
};

// --------------------------------------------------------------------------
// 2. MAHSULOTLAR BOSHQARUVI (PRODUCTS)
// --------------------------------------------------------------------------
function renderProductsTable() {
  const tbody = document.getElementById('productsTableBody');
  const cardsContainer = document.getElementById('productsCardsContainer');
  const countEl = document.getElementById('productsCountBadge');

  const products = getProducts();

  if (countEl) {
    countEl.textContent = `${products.length} ta mahsulot`;
  }

  if (products.length === 0) {
    if (tbody) {
      tbody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align: center; padding: 3rem; color: var(--ink-secondary);">
            Hozircha hech qanday mahsulot mavjud emas.
          </td>
        </tr>
      `;
    }
    if (cardsContainer) {
      cardsContainer.innerHTML = `
        <div class="admin-empty-state">
          Hozircha hech qanday mahsulot mavjud emas.
        </div>
      `;
    }
    return;
  }

  // 1. Desktop jadval
  if (tbody) {
    tbody.innerHTML = products.map(product => {
      const swatches = (product.colors || []).map(c => `
        <span class="swatch-circle" style="background-color: ${c.hex};" title="${c.name}"></span>
      `).join('');

      return `
        <tr>
          <td style="width: 60px;">
            <img src="${product.images[0]}" alt="${product.name}" style="width: 50px; aspect-ratio: 3/4; object-fit: cover;">
          </td>
          <td>
            <strong>${product.name}</strong>
            ${product.isNew ? '<span class="status-badge status-new" style="margin-left: 6px; font-size: 0.6rem;">Yangi</span>' : ''}
            <div style="font-size: 0.75rem; color: var(--ink-secondary); margin-top: 2px;">
              ${product.dimensions || ''} • ${product.material || ''}
            </div>
          </td>
          <td>
            <span style="font-size: 0.8rem; text-transform: uppercase;">${product.category}</span>
          </td>
          <td>
            <strong>${formatPrice(product.price)}</strong>
          </td>
          <td>
            <div style="display: flex; gap: 4px; align-items: center;">
              ${swatches}
            </div>
          </td>
          <td>
            <div style="display: flex; gap: 8px;">
              <a href="product.html?id=${product.id}" target="_blank" class="btn btn-secondary btn-sm" style="padding: 0.4rem 0.6rem;">Ko'rish</a>
              <button type="button" class="btn btn-sm btn-delete-prod" onclick="handleDeleteProduct(${product.id})">
                O'chirish
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  // 2. Mobil kartochkalar
  if (cardsContainer) {
    cardsContainer.innerHTML = products.map(product => {
      const swatches = (product.colors || []).map(c => `
        <span class="swatch-circle" style="background-color: ${c.hex};" title="${c.name}"></span>
      `).join('');

      return `
        <div class="admin-product-card">
          <img src="${product.images[0]}" alt="${product.name}" class="admin-prod-card-img">
          <div class="admin-prod-card-info">
            <div class="admin-prod-card-top">
              <div>
                <h4 class="admin-prod-card-title">${product.name}</h4>
                <div class="admin-prod-card-meta">
                  <span class="prod-cat">${product.category}</span>
                  ${product.isNew ? '<span class="status-badge status-new" style="font-size: 0.6rem; padding: 1px 5px;">Yangi</span>' : ''}
                </div>
              </div>
              <div class="admin-prod-card-price">${formatPrice(product.price)}</div>
            </div>

            <div class="admin-prod-card-specs">
              ${product.dimensions || ''} ${product.dimensions && product.material ? '•' : ''} ${product.material || ''}
            </div>

            <div class="admin-prod-card-colors">
              ${swatches}
            </div>

            <div class="admin-prod-card-actions">
              <a href="product.html?id=${product.id}" target="_blank" class="btn btn-secondary btn-sm">Ko'rish</a>
              <button type="button" class="btn btn-sm btn-delete-prod" onclick="handleDeleteProduct(${product.id})">
                O'chirish
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }
}

window.handleDeleteProduct = function(productId) {
  if (confirm('Ushbu mahsulotni o\'chirishni xohlaysizmi?')) {
    deleteProduct(productId);
    renderProductsTable();
    showToast('Mahsulot o\'chirildi');
  }
};

function setupAddProductForm() {
  const form = document.getElementById('addProductForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('newProdName').value.trim();
    const price = Number(document.getElementById('newProdPrice').value);
    const category = document.getElementById('newProdCategory').value;
    const dimensions = document.getElementById('newProdDimensions').value.trim();
    const material = document.getElementById('newProdMaterial').value.trim();
    const description = document.getElementById('newProdDesc').value.trim();
    const img1 = document.getElementById('newProdImg1').value.trim();
    const img2 = document.getElementById('newProdImg2').value.trim();
    const isNew = document.getElementById('newProdIsNew').checked;

    // Ranglarni parsing qilish (masalan: "Bej #D8CBB8, Qora #1C1B1A")
    const colorsRaw = document.getElementById('newProdColors').value.trim();
    const colors = colorsRaw.split(',').map(item => {
      const parts = item.trim().split(' ');
      const name = parts[0] || 'Standart';
      const hex = parts[1] || '#1C1B1A';
      return { name, hex };
    }).filter(c => c.name);

    const images = [img1];
    if (img2) images.push(img2);

    const newProduct = {
      name,
      price,
      category,
      dimensions: dimensions || '25 x 18 x 8 sm',
      material: material || 'Sifatli eko-charm',
      description: description || 'Nafis Quiet Luxury ayollar sumkasi.',
      images: images.length > 0 && images[0] ? images : [
        'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=800&auto=format&fit=crop'
      ],
      colors: colors.length > 0 ? colors : [{ name: 'Qora', hex: '#1C1B1A' }],
      isNew
    };

    addProduct(newProduct);
    form.reset();
    renderProductsTable();
    showToast(`"${name}" mahsuloti muvaffaqiyatli qo'shildi!`);

    // Mahsulotlar jadvaliga skroll qilish
    const table = document.getElementById('productsTableContainer');
    if (table) table.scrollIntoView({ behavior: 'smooth' });
  });
}
