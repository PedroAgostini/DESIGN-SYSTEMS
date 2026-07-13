import React, { useState } from 'react';

export function Select({ label, options = [], disabled = false, style, id, ...rest }) {
  const [focus, setFocus] = useState(false);
  const selId = id || (label ? 'sel-' + label.toLowerCase().replace(/\W+/g, '-') : undefined);
  return (
    <label htmlFor={selId} style={{ display: 'block', fontFamily: 'var(--font-body)', ...style }}>
      {label && (
        <span style={{ display: 'block', fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 6 }}>
          {label}
        </span>
      )}
      <span style={{ position: 'relative', display: 'block' }}>
        <select
          id={selId}
          disabled={disabled}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          style={{
            width: '100%', height: 42, padding: '0 36px 0 12px',
            appearance: 'none', WebkitAppearance: 'none',
            background: disabled ? 'var(--surface-inset)' : 'var(--surface-card)',
            border: `1px solid ${focus ? 'var(--focus-ring)' : 'var(--border-strong)'}`,
            boxShadow: focus ? '0 0 0 3px color-mix(in oklab, var(--focus-ring) 25%, transparent)' : 'none',
            borderRadius: 'var(--radius-sm)', outline: 'none',
            fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--text-primary)',
            opacity: disabled ? 'var(--opacity-disabled)' : 1,
            cursor: disabled ? 'not-allowed' : 'pointer',
            transition: 'border-color var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out)',
          }}
          {...rest}
        >
          {options.map((o) => {
            const v = typeof o === 'string' ? { value: o, label: o } : o;
            return <option key={v.value} value={v.value}>{v.label}</option>;
          })}
        </select>
        <span aria-hidden="true" style={{
          position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
          fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)', pointerEvents: 'none',
        }}>▾</span>
      </span>
    </label>
  );
}
