/** Rótulo de status em mono uppercase (NOVO, BETA, ATIVO, BLOQUEADO). */
export interface BadgeProps {
  tone?: 'neutral' | 'signal' | 'ok' | 'warn' | 'error' | 'info';
  /** Ponto de status à esquerda */
  dot?: boolean;
  children?: React.ReactNode;
}
