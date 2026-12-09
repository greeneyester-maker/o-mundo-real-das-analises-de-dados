import { ChevronDown } from "lucide-react";
import type { BookBlock, GlossaryEntry } from "@/data/types";
import { RichText } from "./RichText";
import { cn } from "@/lib/utils";

interface FluxoCardProps {
  block: Extract<BookBlock, { type: "fluxo" }>;
  glossary: GlossaryEntry[];
  onOpenGlossary?: (term: string) => void;
}

/**
 * Fluxo comparativo nativo (HTML/Tailwind, sem ASCII): duas colunas lado a
 * lado no desktop, empilhando no mobile. A primeira coluna vem em tom neutro
 * (fluxo formal / problema) e a segunda em ambar (fluxo real / solucao), com
 * setas vetoriais discretas entre os passos e badge de conclusao no último
 * passo de cada coluna. Tipografia da obra (Manrope) — nunca monoespaçada.
 */
export function FluxoCard({ block, glossary, onOpenGlossary }: FluxoCardProps) {
  return (
    <section
      id={block.id}
      className="scroll-mt-24 rounded-lg border border-border bg-card p-4 sm:p-5"
    >
      {block.title && (
        <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-muted-foreground">
          {block.title}
        </h4>
      )}
      <div className="grid gap-5 md:grid-cols-2 md:gap-6">
        {block.columns.map((col, ci) => {
          const ambar = ci === 1;
          return (
            <div key={ci} className="min-w-0">
              <div className="mb-2.5 flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-2 w-2 shrink-0 rounded-full",
                    ambar ? "bg-primary" : "bg-[#94a3b8]",
                  )}
                />
                <p
                  className={cn(
                    "text-[0.88em] font-bold uppercase tracking-wide",
                    ambar ? "text-primary" : "text-muted-foreground",
                  )}
                >
                  <RichText
                    text={col.label}
                    glossary={glossary}
                    onOpenGlossary={onOpenGlossary}
                    boldLead={false}
                  />
                </p>
              </div>
              <div className="space-y-1.5">
                {col.steps.map((step, si) => {
                  const ultimo = si === col.steps.length - 1;
                  return (
                    <div key={si} className="flex flex-col items-stretch gap-1.5">
                      <div
                        className={cn(
                          "rounded-lg border px-3 py-2 text-[0.92em] leading-snug",
                          ambar
                            ? ultimo
                              ? "border-primary bg-primary font-bold text-primary-foreground"
                              : "border-primary/50 bg-primary/[0.05] text-foreground"
                            : ultimo
                              ? "border-border bg-[#e2e8f0] font-semibold text-[#334155] dark:border-[#2e2e33] dark:bg-[#27272a] dark:text-[#d4d4d8]"
                              : "border-border bg-muted text-foreground",
                        )}
                      >
                        <RichText
                          text={step}
                          glossary={glossary}
                          onOpenGlossary={onOpenGlossary}
                          boldLead={false}
                        />
                      </div>
                      {!ultimo && (
                        <div className="flex justify-center" aria-hidden="true">
                          <ChevronDown
                            className={cn(
                              "h-3.5 w-3.5",
                              ambar ? "text-primary" : "text-[#cbd5e1] dark:text-[#3f3f46]",
                            )}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}