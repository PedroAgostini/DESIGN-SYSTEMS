import React, { useState } from 'react';

export function Switch({ label, checked, defaultChecked = false, onChange, disabled = false, style }) {
  const [internal, setInternal] = useState(defaultChecked);
  const [focus, setFocus] = useState(false);
  const isOn = checked !== undefined ? checked : internal;
  const toggle = () => {
    if (disabled) return;
    const next = !isOn;
    if (checked === undefined) setInternal(next);
    onChange && onChange(next);
  };
  return (
    <label style={{
      display: 'inline-flex', alignItems: 'center', gap: 10,
      fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--text-primary)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 'var(--opacity-disabled)' : 1, ...style,
    }}>
      <button
        role="switch" aria-checked={isOn} disabled={disabled} onClick={toggle}
        onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
        style={{
          width: 44, height: 24, borderRadius: 'var(--radius-full)', border: 'none',
          padding: 2, flex: 'none', cursor: 'inherit',
          background: isOn ? 'var(--accent)' : 'var(--border-strong)',
          boxShadow: focus ? '0 0 0 3px color-mix(in oklab, var(--focus-ring) 30%, transparent)' : 'none',
          outline: 'none',
          transition: 'background var(--dur-base) var(--ease-out)',
        }}
      >
        <span style={{
          display: 'block', width: 20, height: 20, borderRadius: '50%',
          background: '#fff', boxShadow: 'var(--shadow-sm)',
          transform: isOn ? 'translateX(20px)' : 'none',
          transition: 'transform var(--dur-base) var(--ease-out)',
        }} />
      </button>
      {label}
    </label>
  );
}
