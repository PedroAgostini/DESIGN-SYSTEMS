/** Superfície de card padrão; profundidade vem de borda + fundo, sombra discreta. */
export interface CardProps {
  /** Hover: borda acende + translateY(-2px) */
  interactive?: boolean;
  /** Fundo rebaixado (surface-inset) */
  inset?: boolean;
  /** Padding interno em px (padrão 24) */
  padding?: number | string;
  children?: React.ReactNode;
}
