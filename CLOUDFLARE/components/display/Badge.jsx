import React from 'react';

const TONES = {
  neutral: { bg: 'var(--surface-inset)', fg: 'var(--text-secondary)', bd: 'var(--border-subtle)' },
  signal: { bg: 'color-mix(in oklab, var(--signal-500) 14%, transparent)', fg: 'var(--accent-text)', bd: 'color-mix(in oklab, var(--signal-500) 35%, transparent)' },
  ok: { bg: 'color-mix(in oklab, var(--ok-500) 14%, transparent)', fg: 'var(--ok-600)', bd: 'color-mix(in oklab, var(--ok-500) 35%, transparent)' },
  warn: { bg: 'color-mix(in oklab, var(--warn-500) 16%, transparent)', fg: 'var(--warn-600)', bd: 'color-mix(in oklab, var(--warn-500) 40%, transparent)' },
  error: { bg: 'color-mix(in oklab, var(--error-500) 12%, transparent)', fg: 'var(--error-600)', bd: 'color-mix(in oklab, var(--error-500) 32%, transparent)' },
  info: { bg: 'color-mix(in oklab, var(--info-500) 14%, transparent)', fg: 'var(--info-600)', bd: 'color-mix(in oklab, var(--info-500) 35%, transparent)' },
};

export function Badge({ tone = 'neutral', dot = false, children, style }) {
  const t = TONES[tone] || TONES.neutral;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 500,
      letterSpacing: '0.06em', textTransform: 'uppercase',
      padding: '3px 10px', borderRadius: 'var(--radius-full)',
      background: t.bg, color: t.fg, border: `1px solid ${t.bd}`,
      whiteSpace: 'nowrap', ...style,
    }}>
      {dot && <span aria-hidden="true" style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor' }} />}
      {children}
    </span>
  );
}
