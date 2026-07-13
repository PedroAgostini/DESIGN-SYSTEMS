/** Mapa-múndi dot-matrix animado: nós Signal, rotas e pacotes Pulse. Usar sobre fundo Void. */
export interface NetworkMapProps {
  /** Altura em px (largura é fluida) */
  height?: number;
  /** Loop de pacotes + pulso dos nós (para com prefers-reduced-motion) */
  animated?: boolean;
  /** Labels mono das cidades */
  showLabels?: boolean;
}
