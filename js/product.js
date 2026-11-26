/**
 * MAHSULOT SAHIFASI MANTIQI (PRODUCT.JS)
 * Tanlangan mahsulotni yuklash, galereya, rang tanlash, accordion va savatga qo'shish
 */

document.addEventListener('DOMContentLoaded', () => {
  initProductPage();
});

let currentProduct = null;
let selectedColor = null;
let currentQuantity = 1;

function initProductPage() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id');

  if (!productId) {
    // Agar ID berilmagan bo'lsa, birinchi mahsulotni ko'rsatamiz yoki katalogga yo'naltiramiz
    window.location.href = 'catalog.html';
    return;
  }

  currentProduct = getProductById(productId);

  if (!currentProduct) {
    document.getElementById('productDetailContent').innerHTML = `
      <div class="text-center" style="padding: 6rem 1rem;">
        <h2 style="font-family: var(--font-serif); margin-bottom: 1rem;">Kechirasiz, mahsulot topilmadi</h2>
        <p style="margin-bottom: 2rem;">Qidirilayotgan sumka mavjud emas yoki o'chirilgan bo'lishi mumkin.</p>
        <a href="catalog.html" class="btn btn-primary">Katalogga qaytish</a>
      </div>
    `;
    return;
  }

  // Sahifa sarlavhasini yangilash
  document.title = `${currentProduct.name} — MARJON`;

  // Dastlabki rangni tanlash
  if (currentProduct.colors && currentProduct.colors.length > 0) {
    selectedColor = currentProduct.colors[0];
  }

  renderProductDetails();
  setupGallery();
  setupColorSelection();
  setupQuantityControls();
  setupAccordion();
  setupAddToCart();
  setupMobileStickyBar();
  renderRelatedProducts();
}

function renderProductDetails() {
  // Breadcrumb
  document.getElementById('breadcrumbCategory').textContent = currentProduct.category;
  document.getElementById('breadcrumbCategory').href = `catalog.html?category=${currentProduct.category}`;
  document.getElementById('breadcrumbTitle').textContent = currentProduct.name;

  // Ma'lumotlar
  document.getElementById('productCategory').textContent = currentProduct.category;
  document.getElementById('productTitle').textContent = currentProduct.name;
  document.getElementById('productPrice').textContent = formatPrice(currentProduct.price);
  document.getElementById('productDesc').textContent = currentProduct.description || '';

  // Accordion ma'lumotlari
  document.getElementById('accordionDimensions').textContent = currentProduct.dimensions || '25 x 18 x 8 sm';
  document.getElementById('accordionMaterial').textContent = currentProduct.material || 'Yuqori sifatli eko-charm';

  // Mobil Sticky Bar ma'lumotlari
  const stickyName = document.getElementById('stickyProdName');
  const stickyPrice = document.getElementById('stickyProdPrice');
  if (stickyName) stickyName.textContent = currentProduct.name;
  if (stickyPrice) stickyPrice.textContent = formatPrice(currentProduct.price);

  // Asosiy rasm
  const mainImg = document.getElementById('mainProductImage');
  mainImg.src = currentProduct.images[0] || '';
  mainImg.alt = currentProduct.name;

  // Miniatyuralar (Thumbs)
  const thumbsContainer = document.getElementById('galleryThumbs');
  thumbsContainer.innerHTML = (currentProduct.images || []).map((imgUrl, index) => `
    <div class="gallery-thumb ${index === 0 ? 'active' : ''}" data-index="${index}">
      <img src="${imgUrl}" alt="${currentProduct.name} ${index + 1}">
    </div>
  `).join('');

  // Ranglar
  renderColorSwatches();
}

function renderColorSwatches() {
  const container = document.getElementById('colorOptionsContainer');
  const label = document.getElementById('selectedColorLabel');

  if (label && selectedColor) {
    label.textContent = selectedColor.name;
  }

  if (!container) return;

  container.innerHTML = (currentProduct.colors || []).map(color => `
    <button 
      type="button" 
      class="color-option-btn ${color.name === selectedColor.name ? 'active' : ''}" 
      data-color-name="${color.name}"
      data-color-hex="${color.hex}"
      style="background-color: ${color.hex};"
      title="${color.name}">
    </button>
  `).join('');
}

function setupGallery() {
  const thumbs = document.querySelectorAll('.gallery-thumb');
  const mainImg = document.getElementById('mainProductImage');

  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');

      const index = Number(thumb.getAttribute('data-index'));
      const targetSrc = currentProduct.images[index];

      // Silliq o'tish effekti
      mainImg.style.opacity = '0.5';
      setTimeout(() => {
        mainImg.src = targetSrc;
        mainImg.style.opacity = '1';
      }, 150);
    });
  });
}

function setupColorSelection() {
  const container = document.getElementById('colorOptionsContainer');
  if (!container) return;

  container.addEventListener('click', (e) => {
    const btn = e.target.closest('.color-option-btn');
    if (!btn) return;

    const name = btn.getAttribute('data-color-name');
    const hex = btn.getAttribute('data-color-hex');

    selectedColor = { name, hex };
    renderColorSwatches();
  });
}

function setupQuantityControls() {
  const minusBtn = document.getElementById('productQtyMinus');
  const plusBtn = document.getElementById('productQtyPlus');
  const qtyValue = document.getElementById('productQtyValue');

  if (minusBtn && plusBtn && qtyValue) {
    minusBtn.addEventListener('click', () => {
      if (currentQuantity > 1) {
        currentQuantity--;
        qtyValue.textContent = currentQuantity;
      }
    });

    plusBtn.addEventListener('click', () => {
      currentQuantity++;
      qtyValue.textContent = currentQuantity;
    });
  }
}

function setupAccordion() {
  const triggers = document.querySelectorAll('.accordion-trigger');

  triggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.accordion-item');
      const content = item.querySelector('.accordion-content');
      const isActive = item.classList.contains('is-active');

      // Boshqalarini yopish
      document.querySelectorAll('.accordion-item').forEach(other => {
        if (other !== item) {
          other.classList.remove('is-active');
          const otherContent = other.querySelector('.accordion-content');
          if (otherContent) otherContent.style.maxHeight = null;
        }
      });

      // Joriy elementni ochish/yopish
      if (isActive) {
        item.classList.remove('is-active');
        content.style.maxHeight = null;
      } else {
        item.classList.add('is-active');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });

  // Standart birinchi bo'limni ochib qo'yish
  const firstItem = document.querySelector('.accordion-item');
  if (firstItem) {
    firstItem.classList.add('is-active');
    const firstContent = firstItem.querySelector('.accordion-content');
    if (firstContent) firstContent.style.maxHeight = firstContent.scrollHeight + 'px';
  }
}

function setupAddToCart() {
  const addBtn = document.getElementById('addToCartBtn');
  if (!addBtn) return;

  addBtn.addEventListener('click', () => {
    if (!currentProduct) return;

    addToCart(currentProduct.id, selectedColor, currentQuantity);
    showToast(`"${currentProduct.name}" (${selectedColor.name}) savatchaga qo'shildi!`);

    // Savatcha oynasini ochish
    setTimeout(() => {
      openCartDrawer();
    }, 300);
  });
}

function renderRelatedProducts() {
  const relatedGrid = document.getElementById('relatedProductsGrid');
  if (!relatedGrid || !currentProduct) return;

  const all = getProducts();
  // Aynan shu mahsulotdan boshqa va iloji bo'lsa bir xil toifadagi 3-4 ta sumka
  const related = all
    .filter(p => String(p.id) !== String(currentProduct.id))
    .slice(0, 4);

  relatedGrid.innerHTML = related.map(p => createProductCardHTML(p)).join('');
  initScrollReveal();
}

function setupMobileStickyBar() {
  const stickyBar = document.getElementById('mobileStickyBar');
  const addBtn = document.getElementById('addToCartBtn');
  const stickyBtn = document.getElementById('stickyAddToCartBtn');

  if (!stickyBar || !addBtn || !stickyBtn) return;

  // Asosiy tugma bosilgandagi mantiqni sticky tugmaga ulash
  stickyBtn.addEventListener('click', () => {
    addBtn.click();
  });

  // Skroll qilinganda asosiy tugma ko'rinmay qolsa, sticky bar chiqishi
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        // Agar asosiy tugma ekrandan yuqoriga o'tib ketgan bo'lsa
        if (!entry.isIntersecting && entry.boundingClientRect.top < 0) {
          stickyBar.classList.add('is-visible');
        } else {
          stickyBar.classList.remove('is-visible');
        }
      });
    }, {
      threshold: 0
    });

    observer.observe(addBtn);
  } else {
    // Fallback: Oddiy scroll listener
    window.addEventListener('scroll', () => {
      const rect = addBtn.getBoundingClientRect();
      if (rect.bottom < 0) {
        stickyBar.classList.add('is-visible');
      } else {
        stickyBar.classList.remove('is-visible');
      }
    }, { passive: true });
  }
}
