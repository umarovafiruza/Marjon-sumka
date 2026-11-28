/**
 * LOCALSTORAGE MENEJERI (STORAGE.JS)
 * Mahsulotlar, Savatcha va Buyurtmalarni saqlash va boshqarish
 */

const STORAGE_KEYS = {
  PRODUCTS: 'marjon_bags_products_v7',
  CART: 'marjon_bags_cart_v1',
  ORDERS: 'marjon_bags_orders_v1',
  ADMIN_AUTH: 'marjon_bags_admin_auth_v1'
};

// --------------------------------------------------------------------------
// 1. MAHSULOTLAR (PRODUCTS)
// --------------------------------------------------------------------------
function getProducts() {
  const stored = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
  let products;
  if (!stored) {
    // Agar birinchi marta kirilayotgan bo'lsa, data.js dagi boshlang'ich ma'lumotlarni saqlaymiz
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(INITIAL_PRODUCTS));
    return INITIAL_PRODUCTS;
  }
  try {
    products = JSON.parse(stored);
  } catch (e) {
    console.error('Mahsulotlarni o\'qishda xatolik:', e);
    return INITIAL_PRODUCTS;
  }

  // Eski keshdagi singan rasmlarni avtomatik tuzatish
  let changed = false;
  products = products.map(p => {
    if (p.images && p.images.some(img => img && img.includes('photo-1566150902887-9679ec158ba6'))) {
      changed = true;
      p.images = p.images.map(img => img.includes('photo-1566150902887-9679ec158ba6') ? "https://images.unsplash.com/photo-1575032617751-6ddec2089882?q=80&w=800&auto=format&fit=crop" : img);
    }
    return p;
  });
  if (changed) {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  }
  return products;
}

function getProductById(id) {
  const products = getProducts();
  return products.find(p => String(p.id) === String(id));
}

function addProduct(productData) {
  const products = getProducts();
  const newProduct = {
    ...productData,
    id: Date.now(),
    isNew: productData.isNew !== undefined ? productData.isNew : true
  };
  products.unshift(newProduct);
  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  return newProduct;
}

function deleteProduct(id) {
  const products = getProducts();
  const filtered = products.filter(p => String(p.id) !== String(id));
  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(filtered));
  return filtered;
}

// --------------------------------------------------------------------------
// 2. SAVATCHA (CART)
// --------------------------------------------------------------------------
function getCart() {
  const stored = localStorage.getItem(STORAGE_KEYS.CART);
  if (!stored) return [];
  try {
    return JSON.parse(stored);
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  window.dispatchEvent(new CustomEvent('cartUpdated', { detail: { cart } }));
}

function addToCart(productId, selectedColor, quantity = 1) {
  const product = getProductById(productId);
  if (!product) return false;

  const cart = getCart();
  const colorName = selectedColor ? selectedColor.name : (product.colors[0]?.name || 'Standart');
  const colorHex = selectedColor ? selectedColor.hex : (product.colors[0]?.hex || '#000000');
  const cartItemId = `${product.id}_${colorName}`;

  const existingIndex = cart.findIndex(item => item.cartItemId === cartItemId);

  if (existingIndex > -1) {
    cart[existingIndex].quantity += Number(quantity);
  } else {
    cart.push({
      cartItemId,
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0] || '',
      colorName,
      colorHex,
      quantity: Number(quantity)
    });
  }

  saveCart(cart);
  return true;
}

function updateCartQuantity(cartItemId, delta) {
  const cart = getCart();
  const index = cart.findIndex(item => item.cartItemId === cartItemId);
  if (index > -1) {
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
      cart.splice(index, 1);
    }
    saveCart(cart);
  }
}

function removeFromCart(cartItemId) {
  const cart = getCart();
  const filtered = cart.filter(item => item.cartItemId !== cartItemId);
  saveCart(filtered);
}

function clearCart() {
  saveCart([]);
}

function getCartCount() {
  const cart = getCart();
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function getCartTotal() {
  const cart = getCart();
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// --------------------------------------------------------------------------
// 3. BUYURTMALAR (ORDERS)
// --------------------------------------------------------------------------
function getOrders() {
  const stored = localStorage.getItem(STORAGE_KEYS.ORDERS);
  if (!stored) return [];
  try {
    return JSON.parse(stored);
  } catch (e) {
    return [];
  }
}

function saveOrder(customerInfo, items, totalAmount) {
  const orders = getOrders();
  const newOrder = {
    id: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
    createdAt: new Date().toISOString(),
    customer: customerInfo, // { fullName, phone, address, note }
    items: items,
    totalAmount: totalAmount,
    status: 'Yangi' // 'Yangi', 'Bog\'lanildi', 'Yetkazildi'
  };

  orders.unshift(newOrder);
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  return newOrder;
}

function updateOrderStatus(orderId, newStatus) {
  const orders = getOrders();
  const order = orders.find(o => o.id === orderId);
  if (order) {
    order.status = newStatus;
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    return true;
  }
  return false;
}

// --------------------------------------------------------------------------
// 4. ADMIN AUTHENTICATION
// --------------------------------------------------------------------------
const ADMIN_SECRET_PIN = "1234"; // V1 sodda parol

function isAdminLoggedIn() {
  return sessionStorage.getItem(STORAGE_KEYS.ADMIN_AUTH) === 'true';
}

function loginAdmin(pin) {
  if (pin === ADMIN_SECRET_PIN) {
    sessionStorage.setItem(STORAGE_KEYS.ADMIN_AUTH, 'true');
    return true;
  }
  return false;
}

function logoutAdmin() {
  sessionStorage.removeItem(STORAGE_KEYS.ADMIN_AUTH);
}

// --------------------------------------------------------------------------
// 5. YORDAMCHI FORMATLAR (HELPERS)
// --------------------------------------------------------------------------
function formatPrice(amount) {
  return new Intl.NumberFormat('uz-UZ').format(amount) + " so'm";
}

function formatDate(isoString) {
  const date = new Date(isoString);
  return date.toLocaleDateString('uz-UZ', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  });
}
