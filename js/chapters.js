/*
 * chapters.js
 * The Cave of All Things
 * Chapter map rendering, progress tracking display, timeline connector,
 * and localStorage-based completion state.
 */

// ─── RENDER CHAPTER CARDS ────────────────────────────────────────────────────
function renderChapterCards() {
  const grid = document.getElementById('chapters-grid');
  if (!grid) return;

  const progress = ProgressManager.getProgress();
  const currentId = ProgressManager.getCurrentChapter();

  grid.innerHTML = STORY_CHAPTERS.map((ch, i) => {
    const isComplete = !!progress[ch.id];
    const isCurrent = ch.id === currentId;
    const themeLabel = ch.theme.charAt(0).toUpperCase() + ch.theme.slice(1);

    return `
      <div class="chapter-card-large parchment-card animate-on-scroll stagger-${Math.min(i + 1, 5)}"
           data-chapter-id="${ch.id}">
        <div class="chapter-card-large__header">
          <span class="roman-numeral">Chapter ${toRoman(ch.id)}</span>
          <span class="badge badge-${ch.theme}">${themeLabel}</span>
          ${isComplete ? '<span class="chapter-seal">✦</span>' : ''}
          ${isCurrent && !isComplete ? '<span class="chapter-current-badge">Reading</span>' : ''}
        </div>
        <h2 class="chapter-card-large__title">${ch.title}</h2>
        <p class="chapter-card-large__summary">${ch.summary}</p>
        <div class="chapter-card-large__footer">
          <a href="reader.html?chapter=${ch.id}" class="btn btn-secondary chapter-read-btn">
            ${isComplete ? 'Read Again' : isCurrent ? 'Continue' : 'Begin'}
          </a>
          ${isComplete ? '<span class="chapter-complete-text">✦ Complete</span>' : ''}
        </div>
      </div>
    `;
  }).join('');

  // Bind card clicks
  grid.querySelectorAll('.chapter-card-large').forEach(card => {
    card.addEventListener('click', (e) => {
      if (!e.target.closest('a')) {
        const id = parseInt(card.dataset.chapterId, 10);
        window.location.href = `reader.html?chapter=${id}`;
      }
    });
  });
}

// ─── RENDER PROGRESS BAR ────────────────────────────────────────────────────
function renderProgressSummary() {
  const el = document.getElementById('overall-progress');
  if (!el) return;

  const completed = ProgressManager.getCompletedCount();
  const total = STORY_CHAPTERS.length;
  const pct = Math.round((completed / total) * 100);

  el.innerHTML = `
    <div class="progress-summary">
      <span class="progress-summary__text">${completed} of ${total} chapters read</span>
      <div class="progress-summary__bar">
        <div class="progress-summary__fill" style="width: ${pct}%"></div>
      </div>
      ${completed === total ? '<span class="progress-summary__complete">The story is complete. ✦</span>' : ''}
    </div>
  `;
}

// ─── INIT ────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderChapterCards();
  renderProgressSummary();
});