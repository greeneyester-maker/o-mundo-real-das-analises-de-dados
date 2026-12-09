import { cn } from "@/lib/utils";

interface BookLogoProps {
  className?: string;
}

/**
 * Ícone do livro (SVG vetorial puro, sem dependência de biblioteca de ícones).
 *
 * Livro aberto com duas páginas simétricas, lombada central e linhas de
 * "texto" sugerindo conteúdo — traço uniforme, sem preenchimento.
 * Usa `currentColor`, portanto acompanha automaticamente o tema claro/escuro
 * e o contraste do fundo (ex.: selo verde do cabeçalho).
 */
export function BookLogo({ className }: BookLogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-4 w-4", className)}
      aria-hidden="true"
      focusable="false"
    >
      {/* página esquerda */}
      <path d="M12 7.2C10.2 5.5 7.8 4.9 4.6 5.3v12.2c3.2-.4 5.6.2 7.4 1.9" />
      {/* página direita */}
      <path d="M12 7.2c1.8-1.7 4.2-2.3 7.4-1.9v12.2c-3.2-.4-5.6.2-7.4 1.9" />
      {/* lombada */}
      <path d="M12 7.2v12.2" />
      {/* linhas de texto (conteúdo) */}
      <path d="M7.7 9.5h2.4" />
      <path d="M7.7 12.3h2.4" />
      <path d="M7.7 15.1h1.5" />
      <path d="M13.9 9.5h2.4" />
      <path d="M13.9 12.3h2.4" />
      <path d="M13.9 15.1h1.5" />
    </svg>
  );
}