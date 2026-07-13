/** Campo de texto com label, hint, erro e prefixo técnico opcional. */
export interface InputProps {
  label?: string;
  /** Texto de apoio abaixo do campo */
  hint?: string;
  /** Mensagem de erro (borda e texto em error) */
  error?: string;
  /** Prefixo mono, ex.: "https://" ou "api." */
  prefix?: string;
  /** Usa fonte mono no valor (domínios, tokens, IPs) */
  mono?: boolean;
  type?: string;
  placeholder?: string;
  disabled?: boolean;
  value?: string;
  onChange?: (e: any) => void;
}
