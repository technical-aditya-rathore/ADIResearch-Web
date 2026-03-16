// ozone.js — Ozone hole animated canvas

(function() {
  const canvas = document.getElementById('ozoneCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  let t = 0;

  function draw() {
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    // Background
    ctx.fillStyle = '#020a10';
    ctx.fillRect(0, 0, W, H);

    // Ozone rings (healthy → depleted from outside in)
    const cx = W / 2, cy = H / 2;
    const maxR = Math.min(W, H) * 0.45;
    const layers = 8;

    for (let i = layers; i >= 0; i--) {
      const ratio = i / layers;
      const r = maxR * ratio;
      const wobble = Math.sin(t * 0.8 + i * 0.5) * 6;
      const isHole = ratio > 0.55;

      ctx.beginPath();
      ctx.arc(cx, cy, r + wobble, 0, Math.PI * 2);
      if (isHole) {
        // Thinning / hole region
        const alpha = 0.1 + ratio * 0.1;
        ctx.strokeStyle = `rgba(255, 60, 0, ${alpha})`;
        ctx.lineWidth = 6;
        ctx.stroke();
        // Crack effect
        for (let crack = 0; crack < 3; crack++) {
          const angle = t * 0.5 + crack * (Math.PI * 2 / 3) + i * 0.3;
          const len = r * 0.15;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r);
          ctx.lineTo(cx + Math.cos(angle) * (r + len), cy + Math.sin(angle) * (r + len));
          ctx.strokeStyle = `rgba(255, 100, 0, ${0.3 + Math.sin(t * 2 + crack) * 0.2})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      } else {
        // Healthy ozone
        const alpha = 0.15 + (1 - ratio) * 0.25;
        ctx.strokeStyle = `rgba(0, 180, 255, ${alpha})`;
        ctx.lineWidth = 4;
        ctx.stroke();
      }
    }

    // UV rays penetrating
    const numRays = 5;
    for (let i = 0; i < numRays; i++) {
      const phase = t * 0.5 + i * (Math.PI * 2 / numRays);
      const rx = cx + Math.cos(phase) * maxR * 0.7;
      const ry1 = 0;
      const ry2 = cy + Math.sin(phase) * maxR * 0.3;
      const alpha = 0.3 + Math.sin(t + i) * 0.2;

      const rg = ctx.createLinearGradient(rx, ry1, rx, ry2);
      rg.addColorStop(0, `rgba(255, 220, 0, ${alpha})`);
      rg.addColorStop(0.5, `rgba(255, 100, 0, ${alpha * 0.6})`);
      rg.addColorStop(1, 'rgba(255, 50, 0, 0)');

      ctx.beginPath();
      ctx.moveTo(rx - 1, ry1); ctx.lineTo(rx + 1, ry1);
      ctx.lineTo(rx + 3, ry2); ctx.lineTo(rx - 3, ry2);
      ctx.closePath();
      ctx.fillStyle = rg;
      ctx.fill();
    }

    // Earth
    const earthR = maxR * 0.18;
    const eg = ctx.createRadialGradient(cx - earthR * 0.3, cy - earthR * 0.3, 0, cx, cy, earthR);
    eg.addColorStop(0, '#1a6b4a');
    eg.addColorStop(0.5, '#0a3a28');
    eg.addColorStop(1, '#031810');
    ctx.beginPath();
    ctx.arc(cx, cy, earthR, 0, Math.PI * 2);
    ctx.fillStyle = eg;
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,200,100,0.4)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Label
    ctx.fillStyle = 'rgba(0,255,231,0.7)';
    ctx.font = `10px 'Share Tech Mono', monospace`;
    ctx.textAlign = 'center';
    ctx.fillText('OZONE LAYER CROSS-SECTION', cx, 20);

    const holeSize = 60 + Math.sin(t * 0.3) * 5;
    ctx.fillStyle = 'rgba(255,60,0,0.8)';
    ctx.fillText(`HOLE AREA: ~${holeSize.toFixed(0)}% DEPLETED`, cx, H - 14);

    t += 0.02;
    requestAnimationFrame(draw);
  }

  draw();
})();
