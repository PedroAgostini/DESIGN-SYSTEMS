/** Número de impacto com count-up de 600ms ao entrar no viewport (respeita reduced-motion). */
export interface MetricProps {
  value?: number;
  decimals?: number;
  prefix?: string;
  /** Unidade em mono (ms, Tbps, %, "bi/dia") */
  unit?: string;
  label?: string;
  /** Ex.: "+12%" (verde) ou "-8ms" (vermelho) */
  trend?: string;
  animate?: boolean;
  size?: 'sm' | 'md' | 'lg';
}
