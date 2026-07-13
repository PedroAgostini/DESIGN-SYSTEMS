/** Accordion de item único aberto (FAQs, specs técnicas). */
export interface AccordionProps {
  items?: Array<{ title: string; content?: React.ReactNode }>;
  /** Índice aberto ao montar (-1 = todos fechados) */
  defaultOpen?: number;
}
