// globe.js — Animated spinning wireframe globe with crisis hotspots

(function () {
  const canvas = document.getElementById('globeCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const S = 420;
  canvas.width = S; canvas.height = S;
  const R = S * 0.42;
  const cx = S / 2, cy = S / 2;

  // Lat/lon grid lines
  const LAT_LINES  = 12;
  const LON_LINES  = 18;
  let rotAngle = 0;

  // Crisis hotspots [lat, lon, label, severity]
  const hotspots = [
    [  -70,   0,  'ANTARCTIC OZONE HOLE',  'critical' ],
    [  -15, -60,  'AMAZON DEFORESTATION',  'critical' ],
    [   60,  90,  'SIBERIAN PERMAFROST',   'high'     ],
    [   20,  80,  'INDIAN HEAT DOME',      'high'     ],
    [   30, 120,  'YANGTZE POLLUTION',     'severe'   ],
    [  -30, 150,  'GREAT BARRIER REEF',    'critical' ],
    [   70, -40,  'GREENLAND ICE MELT',    'critical' ],
    [    5,  20,  'CONGO BASIN LOSS',      'high'     ],
  ];

  function project(lat, lon, rot) {
    const phi   = (90 - lat) * Math.PI / 180;
    const theta = (lon + rot) * Math.PI / 180;
    const x3 = R * Math.sin(phi) * Math.cos(theta);
    const y3 = R * Math.cos(phi);
    const z3 = R * Math.sin(phi) * Math.sin(theta);
    return { x: cx + x3, y: cy - y3, z: z3 };
  }

  function drawGlobe(rot) {
    ctx.clearRect(0, 0, S, S);

    // Background glow
    const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.1);
    bg.addColorStop(0, 'rgba(0,30,50,0.4)');
    bg.addColorStop(0.7, 'rgba(0,10,20,0.2)');
    bg.addColorStop(1, 'transparent');
    ctx.fillStyle = bg;
    ctx.beginPath(); ctx.arc(cx, cy, R * 1.1, 0, Math.PI * 2); ctx.fill();

    // Globe fill
    const gf = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.3, 0, cx, cy, R);
    gf.addColorStop(0, 'rgba(0,60,90,0.3)');
    gf.addColorStop(1, 'rgba(0,10,25,0.5)');
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fillStyle = gf; ctx.fill();

    // Latitude lines
    for (let i = 1; i < LAT_LINES; i++) {
      const lat = -90 + (180 / LAT_LINES) * i;
      const phi = (90 - lat) * Math.PI / 180;
      const r2  = R * Math.sin(phi);
      const yp  = cy - R * Math.cos(phi);
      ctx.beginPath();
      ctx.ellipse(cx, yp, r2, r2 * 0.25, 0, 0, Math.PI * 2);
      const alpha = lat === 0 ? 0.25 : 0.06;
      ctx.strokeStyle = `rgba(0,255,231,${alpha})`;
      ctx.lineWidth = lat === 0 ? 1.5 : 0.5;
      ctx.stroke();
    }

    // Longitude lines
    for (let i = 0; i < LON_LINES; i++) {
      const lon = (360 / LON_LINES) * i + rot;
      const rad = lon * Math.PI / 180;
      ctx.beginPath();
      for (let j = 0; j <= 60; j++) {
        const lat2 = -90 + (180 / 60) * j;
        const phi2 = (90 - lat2) * Math.PI / 180;
        const x2 = cx + R * Math.sin(phi2) * Math.cos(rad);
        const y2 = cy - R * Math.cos(phi2);
        const z2 = R * Math.sin(phi2) * Math.sin(rad);
        const visible = z2 >= 0;
        if (j === 0) ctx.moveTo(x2, y2);
        else {
          if (visible) ctx.lineTo(x2, y2);
          else ctx.moveTo(x2, y2);
        }
      }
      ctx.strokeStyle = 'rgba(0,255,231,0.06)';
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }

    // Globe edge glow
    const eg = ctx.createRadialGradient(cx, cy, R * 0.7, cx, cy, R);
    eg.addColorStop(0, 'transparent');
    eg.addColorStop(1, 'rgba(0,255,231,0.15)');
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(0,255,231,0.4)';
    ctx.lineWidth = 1.5; ctx.stroke();

    // Hotspot dots
    hotspots.forEach((hs, idx) => {
      const [lat, lon, label, sev] = hs;
      const pt = project(lat, lon, rot);
      if (pt.z < 0) return; // backface cull

      const colors = {
        critical: ['rgba(255,44,44,0.9)', 'rgba(255,44,44,0.2)'],
        high:     ['rgba(255,136,0,0.9)',  'rgba(255,136,0,0.2)'],
        severe:   ['rgba(255,0,170,0.9)',  'rgba(255,0,170,0.2)'],
      };
      const [c1, c2] = colors[sev];
      const ping = (Date.now() / 1000 + idx) % 2;
      const pingR = ping * 18;
      const pingA = Math.max(0, 1 - ping / 2) * 0.5;

      // Ping ring
      ctx.beginPath(); ctx.arc(pt.x, pt.y, pingR, 0, Math.PI * 2);
      ctx.strokeStyle = c1.replace('0.9', String(pingA));
      ctx.lineWidth = 1; ctx.stroke();

      // Core dot
      ctx.beginPath(); ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = c1; ctx.fill();
      ctx.strokeStyle = '#000'; ctx.lineWidth = 0.5; ctx.stroke();

      // Glow
      const g2 = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, 14);
      g2.addColorStop(0, c1.replace('0.9', '0.4'));
      g2.addColorStop(1, 'transparent');
      ctx.beginPath(); ctx.arc(pt.x, pt.y, 14, 0, Math.PI * 2);
      ctx.fillStyle = g2; ctx.fill();
    });

    // Atmosphere haze
    const haze = ctx.createRadialGradient(cx, cy, R * 0.96, cx, cy, R * 1.15);
    haze.addColorStop(0, 'rgba(0,150,255,0.08)');
    haze.addColorStop(0.4, 'rgba(0,100,200,0.04)');
    haze.addColorStop(1, 'transparent');
    ctx.beginPath(); ctx.arc(cx, cy, R * 1.15, 0, Math.PI * 2);
    ctx.fillStyle = haze; ctx.fill();
  }

  function animate() {
    rotAngle += 0.12;
    if (rotAngle >= 360) rotAngle -= 360;
    drawGlobe(rotAngle);
    requestAnimationFrame(animate);
  }
  animate();
})();
