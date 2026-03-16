// progress.js — Page scroll progress bar

(function () {
  const fill = document.querySelector('.page-progress-fill');
  if (!fill) return;

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const pct = total > 0 ? (scrolled / total) * 100 : 0;
    fill.style.width = pct + '%';
  }, { passive: true });
})();
