export interface GlobeProps {
  /** Altura do canvas em px. Default: 480 */
  height?: number;
  /** Rotação e pulso ativos (respeita prefers-reduced-motion). Default: true */
  animated?: boolean;
  /** Exibe os pontos de presença (âmbar com glow). Default: true */
  markers?: boolean;
  /** Labels mono das cidades nos PoPs frontais. Default: false */
  showLabels?: boolean;
  /** Velocidade relativa de rotação. Default: 0.05 */
  speed?: number;
  style?: React.CSSProperties;
}
