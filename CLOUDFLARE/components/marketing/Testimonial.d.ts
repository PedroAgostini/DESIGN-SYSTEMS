export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  /** Nome da empresa — vira wordmark tipográfico e aba do seletor */
  company: string;
}

export interface TestimonialProps {
  items: TestimonialItem[];
  /** Avanço automático em ms (pausa em hover e reduced-motion). Default: 7000 */
  interval?: number;
  autoPlay?: boolean;
  style?: React.CSSProperties;
}
