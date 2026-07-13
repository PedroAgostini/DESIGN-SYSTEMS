import React, { useState } from 'react';

export function Accordion({ items = [], defaultOpen = -1, style }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{
      fontFamily: 'var(--font-body)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-md)', overflow: 'hidden',
      background: 'var(--surface-card)', ...style,
    }}>
      {items.map((it, i) => {
        const on = open === i;
        return (
          <div key={i} style={{ borderTop: i > 0 ? '1px solid var(--border-subtle)' : 'none' }}>
            <button
              aria-expanded={on}
              onClick={() => setOpen(on ? -1 : i)}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                gap: 16, padding: '18px 20px', border: 'none', background: 'none',
                cursor: 'pointer', textAlign: 'left',
                fontFamily: 'inherit', fontSize: 16, fontWeight: 600, color: 'var(--text-primary)',
              }}
            >
              {it.title}
              <span aria-hidden="true" style={{
                fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--text-muted)',
                transform: on ? 'rotate(45deg)' : 'none', flex: 'none',
                transition: 'transform var(--dur-base) var(--ease-out)',
              }}>+</span>
            </button>
            <div style={{
              display: 'grid', gridTemplateRows: on ? '1fr' : '0fr',
              transition: 'grid-template-rows var(--dur-slow) var(--ease-inout)',
            }}>
              <div style={{ overflow: 'hidden' }}>
                <div style={{
                  padding: '0 20px 18px', fontSize: 15, lineHeight: 1.6,
                  color: 'var(--text-secondary)',
                }}>
                  {it.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
