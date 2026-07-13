Globo 3D pontilhado (canvas, projeção ortográfica) com PoPs pulsando — para heros e seções "malha global". Usar sobre fundo Void.

```jsx
<div style={{ background: 'var(--void-950)', borderRadius: 'var(--radius-xl)' }}>
  <Globe height={480} showLabels />
</div>
```

Rotação lenta contínua; `prefers-reduced-motion` congela em ângulo fixo. `markers={false}` para versão só-continentes.
