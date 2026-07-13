import React, { useState } from 'react';

export function Tag({ onRemove, children, style }) {
  const [hover, setHover] = useState(false);
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 500,
      padding: '4px 10px', borderRadius: 'var(--radius-xs)',
      background: 'var(--surface-inset)', color: 'var(--text-secondary)',
      border: '1px solid var(--border-subtle)', ...style,
    }}>
      {children}
      {onRemove && (
        <button
          onClick={onRemove}
          aria-label="Remover"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          style={{
            border: 'none', background: 'none', cursor: 'pointer', padding: 0,
            fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: 1,
            color: hover ? 'var(--text-primary)' : 'var(--text-muted)',
          }}
        >✕</button>
      )}
    </span>
  );
}
