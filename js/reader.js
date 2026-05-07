/*
 * reader.js
 * The Cave of All Things
 * Story rendering, chapter navigation, lore word linking, slide-in lore panel,
 * and chapter theme transitions. Reads from story-data.js and lore-data.js.
 *
 * IDs expected in reader.html:
 *   #reader-sidebar         — aside element (sidebar)
 *   #sidebar-chapter-list   — nav inside sidebar
 *   #sidebar-toggle         — mobile toggle button
 *   #drawer-overlay         — mobile backdrop
 *   #chapter-header         — header element (fully replaced each load)
 *   #chapter-prose          — div where <p> paragraphs are appended
 *   #chapter-nav            — nav for prev/next buttons
 *   #topbar-chapter-title   — span showing current chapter name
 */

'use strict';

let currentChapterId = 1;

// ─── BOOT ────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const paramChapter = parseInt(getParam('chapter'), 10);
  currentChapterId = (paramChapter >= 1 && paramChapter <= STORY_CHAPTERS.length)
    ? paramChapter
    : getLastChapter();

  buildSidebar();
  renderChapter(currentChapterId);
  buildLorePanel();
  initSidebarToggle();
});

// ─── SIDEBAR ─────────────────────────────────────────────────────────────────
function buildSidebar() {
  const list = document.getElementById('sidebar-chapter-list');
  if (!list) return;
  list.innerHTML = '';

  STORY_CHAPTERS.forEach(ch => {
    const a = document.createElement('a');
    a.className = 'sidebar-chapter-item' + (isChapterComplete(ch.id) ? ' completed' : '');
    a.href = 'reader.html?chapter=' + ch.id;
    a.dataset.chapterId = ch.id;
    a.innerHTML = `
      <span class="sidebar-chapter-num">${toRoman(ch.id)}</span>
      <span class="sidebar-chapter-title">${ch.title}</span>`;
    a.addEventListener('click', e => {
      e.preventDefault();
      loadChapter(ch.id);
      // Close mobile sidebar if open
      const sidebar = document.getElementById('reader-sidebar');
      const overlay = document.getElementById('drawer-overlay');
      if (sidebar) sidebar.classList.remove('mobile-open');
      if (overlay) overlay.classList.remove('active');
    });
    list.appendChild(a);
  });
  updateSidebarActive(currentChapterId);
}

function updateSidebarActive(id) {
  document.querySelectorAll('.sidebar-chapter-item').forEach(item => {
    item.classList.toggle('active', parseInt(item.dataset.chapterId, 10) === id);
  });
}

// ─── RENDER CHAPTER ───────────────────────────────────────────────────────────
function renderChapter(chapterId) {
  const chapter = STORY_CHAPTERS.find(c => c.id === chapterId);
  if (!chapter) return;

  currentChapterId = chapterId;
  setLastChapter(chapterId);
  updateSidebarActive(chapterId);

  // Apply cave / medieval theme
  if (typeof applyChapterTheme === 'function') applyChapterTheme(chapterId);

  // Update URL without reload
  const url = new URL(window.location);
  url.searchParams.set('chapter', chapterId);
  window.history.replaceState({}, '', url);

  // ── Chapter header ─────────────────────────────────────────────────────────
  const headerEl = document.getElementById('chapter-header');
  if (headerEl) {
    const themeMap = { medieval: 'badge-medieval', cave: 'badge-cave', cosmic: 'badge-cosmic' };
    const labelMap = { medieval: 'Medieval', cave: 'The Cave', cosmic: 'Cosmic' };
    const badgeClass = themeMap[chapter.theme] || 'badge-medieval';
    const badgeLabel = labelMap[chapter.theme] || chapter.theme;

    headerEl.className = 'chapter-header animate-on-scroll visible';
    headerEl.innerHTML = `
      <span class="chapter-number-display">Chapter ${toRoman(chapterId)} &middot; ${chapterId} of ${STORY_CHAPTERS.length}</span>
      <h1 class="chapter-title-display">${chapter.title}</h1>
      <div class="chapter-theme-badge"><span class="badge ${badgeClass}">${badgeLabel}</span></div>
      <div class="gold-rule" aria-hidden="true"></div>`;
  }

  // ── Prose ──────────────────────────────────────────────────────────────────
  const proseEl = document.getElementById('chapter-prose');
  if (proseEl) {
    proseEl.innerHTML = '';
    // Strip [LORE:id] markers, split on double newlines
    const raw = chapter.content.replace(/\[LORE:[^\]]+\]/g, '').trim();
    raw.split(/\n\n+/).forEach((para, i) => {
      const text = para.trim();
      if (!text) return;
      const p = document.createElement('p');
      if (i === 0) p.classList.add('drop-cap');
      p.innerHTML = linkLoreWords(text);
      proseEl.appendChild(p);
    });
  }

  // ── Chapter nav ────────────────────────────────────────────────────────────
  buildChapterNav(chapterId);

  // ── Remove any old completion banner ──────────────────────────────────────
  const old = document.getElementById('complete-banner');
  if (old) old.remove();

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Mark complete after ~10 s of reading
  clearTimeout(window._completeTimer);
  window._completeTimer = setTimeout(() => {
    markChapterComplete(chapterId);
    // Update sidebar completed states
    document.querySelectorAll('.sidebar-chapter-item').forEach(item => {
      if (isChapterComplete(parseInt(item.dataset.chapterId, 10))) {
        item.classList.add('completed');
      }
    });
    if (chapterId === STORY_CHAPTERS.length) showCompleteBanner();
  }, 10000);
}

// ─── LORE WORD LINKING ────────────────────────────────────────────────────────
function linkLoreWords(text) {
  if (typeof LORE_WORD_MAP === 'undefined') return text;
  // Sort longest phrase first to avoid partial replacements
  const phrases = Object.keys(LORE_WORD_MAP).sort((a, b) => b.length - a.length);
  let processed = text;
  phrases.forEach(phrase => {
    const loreId = LORE_WORD_MAP[phrase];
    const esc = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp('(' + esc + ')', 'gi');
    processed = processed.replace(re, m =>
      `<span class="lore-link" data-lore-id="${loreId}" tabindex="0" role="button">${m}</span>`
    );
  });
  return processed;
}

// ─── CHAPTER NAVIGATION ───────────────────────────────────────────────────────
function buildChapterNav(chapterId) {
  const navEl = document.getElementById('chapter-nav');
  if (!navEl) return;

  const prev = STORY_CHAPTERS.find(c => c.id === chapterId - 1);
  const next = STORY_CHAPTERS.find(c => c.id === chapterId + 1);

  navEl.innerHTML = `
    <div style="flex:1">
      ${prev ? `
        <button class="btn-tab" onclick="loadChapter(${prev.id})" style="width:100%;text-align:left">
          <span class="chapter-nav__label">&#8592; Previous</span>
          <span class="chapter-nav__title">${prev.title}</span>
        </button>` : ''}
    </div>
    <div style="flex:1;text-align:right">
      ${next ? `
        <button class="btn-tab" onclick="loadChapter(${next.id})" style="width:100%;text-align:right">
          <span class="chapter-nav__label">Next &#8594;</span>
          <span class="chapter-nav__title">${next.title}</span>
        </button>` : ''}
    </div>`;
}

function loadChapter(id) {
  renderChapter(id);
}

// ─── COMPLETION BANNER ────────────────────────────────────────────────────────
function showCompleteBanner() {
  if (document.getElementById('complete-banner')) return;
  const banner = document.createElement('div');
  banner.id = 'complete-banner';
  banner.className = 'reading-complete animate-on-scroll';
  banner.innerHTML = `
    <div class="reading-complete__seal">&#10022;</div>
    <p class="reading-complete__text">The story is complete.<br>The cave goes dark. The knowledge is buried again.</p>
    <a href="chapters.html" class="btn btn-secondary" style="margin-right:1rem">All Chapters</a>
    <a href="lore.html" class="btn btn-primary">Enter the Codex</a>`;
  const navEl = document.getElementById('chapter-nav');
  if (navEl) navEl.parentElement.after(banner);
  setTimeout(() => banner.classList.add('visible'), 100);
}

// ─── INLINE LORE PANEL ────────────────────────────────────────────────────────
function buildLorePanel() {
  // Only build once
  if (document.getElementById('inline-lore-panel')) {
    _bindLorePanelEvents();
    return;
  }

  const panel = document.createElement('aside');
  panel.id = 'inline-lore-panel';
  panel.className = 'inline-lore-panel parchment-card';
  panel.setAttribute('aria-label', 'Lore entry');
  panel.setAttribute('aria-hidden', 'true');
  panel.innerHTML = `
    <button class="inline-lore-panel__close" id="lore-panel-close" aria-label="Close">&times;</button>
    <span class="inline-lore-panel__icon"  id="lore-panel-icon"></span>
    <span class="inline-lore-panel__category" id="lore-panel-category"></span>
    <h3 class="inline-lore-panel__title" id="lore-panel-title"></h3>
    <div class="gold-rule" aria-hidden="true"></div>
    <div class="inline-lore-panel__content" id="lore-panel-content"></div>
    <a href="lore.html" class="btn btn-secondary" style="margin-top:1.5rem;font-size:0.7rem">
      Full Entry in Codex &rarr;
    </a>`;
  document.body.appendChild(panel);
  _bindLorePanelEvents();
}

function _bindLorePanelEvents() {
  // Close button
  const closeBtn = document.getElementById('lore-panel-close');
  if (closeBtn) closeBtn.addEventListener('click', closeLorePanel);

  // Click outside
  document.addEventListener('click', e => {
    const panel = document.getElementById('inline-lore-panel');
    if (panel && panel.classList.contains('open') &&
        !panel.contains(e.target) &&
        !e.target.classList.contains('lore-link')) {
      closeLorePanel();
    }
  });

  // Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLorePanel();
  });

  // Delegated lore-link click
  document.addEventListener('click', e => {
    const link = e.target.closest('.lore-link');
    if (link) openLorePanel(link.dataset.loreId);
  });

  // Keyboard activate lore-link
  document.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('lore-link')) {
      e.preventDefault();
      openLorePanel(e.target.dataset.loreId);
    }
  });
}

function openLorePanel(loreId) {
  if (typeof LORE_ENTRIES === 'undefined') return;
  const entry = LORE_ENTRIES.find(e => e.id === loreId);
  if (!entry) return;

  document.getElementById('lore-panel-icon').textContent     = entry.icon;
  document.getElementById('lore-panel-category').textContent = entry.category;
  document.getElementById('lore-panel-title').textContent    = entry.title;
  document.getElementById('lore-panel-content').textContent  = entry.summary;

  const panel = document.getElementById('inline-lore-panel');
  panel.classList.add('open');
  panel.setAttribute('aria-hidden', 'false');

  // Notify overlay
  document.dispatchEvent(new Event('lore-panel-open'));
}

function closeLorePanel() {
  const panel = document.getElementById('inline-lore-panel');
  if (!panel) return;
  panel.classList.remove('open');
  panel.setAttribute('aria-hidden', 'true');
  document.dispatchEvent(new Event('lore-panel-close'));
}

// ─── MOBILE SIDEBAR TOGGLE ────────────────────────────────────────────────────
function initSidebarToggle() {
  const toggle  = document.getElementById('sidebar-toggle');
  const sidebar = document.getElementById('reader-sidebar');
  const overlay = document.getElementById('drawer-overlay');

  if (toggle && sidebar) {
    toggle.addEventListener('click', () => {
      const isOpen = sidebar.classList.toggle('mobile-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      if (overlay) overlay.classList.toggle('active', isOpen);
    });
  }

  if (overlay && sidebar) {
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('mobile-open');
      overlay.classList.remove('active');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    });
  }
}