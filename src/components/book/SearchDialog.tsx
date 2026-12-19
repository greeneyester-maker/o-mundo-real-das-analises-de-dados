import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CornerDownLeft, Search, X } from "lucide-react";
import { searchBook } from "@/lib/search";
import { Kbd } from "@/components/ui/kbd";
import { cn } from "@/lib/utils";

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
  onSelect: (chapterId: string, blockId: string) => void;
}

const KIND_LABEL: Record<string, string> = {
  chapter: "Capítulo",
  box: "Quadro",
  paragraph: "Trecho",
  heading: "Seção",
  list: "Lista",
  quote: "Citação",
  glossary: "Glossário",
  table: "Tabela",
  fluxo: "Fluxo",
  recap: "Recapitulação",
  figure: "Figura",
  question: "Pergunta",
};

export function SearchDialog({ open, onClose, onSelect }: SearchDialogProps) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => searchBook(query), [query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      const t = window.setTimeout(() => inputRef.current?.focus(), 30);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((i) => Math.min(i + 1, Math.max(0, results.length - 1)));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((i) => Math.max(0, i - 1));
      } else if (e.key === "Enter" && results[active]) {
        e.preventDefault();
        onSelect(results[active].chapterId, results[active].blockId);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, results, active, onClose, onSelect]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[8vh]">
      <div className="animate-fade-in absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={onClose} />
      <div className="animate-slide-up relative w-full max-w-2xl overflow-hidden rounded-xl border border-border bg-popover shadow-2xl">
        <div className="flex items-center gap-2 border-b border-border px-4">
          <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            placeholder="Buscar termos, conceitos e trechos em todos os capítulos…"
            className="h-12 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
            aria-label="Busca global"
          />
          <Kbd>ESC</Kbd>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            aria-label="Fechar busca"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {query.trim().length >= 2 ? (
          results.length > 0 ? (
            <ul className="max-h-[52vh] overflow-y-auto p-2">
              {results.map((r, i) => (
                <li key={`${r.blockId}-${i}`}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onClick={() => onSelect(r.chapterId, r.blockId)}
                    className={cn(
                      "flex w-full items-start gap-3 rounded-md px-3 py-2.5 text-left transition-colors",
                      i === active ? "bg-accent" : "hover:bg-secondary",
                    )}
                  >
                    <span className="mt-0.5 shrink-0 rounded bg-muted px-1.5 py-0.5 text-[10px] font-bold uppercase text-muted-foreground">
                      {KIND_LABEL[r.kind] ?? r.kind}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-bold">{r.title}</span>
                      <span className="mt-0.5 block text-[11px] text-muted-foreground">
                        {r.chapterLabel}
                      </span>
                      <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-muted-foreground">
                        {r.snippet}
                      </span>
                    </span>
                    {i === active && <CornerDownLeft className="mt-1 h-3.5 w-3.5 shrink-0 text-muted-foreground" />}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-8 text-center text-sm text-muted-foreground">
              Nenhum resultado para “{query}”.
            </div>
          )
        ) : (
          <div className="p-6 text-xs leading-relaxed text-muted-foreground">
            <p className="mb-2 font-semibold text-foreground">Busca global instantânea</p>
            <p>
              Pesquise em todos os 11 capítulos, no Prefácio e no Glossário. Use{" "}
              <Kbd>↑</Kbd> <Kbd>↓</Kbd> para navegar e <Kbd>Enter</Kbd> para abrir o trecho.
            </p>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}