/** Alerta inline (info / ok / warn / error) com fundo tingido a 8%. */
export interface AlertProps {
  tone?: 'info' | 'ok' | 'warn' | 'error';
  title?: string;
  /** Mostra o ✕ de fechar */
  onClose?: () => void;
  children?: React.ReactNode;
}
