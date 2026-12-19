import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { GlossaryEntry } from "@/data/types";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/** Normaliza para busca sem sensibilidade a acentos/maiúsculas. */
function norm(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

interface GlossaryPageProps {
  glossary: GlossaryEntry[];
  focusTerm?: string;
}

export function GlossaryPage({ glossary, focusTerm }: GlossaryPageProps) {
  const [query, setQuery] = useState("");
  const [letter, setLetter] = useState<string | null>(null);

  const sorted = useMemo(
    () =>
      [...glossary].sort((a, b) =>
        a.term.localeCompare(b.term, "pt-BR", { sensitivity: "base" }),
      ),
    [glossary],
  );

  const letters = useMemo(() => {
    const set = new Set<string>();
    for (const g of sorted) set.add(g.term[0].toUpperCase());
    return [...set].sort((a, b) => a.localeCompare(b, "pt-BR"));
  }, [sorted]);

  const filtered = useMemo(() => {
    const q = norm(query.trim());
    return sorted.filter((g) => {
      const matchQ =
        !q ||
        norm(g.term).includes(q) ||
        norm(g.definition).includes(q) ||
        norm(g.alias ?? "").includes(q);
      const matchL = !letter || g.term[0].toUpperCase() === letter;
      return matchQ && matchL;
    });
  }, [sorted, query, letter]);

  useEffect(() => {
    if (!focusTerm) return;
    const match = sorted.find(
      (g) =>
        g.term.toLowerCase() === focusTerm.toLowerCase() ||
        g.alias.toLowerCase() === focusTerm.toLowerCase(),
    );
    if (!match) return;
    const raf = requestAnimationFrame(() => {
      document
        .getElementById(`glossario-${match.term}`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    return () => cancelAnimationFrame(raf);
  }, [focusTerm, sorted]);

  return (
    <article className="pb-10">
      <header className="border-b border-border pb-6">
        <Badge variant="accent">Apêndice</Badge>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">Glossário</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Todos os termos marcados com asterisco (*) ao longo dos 11 capítulos, com as definições
          oficiais da obra. {glossary.length} termos.
        </p>
        <div className="relative mt-5 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setLetter(null);
            }}
            placeholder="Buscar termo ou definição…"
            className="pl-9"
            aria-label="Buscar no glossário"
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <LetterChip active={letter === null} onClick={() => setLetter(null)} label="Todas" />
          {letters.map((l) => (
            <LetterChip
              key={l}
              active={letter === l}
              onClick={() => setLetter(letter === l ? null : l)}
              label={l}
            />
          ))}
        </div>
      </header>

      {filtered.length === 0 ? (
        <p className="mt-10 text-center text-sm text-muted-foreground">
          Nenhum termo encontrado para “{query}”.
        </p>
      ) : (
        <dl className="mt-6 grid gap-3 sm:grid-cols-2">
          {filtered.map((g) => {
            const id = `glossario-${g.term}`;
            const isFocus =
              focusTerm &&
              (g.term.toLowerCase() === focusTerm.toLowerCase() ||
                g.alias.toLowerCase() === focusTerm.toLowerCase());
            return (
              <div
                key={g.term}
                id={id}
                className={cn(
                  "scroll-mt-24 rounded-lg border bg-card p-4 transition-colors",
                  isFocus ? "border-primary ring-2 ring-primary/30" : "border-border",
                )}
              >
                <dt className="text-sm font-bold text-primary">{g.term}</dt>
                <dd className="mt-1 text-[0.9rem] leading-relaxed text-muted-foreground">
                  {g.definition}
                </dd>
              </div>
            );
          })}
        </dl>
      )}
    </article>
  );
}

function LetterChip({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex h-7 min-w-7 items-center justify-center rounded-md border px-2 text-xs font-semibold transition-colors",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-transparent text-muted-foreground hover:bg-accent hover:text-accent-foreground",
      )}
    >
      {label}
    </button>
  );
}