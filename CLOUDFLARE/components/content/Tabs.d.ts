/** Abas com sublinhado Signal na ativa. */
export interface TabsProps {
  tabs?: Array<{ label: string; content?: React.ReactNode }>;
  defaultTab?: number;
  onChange?: (index: number) => void;
}
