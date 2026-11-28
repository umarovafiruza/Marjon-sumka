/**
 * UMUMIY SKRIPT (MAIN.JS)
 * Header skroll effekti, mobil menyu, Scroll Reveal va kartochkalar generatori
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileMenu();
  initScrollReveal();
});

// --------------------------------------------------------------------------
// 1. HEADER SCROLL & BACKDROP
// --------------------------------------------------------------------------
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

// --------------------------------------------------------------------------
// 2. MOBIL MENYU (MOBILE DRAWER / TOGGLE)
// --------------------------------------------------------------------------
function initMobileMenu() {
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');

  if (!menuBtn || !navLinks) return;

  // Nav backdrop yaratish yoki olish
  let backdrop = document.querySelector('.nav-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.className = 'nav-backdrop';
    document.body.appendChild(backdrop);
  }

  const closeMenu = () => {
    navLinks.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
  };

  const openMenu = () => {
    navLinks.classList.add('is-open');
    backdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
  };

  menuBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.contains('is-open');
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  backdrop.addEventListener('click', closeMenu);

  // Havola bosilganda menyuni yopish
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

// --------------------------------------------------------------------------
// 3. SILLIQ SKROLL KO'RINISHI (SCROLL REVEAL)
// --------------------------------------------------------------------------
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal-item');
  if (items.length === 0) return;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.1
    });

    items.forEach(el => observer.observe(el));
  } else {
    items.forEach(el => el.classList.add('is-visible'));
  }
}

// --------------------------------------------------------------------------
// 4. MAHSULOT KARTOCHKASI GENERATORI (QUIET LUXURY TALABLARI BO'YICHA)
// --------------------------------------------------------------------------
function sanitizeImageUrl(url) {
  if (!url || typeof url !== 'string') return 'https://images.unsplash.com/photo-1575032617751-6ddec2089882?q=80&w=800&auto=format&fit=crop';
  if (url.includes('1566150902887-9679ec158ba6')) {
    return 'https://images.unsplash.com/photo-1575032617751-6ddec2089882?q=80&w=800&auto=format&fit=crop';
  }
  return url;
}

function createProductCardHTML(product) {
  const primaryImg = sanitizeImageUrl(product.images && product.images[0]);
  const secondaryImg = sanitizeImageUrl((product.images && product.images[1]) || (product.images && product.images[0]));

  // Rang doirachalari
  const swatchesHTML = (product.colors || []).map(color => `
    <span class="swatch-circle" style="background-color: ${color.hex};" title="${color.name}"></span>
  `).join('');

  // Yangi nishoni
  const badgeHTML = product.isNew 
    ? `<span class="product-badge">Yangi</span>` 
    : '';

  return `
    <a href="product.html?id=${product.id}" class="product-card reveal-item" data-id="${product.id}">
      <div class="product-image-wrap">
        ${badgeHTML}
        <img src="${primaryImg}" alt="${product.name}" class="product-img product-img-primary" loading="lazy" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1575032617751-6ddec2089882?q=80&w=800&auto=format&fit=crop';">
        <img src="${secondaryImg}" alt="${product.name} ko'rinishi" class="product-img product-img-secondary" loading="lazy" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=800&auto=format&fit=crop';">
      </div>
      <div class="product-meta">
        <span class="product-category-label">${product.category}</span>
        <h3 class="product-title">${product.name}</h3>
        <div class="product-price">${formatPrice(product.price)}</div>
        <div class="product-swatches">
          ${swatchesHTML}
        </div>
      </div>
    </a>
  `;
}

// --------------------------------------------------------------------------
// 5. TOAST BILDIRISHNOMA (TOAST NOTIFICATION)
// --------------------------------------------------------------------------
function showToast(message) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  // Animatsiyani ishga tushirish
  setTimeout(() => toast.classList.add('is-visible'), 10);

  // 3 soniyadan so'ng yo'qotish
  setTimeout(() => {
    toast.classList.remove('is-visible');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}


