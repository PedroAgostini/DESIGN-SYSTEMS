export interface TierCardProps {
  /** Nome do tier (mono uppercase), ex.: "Tier 1" */
  name: string;
  /** Valor de impacto, ex.: "US$ 350k" */
  value: string;
  /** Descrição curta abaixo do valor */
  desc?: string;
  /** Lista "Critérios" (✓ âmbar) */
  criteria?: string[];
  /** Lista "Benefícios" (✓ verde) */
  benefits?: string[];
  /** Borda âmbar permanente */
  featured?: boolean;
  style?: React.CSSProperties;
}
