// impacts.js — Animate impact meter bars on scroll

(function() {
  const fills = document.querySelectorAll('.impact-fill');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target;
        const w = el.style.getPropertyValue('--w') || '0%';
        el.style.width = w;
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.3 });

  fills.forEach(f => {
    f.style.width = '0';
    observer.observe(f);
  });

  // Terminal lines stagger
  const tLines = document.querySelectorAll('.t-line');
  const termObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        tLines.forEach((line, i) => {
          line.style.animationDelay = `${i * 0.18}s`;
        });
        termObserver.disconnect();
      }
    });
  }, { threshold: 0.2 });

  const terminal = document.querySelector('.data-terminal');
  if (terminal) termObserver.observe(terminal);
})();
