import React, { useState } from 'react';

export function Tabs({ tabs = [], defaultTab = 0, onChange, style }) {
  const [idx, setIdx] = useState(defaultTab);
  const [hover, setHover] = useState(-1);
  const active = tabs[idx];
  return (
    <div style={{ fontFamily: 'var(--font-body)', ...style }}>
      <div role="tablist" style={{
        display: 'flex', gap: 4, borderBottom: '1px solid var(--border-subtle)',
      }}>
        {tabs.map((t, i) => {
          const on = i === idx;
          return (
            <button
              key={i}
              role="tab"
              aria-selected={on}
              onClick={() => { setIdx(i); onChange && onChange(i); }}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(-1)}
              style={{
                border: 'none', cursor: 'pointer',
                background: !on && hover === i ? 'var(--surface-inset)' : 'none',
                borderRadius: '8px 8px 0 0',
                fontFamily: 'inherit', fontSize: 15, fontWeight: on ? 600 : 500,
                color: on ? 'var(--text-primary)' : hover === i ? 'var(--text-primary)' : 'var(--text-secondary)',
                padding: '10px 16px', marginBottom: -1,
                borderBottom: `2px solid ${on ? 'var(--accent)' : 'transparent'}`,
                transition: 'color var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out)',
              }}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      {active && active.content !== undefined && (
        <div role="tabpanel" style={{ paddingTop: 20 }}>{active.content}</div>
      )}
    </div>
  );
}
