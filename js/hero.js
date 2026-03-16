// hero.js — Particle field + stat counters

(function() {
  const canvas = document.getElementById('heroCanvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [], stars = [];

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
    initParticles();
  }

  function initParticles() {
    particles = [];
    stars = [];
    // Stars
    for (let i = 0; i < 200; i++) {
      stars.push({
        x: Math.random() * W, y: Math.random() * H,
        r: Math.random() * 1.5 + 0.2,
        a: Math.random(), da: (Math.random() - 0.5) * 0.01
      });
    }
    // Floating data particles
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 2 + 1,
        color: Math.random() > 0.5 ? '#00ffe7' : '#ff4b00',
        a: Math.random() * 0.6 + 0.2
      });
    }
  }

  function drawGrid() {
    ctx.strokeStyle = 'rgba(0,255,231,0.03)';
    ctx.lineWidth = 1;
    const sz = 80;
    for (let x = 0; x < W; x += sz) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 0; y < H; y += sz) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
  }

  let t = 0;
  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Background gradient
    const grad = ctx.createRadialGradient(W/2, H/2, 0, W/2, H/2, W * 0.7);
    grad.addColorStop(0, 'rgba(3, 21, 37, 0.8)');
    grad.addColorStop(1, 'rgba(2, 4, 8, 0.95)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    drawGrid();

    // Stars
    stars.forEach(s => {
      s.a += s.da;
      if (s.a <= 0 || s.a >= 1) s.da *= -1;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(200, 230, 255, ${s.a})`;
      ctx.fill();
    });

    // Particles + connections
    particles.forEach((p, i) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color.replace(')', `, ${p.a})`).replace('rgb', 'rgba').replace('#00ffe7', 'rgba(0,255,231,').replace('#ff4b00', 'rgba(255,75,0,');
      // Simplified color
      if (p.color === '#00ffe7') ctx.fillStyle = `rgba(0,255,231,${p.a})`;
      else ctx.fillStyle = `rgba(255,75,0,${p.a})`;
      ctx.fill();

      // Lines to nearby
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x, dy = p.y - q.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(0,255,231,${0.08 * (1 - dist/120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    });

    // Sweeping arc (like a radar)
    t += 0.005;
    const cx = W / 2, cy = H / 2;
    const maxR = Math.max(W, H) * 0.7;
    const sweep = ctx.createConicalGradient
      ? null : null; // Fallback: arc
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(t);
    const rg = ctx.createLinearGradient(0, -maxR, 0, 0);
    rg.addColorStop(0, 'rgba(0,255,231,0.0)');
    rg.addColorStop(1, 'rgba(0,255,231,0.04)');
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, maxR, -Math.PI/2, -Math.PI/2 + Math.PI/6);
    ctx.fillStyle = rg;
    ctx.fill();
    ctx.restore();

    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  draw();

  // Stat counters
  function animateCounter(el) {
    const target = parseFloat(el.dataset.target);
    const isDecimal = String(target).includes('.');
    const duration = 2500;
    const start = performance.now();
    function tick(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const val = target * ease;
      el.textContent = isDecimal ? val.toFixed(1) : Math.floor(val);
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const statsObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        statsObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stat-value[data-target]').forEach(el => statsObserver.observe(el));
})();
