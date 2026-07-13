/** Chip neutro para filtros e metadados; removível com onRemove. */
export interface TagProps {
  /** Mostra o ✕ e dispara ao remover */
  onRemove?: () => void;
  children?: React.ReactNode;
}
