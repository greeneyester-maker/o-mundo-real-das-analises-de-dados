import {
  BookMarked,
 Briefcase,
  GraduationCap,
  LayoutDashboard,
  Library,
  Lightbulb,
  ListOrdered,
  Quote,
  Rocket,
  Sparkles,
  Target,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import type { BoxCategory, BookBlock, GlossaryEntry } from "@/data/types";
import { cn } from "@/lib/utils";
import { RichText } from "./RichText";
import { ChecklistBlock } from "./ChecklistBlock";

interface BoxCardProps {
  block: Extract<BookBlock, { type: "box" }>;
  glossary: GlossaryEntry[];
  checked: Record<string, boolean>;
  onToggleCheck: (id: string, value: boolean) => void;
  onOpenGlossary?: (term: string) => void;
}

const CATEGORY: Record<
  BoxCategory,
  { icon: LucideIcon; label: string; accent: string; chip: string; ring: string }
> = {
  caso: {
    icon: Lightbulb,
    label: "Caso ilustrativo (hipotético)",
    accent: "border-l-caso",
    chip: "bg-caso/10 text-caso",
    ring: "text-caso",
  },
  portfolio: {
    icon: LayoutDashboard,
    label: "Caso de portfólio (dados sintéticos)",
    accent: "border-l-caso",
    chip: "bg-caso/10 text-caso",
    ring: "text-caso",
  },
  trajetoria: {
    icon: Briefcase,
    label: "Da minha trajetória",
    accent: "border-l-trajetoria",
    chip: "bg-trajetoria/12 text-trajetoria",
    ring: "text-trajetoria",
  },
  ia: {
    icon: Sparkles,
    label: "IA em ação",
    accent: "border-l-ia",
    chip: "bg-ia/10 text-ia",
    ring: "text-ia",
  },
  desafio: {
    icon: Target,
    label: "Desafio do analista",
    accent: "border-l-desafio",
    chip: "bg-desafio/12 text-desafio",
    ring: "text-desafio",
  },
  referencias: {
    icon: Library,
    label: "Referências",
    accent: "border-l-referencias",
    chip: "bg-muted text-muted-foreground",
    ring: "text-referencias",
  },
  plano90: {
    icon: Rocket,
    label: "Plano de 90 dias",
    accent: "border-l-plano90",
    chip: "bg-plano90/12 text-plano90",
    ring: "text-plano90",
  },
  passos: {
    icon: ListOrdered,
    label: "Passo a passo",
    accent: "border-l-primary",
    chip: "bg-accent text-accent-foreground",
    ring: "text-primary",
  },
  licao: {
    icon: GraduationCap,
    label: "Lições",
    accent: "border-l-primary",
    chip: "bg-accent text-accent-foreground",
    ring: "text-primary",
  },
  recapitulacao: {
    icon: ListOrdered,
    label: "Recapitulação",
    accent: "border-l-primary",
    chip: "bg-accent text-accent-foreground",
    ring: "text-primary",
  },
  citacao: {
    icon: Quote,
    label: "Citação",
    accent: "border-l-primary",
    chip: "bg-accent text-accent-foreground",
    ring: "text-primary",
  },
};

export function BoxCard({ block, glossary, checked, onToggleCheck, onOpenGlossary }: BoxCardProps) {
  const cat = CATEGORY[block.category] ?? CATEGORY.citacao;
  const Icon = cat.icon;
  const isCompact = block.category === "referencias";
  const isQuote = block.category === "citacao";

  const isRefs = isCompact;
  const [refsAberto, setRefsAberto] = useState(false);
  const numFontes = block.rows.filter((r) => /^\s*\[\d+\]/.test(r)).length || block.rows.length;

  if (isQuote) {
    return (
      <blockquote
        id={block.id}
        className="scroll-mt-24 rounded-lg border-l-4 border-l-primary bg-accent/60 px-5 py-4"
      >
        <p className="text-[1.02em] font-semibold leading-relaxed">
          <RichText text={block.rows[0] ?? block.title} glossary={glossary} onOpenGlossary={onOpenGlossary} />
        </p>
      </blockquote>
    );
  }

  return (
    <section
      id={block.id}
      className={cn(
        "scroll-mt-24 overflow-hidden rounded-lg border border-border border-l-4 bg-card",
        cat.accent,
      )}
    >
      <header
          className={cn(
            "flex items-start gap-3 px-5 py-3.5",
            !isRefs && "border-b border-border/70",
            isRefs && "cursor-pointer select-none transition-colors duration-150 ease-out hover:bg-accent/40",
          )}
          onClick={isRefs ? () => setRefsAberto((v) => !v) : undefined}
          onKeyDown={
            isRefs
              ? (e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setRefsAberto((v) => !v);
                  }
                }
              : undefined
          }
          role={isRefs ? "button" : undefined}
          tabIndex={isRefs ? 0 : undefined}
          aria-expanded={isRefs ? refsAberto : undefined}
        >
          <span className={cn("mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md", cat.chip)}>
            <Icon className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1">
            <h4
              className={cn(
                "text-sm font-bold uppercase tracking-wide",
                isRefs && "flex items-center gap-1.5",
              )}
              style={{ color: "var(--card-foreground)" }}
            >
              {isRefs ? (
                <>
                  {refsAberto ? (
                    <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
                  ) : (
                    <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                  )}
                  <span>
                    {block.title} ({numFontes} {numFontes === 1 ? "fonte" : "fontes"})
                  </span>
                </>
              ) : (
                block.title
              )}
            </h4>
            {block.subtitle && (
              <p className={cn("text-xs font-medium", cat.ring)}>{block.subtitle}</p>
            )}
            {isRefs && !refsAberto && (
              <p className="mt-0.5 text-xs text-muted-foreground">
                Toque para expandir ou recolher as fontes deste capítulo
              </p>
            )}
          </div>
        </header>
      <div
          className={cn(
            "grid px-5 py-4 transition-all duration-300 ease-out",
            isRefs && !refsAberto && "hidden",
            isCompact ? "space-y-1.5" : "space-y-3",
          )}
        >
        {block.rows.map((row, i) => (
          <div key={i} className={cn("flex gap-2.5", isCompact && "items-start")}>
            {!isCompact && (
              <span className={cn("mt-2 h-1.5 w-1.5 shrink-0 rounded-full", cat.chip)} aria-hidden />
            )}
            <p
              className={cn(
                "text-[0.95em] leading-relaxed",
                isCompact ? "text-[0.85em] text-muted-foreground" : "",
              )}
            >
              <RichText text={row} glossary={glossary} onOpenGlossary={onOpenGlossary} boldLead={!/^\d+\.\s/.test(row) && !isCompact} />
            </p>
          </div>
        ))}
        {block.checklist && (
          <ChecklistBlock
            checklist={block.checklist}
            checked={checked}
            onToggleCheck={onToggleCheck}
          />
        )}
      </div>
    </section>
  );
}

export { CATEGORY as BOX_CATEGORY };