import { RotateCcw, ArrowRight, BookMarked, Clock3, LayoutGrid, Sparkles } from "lucide-react";
import { ChapterAudioPlayer, EXTRA_AUDIO } from "./ChapterAudioPlayer";
import { SimpleAudioPlayer } from "./SimpleAudioPlayer";

/** Ilustração de fundo da capa (public/hero-bg.jpeg), ancorada à direita. */
const HERO_BG = `${import.meta.env.BASE_URL}hero-bg.jpeg`;
import type { Chapter } from "@/data/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BOOK } from "@/data/bookData";

interface HeroCoverProps {
  chapters: Chapter[];
  onStart: () => void;
  onNavigate: (chapterId: string) => void;
  onGlossary: () => void;
  hasProgress?: boolean;
  lastChapter?: Chapter | null;
  onContinue?: () => void;
  onRestart?: () => void;
}

export function HeroCover({
  chapters,
  onStart,
  onNavigate,
  onGlossary,
  hasProgress = false,
  lastChapter,
  onContinue,
  onRestart,
}: HeroCoverProps) {
  const meta = BOOK.meta;
  const totalMinutes = chapters.reduce((a, c) => a + c.readingMinutes, 0);
  const boxCount = chapters.reduce(
    (a, c) => a + c.blocks.filter((b) => b.type === "box").length,
    0,
  );
  const capCount = chapters.filter((c) => c.kind === "capitulo").length;

  const stats = [
    { value: String(capCount), label: "Capítulos", hint: "Prefácio + 11 capítulos + glossário" },
    { value: String(boxCount), label: "Quadros especiais", hint: "Casos, trajetória real, IA em ação" },
    { value: String(BOOK.glossary.length), label: "Termos no glossário", hint: "Tooltips interativos" },
    { value: `~${totalMinutes}`, label: "Minutos de leitura", hint: "No seu ritmo, salvo no navegador" },
  ];

  return (
    <div className="pb-16">
      {/* capa */}
      <section className="hero-capa overflow-hidden border-b border-border">
        <img
          className="hero-capa-img"
          src={HERO_BG}
          alt=""
          aria-hidden="true"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
        <div className="relative z-10 mx-auto w-full max-w-3xl px-5 py-12 sm:py-16 lg:max-w-[52rem] lg:py-20">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">Livro · Business Intelligence · Dados · Estratégia</Badge>
            <Badge variant="outline">São Paulo, 2026</Badge>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl">
            {meta.title}
          </h1>

          <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-foreground/90 sm:text-xl">
            “{meta.subtitle}”
          </p>

          <div className="mt-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
              JC
            </span>
            <div>
              <p className="text-sm font-bold">por {meta.author}</p>
              <p className="text-xs text-muted-foreground">
                BI & Analytics · foi coordenador de BI, Analytics e Data Delivery
              </p>
            </div>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            {hasProgress && lastChapter ? (
              <>
                <Button size="lg" onClick={onContinue} className="gap-2">
                  Continuar leitura
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button size="lg" variant="outline" onClick={onRestart} className="gap-2">
                  <RotateCcw className="h-4 w-4" />
                  Recomeçar do zero
                </Button>
                <span className="text-xs text-muted-foreground">
                  Você parou em: <span className="font-semibold text-foreground">{lastChapter.label}</span>
                </span>
              </>
            ) : (
              <Button size="lg" onClick={onStart} className="gap-2">
                Começar leitura
                <ArrowRight className="h-4 w-4" />
              </Button>
            )}
            <Button size="lg" variant="outline" onClick={onGlossary} className="gap-2">
              <Sparkles className="h-4 w-4" />
              Glossário interativo
            </Button>
            <a
              href="https://greeneyester-maker.github.io/jose-cabral"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
            >
              Conheça o autor →
            </a>
          </div>

          {/* boas-vindas em áudio: depois dos botões, na área de leitura segura */}
          <div className="mt-8 max-w-md">
            <SimpleAudioPlayer
              className="mt-0"
              src={EXTRA_AUDIO.capa}
              titulo="Boas-vindas do autor"
              legenda="Mensagem de abertura — ouça antes de começar a leitura"
            />
          </div>
        </div>
      </section>

      {/* métricas da obra */}
      <section className="mx-auto max-w-5xl px-5 py-10">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-lg border border-border bg-card p-4">
              <p className="text-2xl font-extrabold tracking-tight text-primary">{s.value}</p>
              <p className="mt-0.5 text-sm font-bold">{s.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{s.hint}</p>
            </div>
          ))}
        </div>
      </section>

      {/* navegação rápida pelo sumário */}
      <section className="mx-auto max-w-5xl px-5 pb-6">
        <div className="mb-4 flex items-center gap-2">
          <LayoutGrid className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
            Sumário completo
          </h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {chapters.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => onNavigate(ch.id)}
              className="group flex h-full flex-col rounded-lg border border-border bg-card p-4 text-left transition-colors hover:border-primary/50 hover:bg-accent/50"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                  {ch.label}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                  <Clock3 className="h-3 w-3" />
                  {ch.readingMinutes} min
                </span>
              </div>
              <span className="mt-2 line-clamp-2 text-sm font-bold leading-snug">{ch.title}</span>
              {ch.tagline && (
                <span className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                  {ch.tagline}
                </span>
              )}
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                <BookMarked className="h-3.5 w-3.5" />
                Ler agora
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}