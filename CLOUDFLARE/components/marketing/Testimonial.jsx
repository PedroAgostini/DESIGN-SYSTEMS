import React, { useState, useEffect, useRef } from 'react';

/* Carrossel de depoimentos com seletor de logos (wordmarks tipográficos).
   Projetado para seções escuras (Void). */

export function Testimonial({ items = [], interval = 7000, autoPlay = true, style }) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef(null);
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (!autoPlay || paused || reduced || items.length < 2) return undefined;
    timer.current = setTimeout(() => setIdx((i) => (i + 1) % items.length), interval);
    return () => clearTimeout(timer.current);
  }, [idx, paused, autoPlay, interval, items.length, reduced]);

  if (!items.length) return null;
  const it = items[idx];

  return (
    <div
      style={{ fontFamily: 'var(--font-body)', ...style }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div role="tablist" aria-label="Depoimentos" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
        {items.map((x, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={i === idx}
            onClick={() => setIdx(i)}
            style={{
              fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13, letterSpacing: '0.03em',
              padding: '7px 14px', borderRadius: 'var(--radius-full)', cursor: 'pointer',
              background: i === idx ? 'var(--void-700)' : 'transparent',
              color: i === idx ? 'var(--fog-100)' : 'var(--fog-500)',
              border: `1px solid ${i === idx ? 'rgba(185,193,206,0.28)' : 'rgba(185,193,206,0.12)'}`,
              transition: 'all var(--dur-base) var(--ease-out)',
            }}
          >
            {x.company}
          </button>
        ))}
      </div>
      <figure
        aria-live="polite"
        style={{
          margin: 0, background: 'var(--void-850)', border: '1px dashed rgba(185,193,206,0.20)',
          borderRadius: 'var(--radius-lg)', padding: 'clamp(20px, 4vw, 36px)',
          display: 'grid', gridTemplateColumns: '1fr auto', gap: 24, alignItems: 'center',
        }}
      >
        <div>
          <blockquote style={{
            margin: 0, fontFamily: 'var(--font-display)', fontWeight: 500,
            fontSize: 'clamp(17px, 2vw, 22px)', lineHeight: 1.4, color: 'var(--fog-100)', letterSpacing: '-0.01em',
          }}>
            “{it.quote}”
          </blockquote>
          <figcaption style={{ marginTop: 16, fontSize: 13.5, color: 'var(--fog-500)' }}>
            <strong style={{ color: 'var(--fog-300)', fontWeight: 600 }}>{it.author}</strong>, {it.role}
          </figcaption>
        </div>
        <div aria-hidden="true" style={{
          fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 26, letterSpacing: '-0.02em',
          color: 'var(--fog-500)', whiteSpace: 'nowrap',
        }}>
          {it.company}
        </div>
      </figure>
    </div>
  );
}
