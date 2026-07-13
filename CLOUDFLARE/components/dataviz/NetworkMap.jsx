import React, { useRef, useEffect } from 'react';

/* Mapa-múndi estilizado em dot-matrix (abstração proprietária, não cartografia exata). */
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

const NODES = [
  { x: 10, y: 4, label: 'Virgínia' },
  { x: 5, y: 3, label: 'São Francisco' },
  { x: 12, y: 11, label: 'São Paulo' },
  { x: 29, y: 3, label: 'Londres' },
  { x: 32, y: 4, label: 'Frankfurt' },
  { x: 31, y: 12, label: 'Lagos' },
  { x: 40, y: 8, label: 'Mumbai' },
  { x: 47, y: 9, label: 'Singapura' },
  { x: 53, y: 5, label: 'Tóquio' },
  { x: 47, y: 16, label: 'Sydney' },
];

const ROUTES = [
  [0, 3], [1, 8], [2, 5], [3, 4], [3, 6], [6, 7], [7, 8], [7, 9], [0, 2], [4, 6],
];

function cssVar(name, fallback) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v || fallback;
}

export function NetworkMap({ height = 380, animated = true, showLabels = false, style }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const run = animated && !reduced;

    const dotColor = 'rgba(139, 149, 167, 0.34)';
    const nodeColor = cssVar('--signal-500', '#E8A33D');
    const routeColor = 'rgba(112, 178, 197, 0.35)';
    const packetColor = cssVar('--pulse-400', '#6FB6CC');

    let raf = 0; let W = 0; let H = 0; let dpr = 1;
    const cols = MAP[0].length; const rows = MAP.length;
    const px = (gx) => (gx + 0.5) * (W / cols);
    const py = (gy) => (gy + 0.5) * (H / rows);

    function resize() {
      dpr = window.devicePixelRatio || 1;
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawBase(t) {
      ctx.clearRect(0, 0, W, H);
      // dots
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const c = MAP[y][x];
          if (c !== 'o' && c !== '.') continue;
          ctx.beginPath();
          ctx.arc(px(x), py(y), c === 'o' ? 1.6 : 1.0, 0, Math.PI * 2);
          ctx.fillStyle = dotColor;
          ctx.fill();
        }
      }
      // routes (arcos quadráticos)
      ROUTES.forEach(([a, b], i) => {
        const A = NODES[a]; const B = NODES[b];
        const ax = px(A.x), ay = py(A.y), bx = px(B.x), by = py(B.y);
        const mx = (ax + bx) / 2, my = (ay + by) / 2 - Math.abs(bx - ax) * 0.18 - 12;
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.quadraticCurveTo(mx, my, bx, by);
        ctx.strokeStyle = routeColor;
        ctx.lineWidth = 1;
        ctx.stroke();
        if (run) {
          // pacote percorrendo a rota
          const p = ((t / 2400) + i * 0.13) % 1;
          const q = 1 - p;
          const dx = q * q * ax + 2 * q * p * mx + p * p * bx;
          const dy = q * q * ay + 2 * q * p * my + p * p * by;
          ctx.beginPath();
          ctx.arc(dx, dy, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = packetColor;
          ctx.fill();
        }
      });
      // nós
      NODES.forEach((n, i) => {
        const x = px(n.x), y = py(n.y);
        const pulse = run ? 0.5 + 0.5 * Math.sin(t / 700 + i * 1.3) : 1;
        ctx.beginPath();
        ctx.arc(x, y, 6 + pulse * 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232, 163, 61, ${0.10 + pulse * 0.10})`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.fill();
        if (showLabels) {
          ctx.font = '10px "IBM Plex Mono", monospace';
          ctx.fillStyle = 'rgba(185, 193, 206, 0.75)';
          ctx.fillText(n.label, x + 8, y + 3);
        }
      });
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    if (run) {
      const loop = (t) => { drawBase(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    } else {
      drawBase(0);
    }
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [animated, showLabels]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Mapa da malha global Meridian: pontos de presença conectados por rotas de tráfego"
      style={{ width: '100%', height, display: 'block', ...style }}
    />
  );
}
