/** Bloco de código / terminal escuro (sempre Void, mesmo em seções claras). */
export interface CodeBlockProps {
  /** Nome do arquivo ou contexto na barra ("terminal", "worker.js") */
  title?: string;
  /** Label de linguagem à direita */
  lang?: string;
  /** Linhas; "❯ cmd" = prompt, "# …" = comentário, "✓ …" = sucesso */
  lines?: string[];
  /** Caractere de prompt (padrão "❯") */
  prompt?: string;
  copyable?: boolean;
  /** Cursor piscante no fim (efeito terminal vivo) */
  cursor?: boolean;
}
