import React, { useState } from 'react';

export function Tooltip({ content, side = 'top', children, style }) {
  const [show, setShow] = useState(false);
  const pos = {
    top: { bottom: '100%', left: '50%', transform: 'translate(-50%, -8px)' },
    bottom: { top: '100%', left: '50%', transform: 'translate(-50%, 8px)' },
    right: { left: '100%', top: '50%', transform: 'translate(8px, -50%)' },
    left: { right: '100%', top: '50%', transform: 'translate(-8px, -50%)' },
  }[side];
  return (
    <span
      style={{ position: 'relative', display: 'inline-flex', ...style }}
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      onFocus={() => setShow(true)}
      onBlur={() => setShow(false)}
    >
      {children}
      <span role="tooltip" aria-hidden={!show} style={{
        position: 'absolute', zIndex: 'var(--z-tooltip)', ...pos,
        background: 'var(--void-800)', color: 'var(--fog-100)',
        fontFamily: 'var(--font-body)', fontSize: 13, lineHeight: 1.45,
        padding: '7px 11px', borderRadius: 'var(--radius-sm)',
        border: '1px solid rgba(185,193,206,0.16)',
        boxShadow: 'var(--shadow-lg)',
        whiteSpace: 'nowrap', pointerEvents: 'none',
        opacity: show ? 1 : 0,
        transition: 'opacity var(--dur-fast) var(--ease-out)',
      }}>
        {content}
      </span>
    </span>
  );
}
