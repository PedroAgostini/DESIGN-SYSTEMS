import React, { useState } from 'react';

/* Card de tier (programas de créditos, planos por estágio).
   Valor gigante em display; listas de critérios e benefícios em mono/corpo. */

export function TierCard({ name, value, desc, criteria = [], benefits = [], featured = false, style }) {
  const [hover, setHover] = useState(false);
  const Item = ({ children, accent }) => (
    <li style={{ display: 'flex', gap: 9, alignItems: 'baseline', fontSize: 13.5, color: 'var(--fog-300)', lineHeight: 1.5 }}>
      <span aria-hidden="true" style={{ color: accent ? 'var(--signal-400)' : 'var(--ok-500)', fontFamily: 'var(--font-mono)', flex: 'none' }}>✓</span>
      {children}
    </li>
  );
  const Label = ({ children }) => (
    <p style={{
      fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.12em', textTransform: 'uppercase',
      color: 'var(--fog-500)', margin: '0 0 10px', paddingTop: 16, borderTop: '1px solid rgba(185,193,206,0.12)',
    }}>{children}</p>
  );
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: 'var(--void-850)', borderRadius: 'var(--radius-lg)', padding: '28px 24px',
        border: `1px solid ${featured || hover ? 'color-mix(in oklab, var(--signal-500) 55%, transparent)' : 'rgba(185,193,206,0.14)'}`,
        transform: hover ? 'translateY(-2px)' : 'none',
        transition: 'border-color var(--dur-base) var(--ease-out), transform var(--dur-base) var(--ease-out)',
        fontFamily: 'var(--font-body)', textAlign: 'center', ...style,
      }}
    >
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--fog-500)', margin: '0 0 8px' }}>{name}</p>
      <div style={{
        fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(36px, 4vw, 52px)', lineHeight: 1,
        letterSpacing: '-0.02em', color: 'var(--signal-400)', fontVariantNumeric: 'tabular-nums', marginBottom: 14,
      }}>{value}</div>
      {desc && <p style={{ margin: '0 0 18px', fontSize: 13.5, lineHeight: 1.55, color: 'var(--fog-300)' }}>{desc}</p>}
      <div style={{ textAlign: 'left' }}>
        {criteria.length > 0 && (
          <>
            <Label>Critérios</Label>
            <ul style={{ listStyle: 'none', margin: '0 0 6px', padding: 0, display: 'flex', flexDirection: 'column', gap: 7 }}>
              {criteria.map((c, i) => <Item key={i} accent>{c}</Item>)}
            </ul>
          </>
        )}
        {benefits.length > 0 && (
          <>
            <Label>Benefícios</Label>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 7 }}>
              {benefits.map((b, i) => <Item key={i}>{b}</Item>)}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
