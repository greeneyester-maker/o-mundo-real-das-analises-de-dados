import { useState } from "react";
import {
  BookOpen,
  Check,
  ChevronsLeft,
  ChevronsRight,
  HeartHandshake,
  Home,
  PanelLeftClose,
  PanelLeftOpen,
  RotateCcw,
  ScrollText,
  UserRound,
} from "lucide-react";
import type { Chapter } from "@/data/types";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const PORTFOLIO_URL = "https://greeneyester-maker.github.io/jose-cabral";

interface SidebarProps {
  chapters: Chapter[];
  currentId: string | null;
  readIds: string[];
  onNavigate: (chapterId: string) => void;
  onHome: () => void;
  totalMinutes: number;
  collapsed: boolean;
  onToggleCollapsed: () => void;
  onResetProgress: () => void;
  onToggleRead: (chapterId: string) => void;
  onOpenPix: () => void;
}

/** Letra exibida na bolinha de cada seção no modo recolhido. */
function dotLabel(ch: Chapter): string {
  if (ch.kind === "capitulo") return String(ch.number ?? "?");
  if (ch.kind === "prefacio") return "P";
  if (ch.kind === "glossario") return "G";
  return "A";
}

function chapterTooltip(ch: Chapter): string {
  return `${ch.label} — ${ch.title}${
    ch.kind === "capitulo" ? ` · ${ch.readingMinutes} min` : ""
  }`;
}

export function Sidebar({
  chapters,
  currentId,
  readIds,
  onNavigate,
  onHome,
  totalMinutes,
  collapsed,
  onToggleCollapsed,
  onResetProgress,
  onToggleRead,
  onOpenPix,
}: SidebarProps) {
  const read = new Set(readIds);
  const readCount = chapters.filter((c) => read.has(c.id)).length;
  const pct = chapters.length ? (readCount / chapters.length) * 100 : 0;
  const readMinutes = chapters
    .filter((c) => read.has(c.id))
    .reduce((acc, c) => acc + c.readingMinutes, 0);

  if (collapsed) {
    return (
      <div className="flex h-full flex-col items-center py-4">
        <button
          type="button"
          onClick={onHome}
          className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          title="Início / Capa"
          aria-label="Início / Capa"
        >
          <Home className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={onToggleCollapsed}
          className="mt-2 flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          title="Expandir sumário"
          aria-label="Expandir sumário"
        >
          <PanelLeftOpen className="h-4 w-4" />
        </button>

        <Separator className="my-3 w-8" />

        <nav className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-1">
          <ul className="flex flex-col items-center gap-1.5">
            {chapters.map((ch) => {
              const isCurrent = ch.id === currentId;
              const isRead = read.has(ch.id);
              return (
                <li key={ch.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(ch.id)}
                    title={chapterTooltip(ch)}
                    aria-label={chapterTooltip(ch)}
                    aria-current={isCurrent ? "page" : undefined}
                    className={cn(
                      "relative flex h-8 w-8 items-center justify-center rounded-full border text-[11px] font-bold transition-colors",
                      isRead
                        ? "border-[#d97706]/40 bg-[#d97706]/10 text-[#b45309] dark:text-amber-400"
                        : isCurrent
                          ? "border-primary text-primary"
                          : "border-border text-muted-foreground hover:bg-secondary hover:text-foreground",
                      isCurrent && "ring-2 ring-primary/40",
                    )}
                  >
                    {dotLabel(ch)}
                    {isRead && (
                      <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#d97706] text-white ring-2 ring-background">
                        <Check className="h-2 w-2" strokeWidth={4} />
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <Separator className="my-3 w-8" />

        <button
          type="button"
          onClick={onOpenPix}
          className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          title="Apoie via Pix"
          aria-label="Apoie via Pix"
        >
          <HeartHandshake className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <div className="px-5 pb-4 pt-6">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onHome}
            className="group -mx-1 inline-flex items-center gap-1.5 rounded px-1 text-[13px] font-medium text-[#64748b] transition-colors hover:text-[#d97706] dark:text-[#a1a1aa] dark:hover:text-amber-400"
            title="Início / Capa"
            aria-label="Início / Capa"
          >
            <Home className="h-4 w-4" />
            <span className="max-[480px]:hidden">Início</span>
          </button>
          <button
            type="button"
            onClick={onToggleCollapsed}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            title="Recolher sumário"
            aria-label="Recolher sumário"
          >
            <PanelLeftClose className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          O Mundo Real das Análises de Dados — edição digital interativa.
        </p>
      </div>

      <div className="mx-5 mb-4 rounded-lg border border-border bg-muted/40 p-3.5">
        <div className="mb-2 flex items-center justify-between text-xs font-semibold">
          <span className="text-muted-foreground">Progresso de leitura</span>
          <span className="text-primary">
            {readCount}/{chapters.length}
          </span>
        </div>
        <Progress value={pct} />
        <p className="mt-2 text-[11px] text-muted-foreground">
          {readMinutes} min lidos de ~{totalMinutes} min da obra
        </p>
        {readCount > 0 && (
          <ResetProgressButton onReset={onResetProgress} />
        )}
      </div>

      <Separator />

      <nav className="min-h-0 flex-1 overflow-y-auto px-3 py-4">
        <p className="px-2 pb-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
          Sumário
        </p>
        <ul className="space-y-0.5">
          {chapters.map((ch) => {
            const isCurrent = ch.id === currentId;
            const isRead = read.has(ch.id);
            return (
              <li key={ch.id} className="group/row flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => onNavigate(ch.id)}
                  className={cn(
                    "flex min-w-0 flex-1 items-start gap-2.5 rounded-md px-2.5 py-2 text-left transition-colors",
                    isCurrent
                      ? "bg-accent text-accent-foreground"
                      : "hover:bg-secondary text-foreground",
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] font-bold",
                      isRead
                        ? "border-primary bg-primary text-primary-foreground"
                        : isCurrent
                          ? "border-primary text-primary"
                          : "border-border text-muted-foreground",
                    )}
                  >
                    {isRead ? (
                      <Check className="h-3 w-3" strokeWidth={3} />
                    ) : ch.kind === "capitulo" ? (
                      ch.number
                    ) : (
                      <ChapterIcon kind={ch.kind} />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] font-semibold leading-tight">
                      {ch.label}
                      {ch.kind === "capitulo" && (
                        <span className="ml-1 font-normal text-muted-foreground">
                          · {ch.readingMinutes} min
                        </span>
                      )}
                    </span>
                    <span className="mt-0.5 block truncate text-[11px] leading-tight text-muted-foreground">
                      {ch.title}
                    </span>
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleRead(ch.id)}
                  title={
                    isRead
                      ? `Marcar “${ch.label}” como não lido`
                      : `Marcar “${ch.label}” como lido`
                  }
                  aria-label={
                    isRead
                      ? `Marcar ${ch.label} como não lido`
                      : `Marcar ${ch.label} como lido`
                  }
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded transition-colors",
                    isRead
                      ? "text-primary hover:bg-primary/10"
                      : "text-muted-foreground/50 hover:bg-secondary hover:text-foreground",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-3.5 w-3.5 items-center justify-center rounded-full border",
                      isRead ? "border-primary bg-primary" : "border-current",
                    )}
                  >
                    {isRead && <Check className="h-2.5 w-2.5 text-primary-foreground" strokeWidth={4} />}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <Separator />
      <div className="space-y-2 p-4">
        <button
          type="button"
          onClick={onOpenPix}
          className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-black px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#26262b] dark:bg-white dark:text-black dark:hover:bg-[#e4e4e7]"
        >
          <HeartHandshake className="h-3.5 w-3.5" />
          Apoie via Pix
        </button>
        <p className="text-[10px] leading-relaxed text-muted-foreground">
          São Paulo, 2026 · Todos os direitos reservados.
        </p>
      </div>
    </div>
  );
}

/** Botão de reset com confirmação em dois cliques. */
function ResetProgressButton({ onReset }: { onReset: () => void }) {
  const [confirming, setConfirming] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        if (confirming) {
          onReset();
          setConfirming(false);
        } else {
          setConfirming(true);
          window.setTimeout(() => setConfirming(false), 4000);
        }
      }}
      className={cn(
        "mt-2.5 inline-flex items-center gap-1.5 rounded px-1.5 py-1 text-[11px] font-semibold transition-colors",
        confirming
          ? "bg-destructive/10 text-destructive"
          : "text-muted-foreground hover:bg-secondary hover:text-foreground",
      )}
    >
      {confirming ? (
        <>
          <ChevronsRight className="h-3 w-3" />
          Confirmar reset?
        </>
      ) : (
        <>
          <RotateCcw className="h-3 w-3" />
          Resetar progresso
        </>
      )}
    </button>
  );
}

function ChapterIcon({ kind }: { kind: Chapter["kind"] }) {
  const className = "h-3 w-3";
  if (kind === "glossario") return <ScrollText className={className} />;
  if (kind === "autor") return <UserRound className={className} />;
  if (kind === "prefacio") return <BookOpen className={className} />;
  return <ChevronsLeft className={className} />;
}
