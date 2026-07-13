Botão de ação; use `primary` (âmbar Signal) no máximo uma vez por vista, `secondary` para ações de apoio, `ghost` para ações discretas.

```jsx
<Button variant="primary" size="lg">Começar grátis</Button>
<Button variant="secondary">Falar com vendas</Button>
<Button variant="ghost" size="sm">Cancelar</Button>
<Button loading>Propagando…</Button>
```

Estados: hover (fundo sobe um degrau), active (translateY 1px), focus (anel Pulse 2px), disabled (opacity .45), loading (spinner).
