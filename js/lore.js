/*
 * lore.js
 * The Cave of All Things
 * Lore codex page: rendering entries, category filtering, keyword search,
 * and modal expansion for full lore text.
 */

// ─── STATE ────────────────────────────────────────────────────────────────────
let activeCategory = 'all';
let searchQuery = '';
let activeModal = null;

// ─── FILTER ENTRIES ───────────────────────────────────────────────────────────
function getFilteredEntries() {
  return LORE_ENTRIES.filter(entry => {
    const matchCat = activeCategory === 'all' || entry.category === activeCategory;
    const matchSearch = !searchQuery ||
      entry.title.toLowerCase().includes(searchQuery) ||
      entry.summary.toLowerCase().includes(searchQuery) ||
      entry.category.toLowerCase().includes(searchQuery);
    return matchCat && matchSearch;
  });
}

// ─── RENDER GRID ──────────────────────────────────────────────────────────────
function renderLoreGrid() {
  const grid = document.getElementById('lore-grid');
  const countEl = document.getElementById('lore-count');
  if (!grid) return;

  const entries = getFilteredEntries();

  if (countEl) {
    countEl.textContent = `${entries.length} entr${entries.length === 1 ? 'y' : 'ies'}`;
  }

  if (!entries.length) {
    grid.innerHTML = `
      <div class="lore-empty">
        <span class="lore-empty__icon">⬟</span>
        <p class="lore-empty__text">The cave holds no entry matching your search.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = entries.map((entry, i) => `
    <div class="lore-card parchment-card"
         data-lore-id="${entry.id}"
         style="animation-delay: ${i * 0.04}s"
         tabindex="0"
         role="button"
         aria-label="Open lore entry: ${entry.title}">
      <span class="lore-card__icon">${entry.icon}</span>
      <span class="lore-card__category">${entry.category}</span>
      <h3 class="lore-card__title">${entry.title}</h3>
      <p class="lore-card__summary">${entry.summary}</p>
    </div>
  `).join('');

  // Bind click events
  grid.querySelectorAll('.lore-card').forEach(card => {
    card.addEventListener('click', () => openModal(card.dataset.loreId));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(card.dataset.loreId);
      }
    });
  });
}

// ─── MODAL ────────────────────────────────────────────────────────────────────
function openModal(entryId) {
  const entry = LORE_ENTRIES.find(e => e.id === entryId);
  if (!entry) return;

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', entry.title);

  const catKey = entry.categoryKey || 'ancient';
  const fullHtml = entry.full
    .split('\n\n')
    .filter(p => p.trim())
    .map(p => `<p>${p.trim()}</p>`)
    .join('');

  overlay.innerHTML = `
    <div class="modal-box parchment-card">
      <button class="modal-close" aria-label="Close">&times;</button>
      <span class="lore-modal-icon">${entry.icon}</span>
      <span class="lore-modal-category ${catKey}">${entry.category}</span>
      <h2 class="lore-modal-title">${entry.title}</h2>
      <div class="gold-rule"></div>
      <div class="lore-modal-content">${fullHtml}</div>
      <span class="lore-source-tag">// CAVE ARCHIVE — ${entry.category.toUpperCase()}</span>
    </div>
  `;

  document.body.appendChild(overlay);
  activeModal = overlay;

  // Focus trap
  const closeBtn = overlay.querySelector('.modal-close');
  closeBtn.focus();

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener('keydown', handleModalKey);

  // Prevent body scroll
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  if (!activeModal) return;
  activeModal.remove();
  activeModal = null;
  document.removeEventListener('keydown', handleModalKey);
  document.body.style.overflow = '';
}

function handleModalKey(e) {
  if (e.key === 'Escape') closeModal();
}

// ─── CATEGORY FILTERS ─────────────────────────────────────────────────────────
function initFilters() {
  const filterBar = document.getElementById('filter-bar');
  if (!filterBar) return;

  const categories = ['all', ...Object.keys(LORE_CATEGORIES)];

  filterBar.innerHTML = categories.map(cat => `
    <button class="filter-btn${cat === 'all' ? ' active' : ''}"
            data-category="${cat}">
      ${cat === 'all' ? 'All Entries' : cat}
    </button>
  `).join('');

  filterBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;

    filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.dataset.category;
    renderLoreGrid();
  });
}

// ─── SEARCH ──────────────────────────────────────────────────────────────────
function initSearch() {
  const input = document.getElementById('lore-search');
  if (!input) return;

  input.addEventListener('input', debounce(() => {
    searchQuery = input.value.toLowerCase().trim();
    renderLoreGrid();
  }, 200));
}

// ─── INIT ────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Lore page defaults to cave mode
  document.body.classList.add('cave-mode');

  initFilters();
  initSearch();
  renderLoreGrid();

  // Handle direct link to lore entry
  const loreId = getParam('entry');
  if (loreId) {
    setTimeout(() => openModal(loreId), 300);
  }
});