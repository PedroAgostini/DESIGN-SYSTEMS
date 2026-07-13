/**
 * Botão Meridian. Primário = âmbar Signal (uma ação primária por vista).
 * @startingPoint section="Components" subtitle="Botões primário, secundário e ghost" viewport="700x260"
 */
export interface ButtonProps {
  /** 'primary' (Signal, uma por vista) | 'secondary' (contorno) | 'ghost' (texto) */
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  /** Mostra spinner e bloqueia interação */
  loading?: boolean;
  disabled?: boolean;
  /** Ícone à esquerda (Lucide 16–20px) */
  icon?: React.ReactNode;
  children?: React.ReactNode;
  onClick?: (e: any) => void;
}
