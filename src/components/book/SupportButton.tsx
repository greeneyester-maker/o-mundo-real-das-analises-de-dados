import { HeartHandshake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SupportButtonProps {
  onSupport: () => void;
  /** Variante compacta para o cabeçalho (ícone sempre; rótulo só em telas grandes). */
  compact?: boolean;
  className?: string;
}

/**
 * Botão de apoio ao autor — instância única reutilizada no cabeçalho,
 * no card de fim de capítulo e (via mesma ação) no modal Pix.
 */
export function SupportButton({ onSupport, compact = false, className }: SupportButtonProps) {
  return (
    <Button
      onClick={onSupport}
      size={compact ? "sm" : "default"}
      className={cn(
        // sem escala/flutuação: apenas transição de cor (verde mais claro no hover,
        // mesma paleta azul). Sobrepõe o hover:scale do Button base.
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