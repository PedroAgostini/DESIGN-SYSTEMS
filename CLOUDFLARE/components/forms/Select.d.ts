/** Select nativo estilizado. */
export interface SelectProps {
  label?: string;
  /** Strings ou { value, label } */
  options?: Array<string | { value: string; label: string }>;
  disabled?: boolean;
  value?: string;
  onChange?: (e: any) => void;
}
