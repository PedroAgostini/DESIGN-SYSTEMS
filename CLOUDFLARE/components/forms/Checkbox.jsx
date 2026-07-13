import React, { useState } from 'react';

export function Checkbox({ label, checked, defaultChecked = false, onChange, disabled = false, style }) {
  const [internal, setInternal] = useState(defaultChecked);
  const [focus, setFocus] = useState(false);
  const isOn = checked !== undefined ? checked : internal;
  const toggle = (e) => {
    if (checked === undefined) setInternal(e.target.checked);
    onChange && onChange(e.target.checked);
  };
  return (
    <label style={{
      display: 'inline-flex', alignItems: 'center', gap: 10,
      fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--text-primary)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 'var(--opacity-disabled)' : 1, ...style,
    }}>
      <input
        type="checkbox" checked={isOn} disabled={disabled} onChange={toggle}
        onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
        style={{ position: 'absolute', opacity: 0, width: 1, height: 1 }}
      />
      <span aria-hidden="true" style={{
        width: 20, height: 20, borderRadius: 'var(--radius-xs)', flex: 'none',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        background: isOn ? 'var(--accent)' : 'var(--surface-card)',
        border: `1.5px solid ${isOn ? 'var(--accent)' : 'var(--border-strong)'}`,
        boxShadow: focus ? '0 0 0 3px color-mix(in oklab, var(--focus-ring) 30%, transparent)' : 'none',
        transition: 'background var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out)',
      }}>
        {isOn && (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 6.5L4.8 9.2 10 3.5" stroke="var(--text-on-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      {label}
    </label>
  );
}
