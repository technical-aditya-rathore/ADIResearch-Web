// loader.js — Boot sequence animation

(function () {
  const loader = document.getElementById('loader');
  const fill = document.getElementById('loaderFill');
  const status = document.getElementById('loaderStatus');

  const steps = [
    'INITIALIZING EARTH CRISIS MONITOR...',
    'LOADING ATMOSPHERIC DATA...',
    'CALIBRATING OZONE SENSORS...',
    'SYNCING CLIMATE MODELS...',
    'RENDERING CRISIS VISUALIZATION...',
    'SYSTEM READY — ENTERING OBSERVATORY'
  ];

  let pct = 0;
  let stepIdx = 0;

  const interval = setInterval(() => {
    pct += Math.random() * 18 + 4;
    if (pct >= 100) pct = 100;
    fill.style.width = pct + '%';
    const si = Math.min(Math.floor((pct / 100) * steps.length), steps.length - 1);
    if (si !== stepIdx) { stepIdx = si; status.textContent = steps[stepIdx]; }
    if (pct >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.overflow = '';
      }, 700);
    }
  }, 120);

  // Prevent scroll while loading
  document.body.style.overflow = 'hidden';
})();
