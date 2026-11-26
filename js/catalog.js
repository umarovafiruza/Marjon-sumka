/**
 * KATALOG SAHIFA MANTIQI (CATALOG.JS)
 * Toifalar, ranglar va narx bo'yicha saralash va filtrlash
 */

document.addEventListener('DOMContentLoaded', () => {
  initCatalog();
});

let currentCategory = 'all';
let currentColor = 'all';
let currentSort = 'default';

function initCatalog() {
  // URL parametrlarni o'qish (masalan ?category=Shoulder)
  const urlParams = new URLSearchParams(window.location.search);
  const paramCategory = urlParams.get('category');
  if (paramCategory) {
    currentCategory = paramCategory;
  }

  setupCategoryFilters();
  setupSecondaryFilters();
  populateColorFilterOptions();
  renderCatalog();
}

function setupCategoryFilters() {
  const filterBtns = document.querySelectorAll('.category-filters .filter-btn');
  
  filterBtns.forEach(btn => {
    const cat = btn.getAttribute('data-category');
    if (cat.toLowerCase() === currentCategory.toLowerCase()) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }

    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = cat;
      renderCatalog();
    });
  });
}

function setupSecondaryFilters() {
  const colorSelect = document.getElementById('colorFilterSelect');
  const sortSelect = document.getElementById('sortSelect');

  if (colorSelect) {
    colorSelect.addEventListener('change', (e) => {
      currentColor = e.target.value;
      renderCatalog();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      currentSort = e.target.value;
      renderCatalog();
    });
  }
}

function populateColorFilterOptions() {
  const colorSelect = document.getElementById('colorFilterSelect');
  if (!colorSelect) return;

  const products = getProducts();
  const allColors = new Set();

  products.forEach(p => {
    if (p.colors && Array.isArray(p.colors)) {
      p.colors.forEach(c => allColors.add(c.name));
    }
  });

  allColors.forEach(colorName => {
    const option = document.createElement('option');
    option.value = colorName;
    option.textContent = colorName;
    colorSelect.appendChild(option);
  });
}

function renderCatalog() {
  const grid = document.getElementById('catalogGrid');
  const statsEl = document.getElementById('catalogStats');
  if (!grid) return;

  let products = getProducts();

  // 1. Kategoriya bo'yicha filter
  if (currentCategory && currentCategory !== 'all') {
    products = products.filter(p => p.category.toLowerCase() === currentCategory.toLowerCase());
  }

  // 2. Rang bo'yicha filter
  if (currentColor && currentColor !== 'all') {
    products = products.filter(p => 
      p.colors && p.colors.some(c => c.name.toLowerCase() === currentColor.toLowerCase())
    );
  }

  // 3. Saralash (Sort)
  if (currentSort === 'price-asc') {
    products.sort((a, b) => a.price - b.price);
  } else if (currentSort === 'price-desc') {
    products.sort((a, b) => b.price - a.price);
  } else if (currentSort === 'name-asc') {
    products.sort((a, b) => a.name.localeCompare(b.name));
  }

  // Statistikani yangilash
  if (statsEl) {
    statsEl.textContent = `${products.length} ta sumka`;
  }

  // Bo'sh natija
  if (products.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <h3 style="font-family: var(--font-serif); font-size: 1.5rem; margin-bottom: 0.5rem;">Mos mahsulot topilmadi</h3>
        <p style="color: var(--ink-secondary); font-size: var(--text-sm); margin-bottom: 1.5rem;">
          Tanlangan filtrlar bo'yicha hech qanday sumka topilmadi.
        </p>
        <button type="button" class="btn btn-secondary btn-sm" onclick="resetFilters()">Filtrlarni tozalash</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = products.map(product => createProductCardHTML(product)).join('');
  initScrollReveal();
}

function resetFilters() {
  currentCategory = 'all';
  currentColor = 'all';
  currentSort = 'default';

  const filterBtns = document.querySelectorAll('.category-filters .filter-btn');
  filterBtns.forEach(btn => {
    if (btn.getAttribute('data-category') === 'all') {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  const colorSelect = document.getElementById('colorFilterSelect');
  const sortSelect = document.getElementById('sortSelect');
  if (colorSelect) colorSelect.value = 'all';
  if (sortSelect) sortSelect.value = 'default';

  renderCatalog();
}
