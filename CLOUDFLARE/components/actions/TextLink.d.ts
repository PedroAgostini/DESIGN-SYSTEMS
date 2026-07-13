/** Link de texto com seta; usado em cards e finais de seção ("Ver documentação →"). */
export interface TextLinkProps {
  href?: string;
  /** Seta → que desliza no hover (padrão true) */
  arrow?: boolean;
  /** Versão neutra (text-secondary) para contextos densos */
  muted?: boolean;
  children?: React.ReactNode;
}
