// atmosphere.js — Layer interactions + particles

(function() {
  // Inject pollution particles
  const cloud = document.getElementById('particleCloud');
  if (cloud) {
    for (let i = 0; i < 30; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      const size = Math.random() * 4 + 2;
      p.style.cssText = `
        width: ${size}px; height: ${size}px;
        left: ${20 + Math.random() * 60}%;
        bottom: ${10 + Math.random() * 30}%;
        background: ${Math.random() > 0.5 ? 'rgba(255,120,0,' : 'rgba(80,80,80,'}${Math.random() * 0.5 + 0.3});
        animation-duration: ${4 + Math.random() * 8}s;
        animation-delay: ${Math.random() * 5}s;
        --drift: ${(Math.random() - 0.5) * 80}px;
      `;
      cloud.appendChild(p);
    }
  }

  // Layer click → show detail card
  const layers = document.querySelectorAll('.atmo-layer');
  const cards  = document.querySelectorAll('.detail-card');

  layers.forEach(layer => {
    layer.addEventListener('click', () => {
      const key = layer.dataset.layer;
      cards.forEach(c => {
        c.classList.toggle('active', c.dataset.layer === key);
      });
    });
  });

  cards.forEach(card => {
    card.addEventListener('click', () => {
      cards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
    });
  });
})();
