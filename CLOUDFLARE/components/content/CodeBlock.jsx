import React, { useState } from 'react';

/* Realce mínimo por tipo de linha; sem lib externa. */
function renderLine(line, promptChar) {
  if (line.startsWith(promptChar)) {
    return (
      <>
        <span style={{ color: 'var(--signal-400)' }}>{promptChar}</span>
        <span style={{ color: 'var(--fog-100)' }}>{line.slice(promptChar.length)}</span>
      </>
    );
  }
  if (line.startsWith('#') || line.startsWith('//')) {
    return <span style={{ color: 'var(--fog-500)' }}>{line}</span>;
  }
  if (line.startsWith('✓')) {
    return <span style={{ color: 'var(--ok-500)' }}>{line}</span>;
  }
  return <span style={{ color: 'var(--fog-300)' }}>{line}</span>;
}

export function CodeBlock({ title, lang, lines = [], prompt = '❯', copyable = true, cursor = false, style }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard && navigator.clipboard.writeText(lines.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  return (
    <div style={{
      background: 'var(--void-900)', border: '1px solid rgba(185,193,206,0.14)',
      borderRadius: 'var(--radius-md)', overflow: 'hidden',
      fontFamily: 'var(--font-mono)', textAlign: 'left', ...style,
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px',
        borderBottom: '1px solid rgba(185,193,206,0.10)',
      }}>
        <span aria-hidden="true" style={{ display: 'flex', gap: 6 }}>
          {[0, 1, 2].map((i) => (
            <span key={i} style={{ width: 9, height: 9, borderRadius: '50%', background: 'var(--void-600)' }} />
          ))}
        </span>
        {title && <span style={{ fontSize: 12, color: 'var(--fog-500)', marginLeft: 4 }}>{title}</span>}
        <span style={{ flex: 1 }} />
        {lang && <span style={{ fontSize: 11, color: 'var(--fog-700)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{lang}</span>}
        {copyable && (
          <button
            onClick={copy}
            style={{
              border: 'none', background: 'none', cursor: 'pointer',
              fontFamily: 'inherit', fontSize: 11, letterSpacing: '0.06em',
              color: copied ? 'var(--ok-500)' : 'var(--fog-500)',
            }}
          >
            {copied ? 'COPIADO' : 'COPIAR'}
          </button>
        )}
      </div>
      <pre style={{ margin: 0, padding: '16px 18px', fontSize: 'var(--text-code)', lineHeight: 1.7, overflowX: 'auto' }}>
        {lines.map((l, i) => (
          <div key={i}>{renderLine(l, prompt)}</div>
        ))}
        {cursor && (
          <span aria-hidden="true" style={{
            display: 'inline-block', width: 8, height: 15, verticalAlign: 'text-bottom',
            background: 'var(--signal-400)', animation: 'ds-blink 1.1s step-end infinite',
          }} />
        )}
      </pre>
    </div>
  );
}
