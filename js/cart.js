/**
 * SAVATCHA VA BUYURTMA MANTIQI (CART.JS)
 * Cart Drawer ochilishi, hisob-kitoblar, buyurtma formasi va tasdiqlash
 */

document.addEventListener('DOMContentLoaded', () => {
  initCartUI();
  updateCartBadge();
  renderCartDrawerItems();
});

// Brauzer oynasiga mos listener
window.addEventListener('cartUpdated', () => {
  updateCartBadge();
  renderCartDrawerItems();
});

function initCartUI() {
  const cartToggleBtns = document.querySelectorAll('.js-cart-toggle');
  const cartDrawer = document.getElementById('cartDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');

  // Savatchani ochish
  cartToggleBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openCartDrawer();
    });
  });

  // Savatchani yopish
  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener('click', closeCartDrawer);
  }

  if (drawerBackdrop) {
    drawerBackdrop.addEventListener('click', closeCartDrawer);
  }

  // ESC tugmasi orqali yopish
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCartDrawer();
      closeCheckoutModal();
      closeSuccessModal();
    }
  });

  // Checkout modal hodisalari
  const checkoutBtn = document.getElementById('checkoutBtn');
  const checkoutModal = document.getElementById('checkoutModal');
  const checkoutCloseBtn = document.getElementById('checkoutCloseBtn');
  const checkoutBackdrop = document.getElementById('checkoutBackdrop');
  const checkoutForm = document.getElementById('checkoutForm');

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      const cart = getCart();
      if (cart.length === 0) {
        showToast('Savatchangiz bo\'sh');
        return;
      }
      closeCartDrawer();
      openCheckoutModal();
    });
  }

  if (checkoutCloseBtn) checkoutCloseBtn.addEventListener('click', closeCheckoutModal);
  if (checkoutBackdrop) checkoutBackdrop.addEventListener('click', closeCheckoutModal);

  // Buyurtmani yuborish
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', handleCheckoutSubmit);
  }

  // Rahmat modalini yopish
  const successModalCloseBtn = document.getElementById('successModalCloseBtn');
  const successModalBackdrop = document.getElementById('successModalBackdrop');
  if (successModalCloseBtn) successModalCloseBtn.addEventListener('click', closeSuccessModal);
  if (successModalBackdrop) successModalBackdrop.addEventListener('click', closeSuccessModal);
}

function openCartDrawer() {
  const cartDrawer = document.getElementById('cartDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  if (cartDrawer && drawerBackdrop) {
    cartDrawer.classList.add('is-open');
    drawerBackdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
}

function closeCartDrawer() {
  const cartDrawer = document.getElementById('cartDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  if (cartDrawer && drawerBackdrop) {
    cartDrawer.classList.remove('is-open');
    drawerBackdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  }
}

function updateCartBadge() {
  const badges = document.querySelectorAll('.js-cart-count');
  const count = getCartCount();
  badges.forEach(badge => {
    badge.textContent = count;
  });
}

function renderCartDrawerItems() {
  const container = document.getElementById('drawerCartItems');
  const footer = document.getElementById('drawerFooter');
  const subtotalEl = document.getElementById('drawerSubtotal');
  const totalEl = document.getElementById('drawerTotal');

  if (!container) return;

  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" style="color: var(--ink-muted); margin: 0 auto;">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <path d="M16 10a4 4 0 0 1-8 0"></path>
        </svg>
        <p>Savatchangiz hozircha bo'sh</p>
        <a href="catalog.html" class="btn btn-secondary btn-sm" onclick="closeCartDrawer()">Katalogga o'tish</a>
      </div>
    `;
    if (footer) footer.style.display = 'none';
    return;
  }

  if (footer) footer.style.display = 'block';

  let html = '';
  cart.forEach(item => {
    html += `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
        <div class="cart-item-info">
          <div>
            <h4 class="cart-item-name">${item.name}</h4>
            <div class="cart-item-color">
              <span class="swatch-circle" style="background-color: ${item.colorHex}; width: 10px; height: 10px;"></span>
              <span>${item.colorName}</span>
            </div>
            <div class="cart-item-price">${formatPrice(item.price)}</div>
          </div>
          
          <div class="qty-control">
            <button type="button" class="qty-btn" onclick="updateCartQuantity('${item.cartItemId}', -1)">-</button>
            <span class="qty-value">${item.quantity}</span>
            <button type="button" class="qty-btn" onclick="updateCartQuantity('${item.cartItemId}', 1)">+</button>
          </div>
        </div>

        <button type="button" class="cart-item-remove" onclick="removeFromCart('${item.cartItemId}')" title="O'chirish">
          &times;
        </button>
      </div>
    `;
  });

  container.innerHTML = html;

  const total = getCartTotal();
  if (subtotalEl) subtotalEl.textContent = formatPrice(total);
  if (totalEl) totalEl.textContent = formatPrice(total);
}

// --------------------------------------------------------------------------
// CHECKOUT FORMASI VA TASDIQLASH
// --------------------------------------------------------------------------
function openCheckoutModal() {
  const modal = document.getElementById('checkoutModal');
  const backdrop = document.getElementById('checkoutBackdrop');
  const totalAmountEl = document.getElementById('checkoutTotalAmount');

  if (modal && backdrop) {
    if (totalAmountEl) totalAmountEl.textContent = formatPrice(getCartTotal());
    modal.classList.add('is-open');
    backdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
}

function closeCheckoutModal() {
  const modal = document.getElementById('checkoutModal');
  const backdrop = document.getElementById('checkoutBackdrop');
  if (modal && backdrop) {
    modal.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  }
}

function handleCheckoutSubmit(e) {
  e.preventDefault();

  const fullName = document.getElementById('customerName').value.trim();
  const phone = document.getElementById('customerPhone').value.trim();
  const address = document.getElementById('customerAddress').value.trim();
  const note = document.getElementById('customerNote') ? document.getElementById('customerNote').value.trim() : '';

  if (!fullName || !phone || !address) {
    alert('Iltimos, barcha majburiy maydonlarni to\'ldiring.');
    return;
  }

  const cart = getCart();
  const total = getCartTotal();

  const order = saveOrder(
    { fullName, phone, address, note },
    cart,
    total
  );

  // Telegram botga yangi buyurtma xabarini yuborish
  sendOrderToTelegram(order);

  // Formani tozalash va savatni bo'shatish
  e.target.reset();
  clearCart();
  closeCheckoutModal();

  // Muvaffaqiyatli buyurtma oynasi
  openSuccessModal(order.id);
}

// --------------------------------------------------------------------------
// TELEGRAM BOT BILDIRISHNOMASI
// --------------------------------------------------------------------------
const TELEGRAM_CONFIG = {
  BOT_TOKEN: '9173940461:AAGQebusNvxJQsYv6jYOdQLRsC-PEMt4uEg',
  CHAT_ID: '5873664151'
};

async function sendOrderToTelegram(order) {
  if (!TELEGRAM_CONFIG.BOT_TOKEN || !TELEGRAM_CONFIG.CHAT_ID) return;

  const itemsList = (order.items || []).map((item, index) => 
    `  ${index + 1}. <b>${item.name}</b> (${item.colorName})\n     ${item.quantity} dona × ${formatPrice(item.price)}`
  ).join('\n');

  const text = 
`🛍 <b>YANGI BUYURTMA QABUL QILINDI!</b>
━━━━━━━━━━━━━━━━━━
🆔 <b>Buyurtma:</b> #${order.id}
👤 <b>Mijoz:</b> ${order.customer.fullName}
📞 <b>Telefon:</b> ${order.customer.phone}
📍 <b>Manzil:</b> ${order.customer.address}
${order.customer.note ? `💬 <b>Izoh:</b> <i>${order.customer.note}</i>\n` : ''}
📦 <b>Mahsulotlar:</b>
${itemsList}
━━━━━━━━━━━━━━━━━━
💰 <b>JAMI SUMMA:</b> <b>${formatPrice(order.totalAmount)}</b>
🚚 <b>Yetkazib berish:</b> Bepul
⏰ <b>Vaqti:</b> ${formatDate(order.createdAt)}`;

  const url = `https://api.telegram.org/bot${TELEGRAM_CONFIG.BOT_TOKEN}/sendMessage`;
  
  // Tarmoq uzilishlariga qarshi 3 martagacha qayta urinish
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          chat_id: TELEGRAM_CONFIG.CHAT_ID,
          text: text,
          parse_mode: 'HTML'
        })
      });

      const resData = await response.json();
      if (resData.ok) {
        console.log('Telegramga buyurtma muvaffaqiyatli yuborildi!');
        return true;
      } else {
        console.warn(`Telegram API javobi (${attempt}-urinish):`, resData.description);
      }
    } catch (err) {
      console.warn(`Telegram API ulanish xatosi (${attempt}-urinish):`, err);
    }
    // Qayta urinishdan oldin 1 soniya kutish
    await new Promise(r => setTimeout(r, 1000));
  }
}

function openSuccessModal(orderId) {
  const modal = document.getElementById('successModal');
  const backdrop = document.getElementById('successModalBackdrop');
  const orderIdEl = document.getElementById('successOrderId');

  if (modal && backdrop) {
    if (orderIdEl) orderIdEl.textContent = orderId;
    modal.classList.add('is-open');
    backdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
}

function closeSuccessModal() {
  const modal = document.getElementById('successModal');
  const backdrop = document.getElementById('successModalBackdrop');
  if (modal && backdrop) {
    modal.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  }
}
