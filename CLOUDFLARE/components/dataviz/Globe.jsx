import React, { useRef, useEffect } from 'react';

/* Globo 3D pontilhado (dot-matrix proprietário) com pontos de presença.
   Projeção ortográfica, rotação lenta, graticule sutil. Canvas puro. */

const MAP = [
  '                                                                ',
  '        . .oo.           .o.. .o..ooooooooooooooo..             ',
  '   .ooooooooooo.        ooo  .ooooooooooooooooooooooooo.        ',
  '  .oooooooooooooo       oo  .ooooooooooooooooooooooooooooo      ',
  '  oooooooooooooooo          ooooooooooooooooooooooooooooooo     ',
  '   ooooooooooooooo          oooooooooooooooooooooooooooooo      ',
  '    oooooooooooo.           .ooooo..ooooooooooooooo.ooooo       ',
  '     oooooooooo              .oooo.  ooooooooooooo   .oo.       ',
  '      ooooooo.                oooo    ooooooooooo      o        ',
  '       ooooo                 ooooo.    .oooooooo.               ',
  '        .oo.  .o.           ooooooo      ooo .oo                ',
  '         o   .ooo.         ooooooooo      o    .o.   .          ',
  '             ooooo.        oooooooooo          .oo   o          ',
  '            .oooooo        .ooooooooo               .o.         ',
  '            ooooooo         .ooooooo         .                  ',
  '            .oooooo          .ooooo         .ooo.  .o           ',
  '             ooooo            .ooo          oooooo  o           ',
  '             .ooo.             .o.          ooooooo             ',
  '              ooo               o            oooo.              ',
  '              .o.                              ..                ',
  '               o                                                ',
];

const POPS = [
  { lat: 38, lon: -77, label: 'Virgínia' },
  { lat: 37, lon: -122, label: 'São Francisco' },
  { lat: -23, lon: -46, label: 'São Paulo' },
  { lat: 51, lon: 0, label: 'Londres' },
  { lat: 50, lon: 8, label: 'Frankfurt' },
  { lat: 6, lon: 3, label: 'Lagos' },
  { lat: 19, lon: 72, label: 'Mumbai' },
  { lat: 1, lon: 103, label: 'Singapura' },
  { lat: 35, lon: 139, label: 'Tóquio' },
  { lat: -33, lon: 151, label: 'Sydney' },
];

const D2R = Math.PI / 180;

function buildPoints() {
  const pts = [];
  const rows = MAP.length; const cols = MAP[0].length;
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const c = MAP[y][x];
      if (c !== 'o' && c !== '.') continue;
      const lon = (x / cols) * 360 - 180;
      const lat = 78 - (y / rows) * 140;
      pts.push({ lat: lat * D2R, lon: lon * D2R, big: c === 'o' });
    }
  }
  return pts;
}

function buildGraticule() {
  const pts = [];
  for (let lon = -180; lon < 180; lon += 30) {
    for (let lat = -80; lat <= 80; lat += 3) pts.push({ lat: lat * D2R, lon: lon * D2R });
  }
  for (let lat = -60; lat <= 60; lat += 30) {
    for (let lon = -180; lon < 180; lon += 3) pts.push({ lat: lat * D2R, lon: lon * D2R });
  }
  return pts;
}

function cssVar(name, fallback) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v || fallback;
}

export function Globe({ height = 480, animated = true, markers = true, showLabels = false, speed = 0.05, style }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const run = animated && !reduced;

    const landColor = cssVar('--signal-500', '#E8A33D');
    const nodeGlow = 'rgba(232, 163, 61, 0.16)';
    const tilt = -12 * D2R;
    const cosT = Math.cos(tilt), sinT = Math.sin(tilt);
    const land = buildPoints();
    const grat = buildGraticule();

    let raf = 0; let W = 0; let H = 0;

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function project(lat, lon, theta, R, cx, cy) {
      const cl = Math.cos(lat);
      const x1 = cl * Math.sin(lon + theta);
      const y1 = Math.sin(lat);
      const z1 = cl * Math.cos(lon + theta);
      const y2 = y1 * cosT - z1 * sinT;
      const z2 = y1 * sinT + z1 * cosT;
      return { x: cx + R * x1, y: cy - R * y2, z: z2 };
    }

    function draw(t) {
      ctx.clearRect(0, 0, W, H);
      const cx = W / 2; const cy = H / 2;
      const R = Math.min(W, H) * 0.44;
      const theta = run ? (t / 1000) * speed * Math.PI * 2 * 0.1 + 0.6 : 0.6;

      // contorno da esfera
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(139, 149, 167, 0.18)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // graticule
      for (let i = 0; i < grat.length; i++) {
        const p = project(grat[i].lat, grat[i].lon, theta, R, cx, cy);
        if (p.z <= 0) continue;
        ctx.fillStyle = `rgba(139, 149, 167, ${0.10 * p.z})`;
        ctx.fillRect(p.x, p.y, 1, 1);
      }

      // continentes (frente acesa, verso fantasma)
      for (let i = 0; i < land.length; i++) {
        const q = land[i];
        const p = project(q.lat, q.lon, theta, R, cx, cy);
        const r = q.big ? 1.7 : 1.1;
        if (p.z > 0) {
          const a = 0.16 + 0.5 * p.z;
          ctx.fillStyle = `rgba(232, 163, 61, ${a * 0.55})`;
          ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill();
        } else {
          ctx.fillStyle = 'rgba(232, 163, 61, 0.05)';
          ctx.beginPath(); ctx.arc(p.x, p.y, r * 0.8, 0, Math.PI * 2); ctx.fill();
        }
      }

      // pontos de presença
      if (markers) {
        for (let i = 0; i < POPS.length; i++) {
          const m = POPS[i];
          const p = project(m.lat * D2R, m.lon * D2R, theta, R, cx, cy);
          if (p.z <= 0.05) continue;
          const pulse = run ? 0.5 + 0.5 * Math.sin(t / 700 + i * 1.3) : 1;
          ctx.beginPath(); ctx.arc(p.x, p.y, 6 + pulse * 3, 0, Math.PI * 2);
          ctx.fillStyle = nodeGlow; ctx.fill();
          ctx.beginPath(); ctx.arc(p.x, p.y, 2.6, 0, Math.PI * 2);
          ctx.fillStyle = landColor; ctx.fill();
          if (showLabels && p.z > 0.45) {
            ctx.font = '10px "IBM Plex Mono", monospace';
            ctx.fillStyle = `rgba(185, 193, 206, ${0.8 * p.z})`;
            ctx.fillText(m.label, p.x + 8, p.y + 3);
          }
        }
      }
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    if (run) {
      const loop = (t) => { draw(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    } else {
      draw(0);
    }
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [animated, markers, showLabels, speed]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Globo terrestre pontilhado com pontos de presença da malha Meridian"
      style={{ width: '100%', height, display: 'block', ...style }}
    />
  );
}
