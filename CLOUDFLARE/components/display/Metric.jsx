import React, { useState, useEffect, useRef } from 'react';

export function Metric({ value = 0, decimals = 0, prefix = '', unit = '', label, trend, animate = true, size = 'md', style }) {
  const [display, setDisplay] = useState(animate ? 0 : value);
  const ref = useRef(null);
  const done = useRef(false);

  useEffect(() => {
    if (!animate) { setDisplay(value); return; }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) { setDisplay(value); return; }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || done.current) return;
      done.current = true;
      const t0 = performance.now();
      const dur = 600;
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        setDisplay(value * eased);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [value, animate]);

  const fontSize = size === 'lg' ? 'var(--text-metric)' : size === 'sm' ? '28px' : '40px';
  return (
    <div ref={ref} style={{ fontFamily: 'var(--font-display)', ...style }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
        <span style={{
          fontSize, fontWeight: 600, lineHeight: 1, letterSpacing: '-0.02em',
          color: 'var(--text-primary)', fontVariantNumeric: 'tabular-nums',
        }}>
          {prefix}{display.toLocaleString('pt-BR', { maximumFractionDigits: decimals, minimumFractionDigits: decimals })}
        </span>
        {unit && (
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9em', color: 'var(--accent-text)' }}>
            {unit}
          </span>
        )}
      </div>
      {label && (
        <div style={{
          marginTop: 8, fontFamily: 'var(--font-body)', fontSize: 14,
          color: 'var(--text-secondary)', lineHeight: 1.4,
        }}>
          {label}
          {trend && (
            <span style={{
              marginLeft: 8, fontFamily: 'var(--font-mono)', fontSize: 12,
              color: trend.startsWith('-') ? 'var(--error-600)' : 'var(--ok-600)',
            }}>{trend}</span>
          )}
        </div>
      )}
    </div>
  );
}
