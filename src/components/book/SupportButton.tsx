import { HeartHandshake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SupportButtonProps {
  onSupport: () => void;
  /**
   * Variante da barra superior: pílula alongada, rótulo sempre visível
   * (inclusive no mobile) e borda com degradê cônico girando devagar.
   * Fora do cabeçalho o botão segue o formato sólido de sempre.
   */
  glow?: boolean;
  /** Variante compacta (ícone sempre; rótulo só em telas grandes). */
  compact?: boolean;
  className?: string;
}

/**
 * Botão de apoio ao autor — instância única reutilizada no cabeçalho,
 * no card de fim de capítulo e (via mesma ação) no modal Pix.
 *
 * `glow` (só no cabeçalho) troca o fundo sólido por uma borda fina de
 * degradê animado, com o interior limpo — o desenho completo está em
 * `.apoio-pill` no `src/index.css`.
 *
 * Alinhado aos Livros 1 e 2 em 12/12/2026 (patch do auditor, autorizado
 * pelo autor). No Livro 3 o efeito usa a paleta do Livro 1, para teste.
 */
export function SupportButton({
  onSupport,
  glow = false,
  compact = false,
  className,
}: SupportButtonProps) {
  if (glow) {
    return (
      <button
        type="button"
        onClick={onSupport}
        title="Apoiar o autor (Pix)"
        aria-label="Apoie o Autor"
        className={cn("apoio-pill shrink-0", className)}
      >
        {/* camada do degradê: elemento real (não ::before) para a animação
            rodar igual em qualquer navegador e poder ser verificada */}
        <span className="apoio-pill-brilho" aria-hidden="true" />
        <span className="apoio-pill-interno">
          <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="whitespace-nowrap text-xs font-semibold max-[359px]:hidden">
            Apoie o Autor
          </span>
        </span>
      </button>
    );
  }

  return (
    <Button
      onClick={onSupport}
      size={compact ? "sm" : "default"}
      className={cn(
        // sem escala/flutuação: apenas transição de cor. Sobrepõe o hover:scale do Button base.
        "gap-2 !scale-100 transition-colors duration-300 ease-out hover:!scale-100 hover:bg-primary/80 active:!scale-100",
        className,
      )}
      title="Apoiar o autor (Pix)"
      aria-label="Apoiar o autor"
    >
      <HeartHandshake className="h-4 w-4" />
      {compact ? (
        <span className="hidden xl:inline">Apoiar o autor</span>
      ) : (
        "Apoiar o autor"
      )}
    </Button>
  );
}
