import React, { useState } from 'react';

export function Card({ interactive = false, inset = false, padding = 24, children, style, ...rest }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={interactive ? () => setHover(true) : undefined}
      onMouseLeave={interactive ? () => setHover(false) : undefined}
      style={{
        background: inset ? 'var(--surface-inset)' : 'var(--surface-card)',
        border: `1px solid ${hover ? 'color-mix(in oklab, var(--accent) 40%, var(--border-strong))' : 'var(--border-subtle)'}`,
        borderRadius: 'var(--radius-md)',
        padding,
        fontFamily: 'var(--font-body)', color: 'var(--text-primary)',
        boxShadow: hover ? 'var(--shadow-md), 0 0 0 3px color-mix(in oklab, var(--accent) 8%, transparent)' : 'var(--shadow-sm)',
        transform: hover ? 'translateY(-2px)' : 'none',
        cursor: interactive ? 'pointer' : 'default',
        transition: 'transform var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out)',
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
