import React, { useState } from 'react';

export function Input({
  label, hint, error, prefix, mono = false, type = 'text',
  disabled = false, style, id, ...rest
}) {
  const [focus, setFocus] = useState(false);
  const inputId = id || (label ? 'in-' + label.toLowerCase().replace(/\W+/g, '-') : undefined);
  const borderColor = error ? 'var(--error-500)' : focus ? 'var(--focus-ring)' : 'var(--border-strong)';
  return (
    <label htmlFor={inputId} style={{ display: 'block', fontFamily: 'var(--font-body)', ...style }}>
      {label && (
        <span style={{ display: 'block', fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 6 }}>
          {label}
        </span>
      )}
      <span
        style={{
          display: 'flex', alignItems: 'center',
          background: disabled ? 'var(--surface-inset)' : 'var(--surface-card)',
          border: `1px solid ${borderColor}`,
          boxShadow: focus ? '0 0 0 3px color-mix(in oklab, var(--focus-ring) 25%, transparent)' : 'none',
          borderRadius: 'var(--radius-sm)',
          opacity: disabled ? 'var(--opacity-disabled)' : 1,
          transition: 'border-color var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out)',
        }}
      >
        {prefix && (
          <span style={{
            padding: '0 0 0 12px', fontFamily: 'var(--font-mono)', fontSize: 14,
            color: 'var(--text-muted)', whiteSpace: 'nowrap',
          }}>{prefix}</span>
        )}
        <input
          id={inputId}
          type={type}
          disabled={disabled}
          aria-invalid={!!error}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          style={{
            flex: 1, minWidth: 0, height: 42, padding: '0 12px',
            background: 'transparent', border: 'none', outline: 'none',
            fontFamily: mono ? 'var(--font-mono)' : 'var(--font-body)',
            fontSize: 15, color: 'var(--text-primary)',
          }}
          {...rest}
        />
      </span>
      {(error || hint) && (
        <span style={{
          display: 'block', marginTop: 6, fontSize: 13,
          color: error ? 'var(--error-600)' : 'var(--text-muted)',
        }}>
          {error || hint}
        </span>
      )}
    </label>
  );
}
