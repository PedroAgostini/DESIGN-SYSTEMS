import React, { useState } from 'react';

export function TextLink({ href = '#', arrow = true, muted = false, children, style, ...rest }) {
  const [hover, setHover] = useState(false);
  return (
    <a
      href={href}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 15,
        color: muted ? 'var(--text-secondary)' : 'var(--link)',
        textDecoration: 'none',
        borderBottom: `1px solid ${hover ? 'currentColor' : 'transparent'}`,
        paddingBottom: 1,
        transition: 'color var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out)',
        ...(hover ? { color: muted ? 'var(--text-primary)' : 'var(--link-hover)' } : null),
        ...style,
      }}
      {...rest}
    >
      {children}
      {arrow && (
        <span
          aria-hidden="true"
          style={{
            display: 'inline-block', fontFamily: 'var(--font-mono)',
            transform: hover ? 'translateX(3px)' : 'none',
            transition: 'transform var(--dur-base) var(--ease-out)',
          }}
        >→</span>
      )}
    </a>
  );
}
