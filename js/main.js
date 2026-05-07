/*
 * main.js
 * The Cave of All Things
 * Global initialization, theme management, shared utilities, and
 * the ProgressManager object used across all pages.
 * Runs on every page load.
 */

'use strict';

// ─── THEME MANAGEMENT ────────────────────────────────────────────────────────
const ThemeManager = {
  CAVE_CLASS: 'cave-mode',
  TRANSITION_CLASS: 'theme-transitioning',

  isCaveMode() {
    return document.body.classList.contains(this.CAVE_CLASS);
  },

  setCave(enable, animate = true) {
    if (animate) {
      document.body.classList.add(this.TRANSITION_CLASS);
      setTimeout(() => document.body.classList.remove(this.TRANSITION_CLASS), 500);
    }
    if (enable) {
      document.body.classList.add(this.CAVE_CLASS);
    } else {
      document.body.classList.remove(this.CAVE_CLASS);
    }
  },

  transitionToCave() {
    if (this.isCaveMode()) return;
    document.body.classList.add(this.TRANSITION_CLASS);
    setTimeout(() => {
      document.body.classList.add(this.CAVE_CLASS);
      document.body.classList.remove(this.TRANSITION_CLASS);
    }, 200);
  },

  transitionToMedieval() {
    if (!this.isCaveMode()) return;
    document.body.classList.add(this.TRANSITION_CLASS);
    setTimeout(() => {
      document.body.classList.remove(this.CAVE_CLASS);
      document.body.classList.remove(this.TRANSITION_CLASS);
    }, 200);
  }
};

// ─── PROGRESS MANAGER ────────────────────────────────────────────────────────
// Centralised localStorage wrapper used by chapters.js, reader.js, etc.
const ProgressManager = {
  STORAGE_KEY: 'cave_progress',
  LAST_KEY: 'cave_last_chapter',

  getProgress() {
    try {
      return JSON.parse(localStorage.getItem(this.STORAGE_KEY) || '{}');
    } catch {
      return {};
    }
  },

  setProgress(data) {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    } catch {}
  },

  markComplete(chapterId) {
    const p = this.getProgress();
    p[`chapter_${chapterId}`] = true;
    this.setProgress(p);
  },

  isComplete(chapterId) {
    return !!this.getProgress()[`chapter_${chapterId}`];
  },

  getCompletedCount() {
    const p = this.getProgress();
    return Object.values(p).filter(Boolean).length;
  },

  getCurrentChapter() {
    try {
      return parseInt(localStorage.getItem(this.LAST_KEY) || '1', 10);
    } catch {
      return 1;
    }
  },

  setCurrentChapter(id) {
    try {
      localStorage.setItem(this.LAST_KEY, String(id));
    } catch {}
  }
};

// ─── KEEP LEGACY GLOBALS FOR BACKWARD COMPATIBILITY ──────────────────────────
// (reader.js calls these directly too)
function getProgress()           { return ProgressManager.getProgress(); }
function setProgress(data)       { ProgressManager.setProgress(data); }
function markChapterComplete(id) { ProgressManager.markComplete(id); }
function isChapterComplete(id)   { return ProgressManager.isComplete(id); }
function getLastChapter()        { return ProgressManager.getCurrentChapter(); }
function setLastChapter(id)      { ProgressManager.setCurrentChapter(id); }

// ─── UTILITY: GET URL PARAM ───────────────────────────────────────────────────
function getParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}

// ─── UTILITY: DEBOUNCE ────────────────────────────────────────────────────────
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// ─── UTILITY: ROMAN NUMERALS ──────────────────────────────────────────────────
function toRoman(n) {
  const vals = [1000,900,500,400,100,90,50,40,10,9,5,4,1];
  const syms = ['M','CM','D','CD','C','XC','L','XL','X','IX','V','IV','I'];
  let result = '';
  for (let i = 0; i < vals.length; i++) {
    while (n >= vals[i]) { result += syms[i]; n -= vals[i]; }
  }
  return result;
}

// ─── UTILITY: SANITIZE HTML ───────────────────────────────────────────────────
function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ─── NAV ACTIVE STATE ─────────────────────────────────────────────────────────
function setActiveNavLink() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href') || '';
    link.classList.toggle('active', href.includes(path) && path !== '');
  });
}

// ─── VIGNETTE ─────────────────────────────────────────────────────────────────
function injectVignette() {
  if (!document.querySelector('.vignette')) {
    const v = document.createElement('div');
    v.className = 'vignette';
    document.body.appendChild(v);
  }
}

// ─── SHARED NAV ──────────────────────────────────────────────────────────────
function injectNav() {
  const existing = document.querySelector('.site-nav');
  if (existing) { setActiveNavLink(); return; }
  const nav = document.createElement('nav');
  nav.className = 'site-nav';
  nav.innerHTML = `
    <a href="index.html" class="logo">The Cave</a>
    <div class="nav-links">
      <a href="index.html"    class="nav-link">Home</a>
      <a href="chapters.html" class="nav-link">Chapters</a>
      <a href="reader.html"   class="nav-link">Read</a>
      <a href="lore.html"     class="nav-link">Codex</a>
    </div>`;
  document.body.prepend(nav);
  setActiveNavLink();
}

// ─── GLOBAL INIT ──────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  injectVignette();
  injectNav();
});