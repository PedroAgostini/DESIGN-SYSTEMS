import React, { useState } from 'react';

const SIZES = {
  sm: { fontSize: 14, height: 34, padding: '0 14px' },
  md: { fontSize: 15, height: 42, padding: '0 20px' },
  lg: { fontSize: 16, height: 50, padding: '0 28px' },
};

function Spinner({ size = 14, color = 'currentColor' }) {
  return (
    <span
      aria-hidden="true"
      style={{
        width: size, height: size, borderRadius: '50%',
        border: `2px solid ${color}`, borderTopColor: 'transparent',
        display: 'inline-block', animation: 'ds-spin 0.7s linear infinite',
      }}
    />
  );
}

export function Button({
  variant = 'primary', size = 'md', loading = false, disabled = false,
  icon, children, style, ...rest
}) {
  const [hover, setHover] = useState(false);
  const [active, setActive] = useState(false);
  const [focus, setFocus] = useState(false);
  const s = SIZES[size] || SIZES.md;
  const off = disabled || loading;

  const ring = focus ? '0 0 0 2px var(--surface-page), 0 0 0 4px var(--focus-ring)' : null;
  const primShadow = !off && hover
    ? 'inset 0 1px 0 rgba(255,255,255,0.22), 0 6px 20px color-mix(in oklab, var(--signal-500) 35%, transparent)'
    : 'inset 0 1px 0 rgba(255,255,255,0.22), 0 1px 2px rgba(7,9,13,0.18)';

  const variants = {
    primary: {
      background: !off && hover ? 'var(--accent-strong)' : 'var(--accent)',
      color: 'var(--text-on-accent)',
      border: '1px solid transparent',
      boxShadow: [ring, primShadow].filter(Boolean).join(', '),
    },
    secondary: {
      background: !off && hover ? 'var(--surface-inset)' : 'transparent',
      color: 'var(--text-primary)',
      border: `1px solid ${!off && hover ? 'var(--border-strong)' : 'var(--border-strong)'}`,
      boxShadow: ring || 'none',
    },
    ghost: {
      background: !off && hover ? 'var(--surface-inset)' : 'transparent',
      color: !off && hover ? 'var(--text-primary)' : 'var(--text-secondary)',
      border: '1px solid transparent',
      boxShadow: ring || 'none',
    },
  };

  return (
    <button
      disabled={off}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setActive(false); }}
      onMouseDown={() => setActive(true)}
      onMouseUp={() => setActive(false)}
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        fontFamily: 'var(--font-body)', fontWeight: 600,
        fontSize: s.fontSize, height: s.height, padding: s.padding,
        borderRadius: 'var(--radius-sm)', whiteSpace: 'nowrap',
        cursor: off ? 'not-allowed' : 'pointer',
        opacity: disabled ? 'var(--opacity-disabled)' : 1,
        transform: active && !off ? 'translateY(1px)' : 'none',
        outline: 'none',
        transition: 'background var(--dur-base) var(--ease-out), transform var(--dur-fast) var(--ease-out), box-shadow var(--dur-base) var(--ease-out)',
        ...variants[variant],
        ...style,
      }}
      {...rest}
    >
      {loading ? <Spinner /> : icon}
      {children}
    </button>
  );
}
