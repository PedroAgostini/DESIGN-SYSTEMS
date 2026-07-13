import React from 'react';

const TONES = {
  info: { fg: 'var(--info-600)', icon: 'ℹ' },
  ok: { fg: 'var(--ok-600)', icon: '✓' },
  warn: { fg: 'var(--warn-600)', icon: '▲' },
  error: { fg: 'var(--error-600)', icon: '✕' },
};

export function Alert({ tone = 'info', title, onClose, children, style }) {
  const t = TONES[tone] || TONES.info;
  return (
    <div role={tone === 'error' ? 'alert' : 'status'} style={{
      display: 'flex', gap: 12, alignItems: 'flex-start',
      padding: '14px 16px', borderRadius: 'var(--radius-sm)',
      background: `color-mix(in oklab, ${t.fg} 8%, var(--surface-card))`,
      border: `1px solid color-mix(in oklab, ${t.fg} 30%, transparent)`,
      fontFamily: 'var(--font-body)', ...style,
    }}>
      <span aria-hidden="true" style={{
        fontFamily: 'var(--font-mono)', fontSize: 13, lineHeight: '22px',
        color: t.fg, flex: 'none',
      }}>{t.icon}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        {title && <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.45 }}>{title}</div>}
        {children && <div style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.55, marginTop: title ? 2 : 0 }}>{children}</div>}
      </div>
      {onClose && (
        <button onClick={onClose} aria-label="Fechar" style={{
          border: 'none', background: 'none', cursor: 'pointer', padding: 0,
          fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)',
        }}>✕</button>
      )}
    </div>
  );
}
