export interface TickerProps {
  /** Itens exibidos em loop (mono uppercase, separados por ◆) */
  items: string[];
  /** dark (padrão) | flood (âmbar full-bleed) | light */
  tone?: 'dark' | 'flood' | 'light';
  /** Duração de um ciclo completo em segundos. Default: 32 */
  duration?: number;
  style?: React.CSSProperties;
}
