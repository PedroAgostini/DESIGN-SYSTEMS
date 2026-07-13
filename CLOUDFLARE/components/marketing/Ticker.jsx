import React from 'react';

/* Marquee de capacidades — rodapé de hero ou faixa de campanha.
   Requer @keyframes ds-ticker (tokens/motion.css). */

const TONES = {
  dark: { background: 'var(--void-950)', color: 'var(--fog-300)', border: '1px solid rgba(185,193,206,0.12)' },
  flood: { background: 'var(--surface-flood)', color: 'var(--text-on-flood)', border: 'none' },
  light: { background: 'var(--paper-100)', color: 'var(--ink-600)', border: '1px solid var(--border-subtle)' },
};

export function Ticker({ items = [], tone = 'dark', duration = 32, style }) {
  const t = TONES[tone] || TONES.dark;
  const row = items.map((it, i) => (
    <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 28 }}>
      <span>{it}</span>
      <span aria-hidden="true" style={{ opacity: 0.45, fontSize: '0.7em' }}>◆</span>
    </span>
  ));
  return (
    <div
      role="marquee"
      aria-label={items.join(' · ')}
      style={{
        overflow: 'hidden', whiteSpace: 'nowrap', padding: '11px 0',
        fontFamily: 'var(--font-mono)', fontSize: 12.5, letterSpacing: '0.06em', textTransform: 'uppercase',
        borderTop: t.border === 'none' ? undefined : t.border,
        borderBottom: t.border === 'none' ? undefined : t.border,
        background: t.background, color: t.color, ...style,
      }}
    >
      <div style={{
        display: 'inline-flex', gap: 28, width: 'max-content',
        animation: `ds-ticker ${duration}s linear infinite`,
      }}>
        {row}
        <span aria-hidden="true" style={{ display: 'inline-flex', gap: 28 }}>{row}</span>
      </div>
    </div>
  );
}
