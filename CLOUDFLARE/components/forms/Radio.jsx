import React, { useState } from 'react';

export function Radio({ label, name, value, checked, defaultChecked = false, onChange, disabled = false, style }) {
  const [internal, setInternal] = useState(defaultChecked);
  const [focus, setFocus] = useState(false);
  const isOn = checked !== undefined ? checked : internal;
  return (
    <label style={{
      display: 'inline-flex', alignItems: 'center', gap: 10,
      fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--text-primary)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 'var(--opacity-disabled)' : 1, ...style,
    }}>
      <input
        type="radio" name={name} value={value} checked={isOn} disabled={disabled}
        onChange={(e) => { if (checked === undefined) setInternal(e.target.checked); onChange && onChange(value); }}
        onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
        style={{ position: 'absolute', opacity: 0, width: 1, height: 1 }}
      />
      <span aria-hidden="true" style={{
        width: 20, height: 20, borderRadius: '50%', flex: 'none',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        background: 'var(--surface-card)',
        border: `1.5px solid ${isOn ? 'var(--accent)' : 'var(--border-strong)'}`,
        boxShadow: focus ? '0 0 0 3px color-mix(in oklab, var(--focus-ring) 30%, transparent)' : 'none',
        transition: 'border-color var(--dur-fast) var(--ease-out)',
      }}>
        <span style={{
          width: 10, height: 10, borderRadius: '50%',
          background: 'var(--accent)',
          transform: isOn ? 'scale(1)' : 'scale(0)',
          transition: 'transform var(--dur-fast) var(--ease-out)',
        }} />
      </span>
      {label}
    </label>
  );
}
