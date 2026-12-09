import { ArrowLeft, ArrowRight, BookOpenCheck, Check, Circle, Clock3, Eye, EyeOff, ExternalLink, FileText, HeartHandshake, Lock, Star } from "lucide-react";
import { useEffect, useState } from "react";
import type { BookBlock, Chapter, GlossaryEntry } from "@/data/types";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";

const PORTFOLIO_URL = "https://jose-cabral-perfil-profissional.lovable.app/";
import { RichText } from "./RichText";
import { BoxCard } from "./BoxCard";
import { GlossaryPage } from "./GlossaryPage";
import { SupportCard } from "./SupportCard";
import { FigureCard } from "./FigureCard";
import { BookFigure } from "./BookFigure";
import { QuestionBlock } from "./QuestionBlock";
import { CHAPTER_AUDIO, ChapterAudioPlayer, EXTRA_AUDIO } from "./ChapterAudioPlayer";
import { SimpleAudioPlayer } from "./SimpleAudioPlayer";
import { FIGURE_SOURCES } from "@/data/figures";
import { PixModal } from "./PixModal";
import { ShareButton } from "./ShareButton";
import { cn } from "@/lib/utils";
import { isChapterLocked } from "@/lib/pix";
import { useFocusMode } from "@/lib/focusMode";

interface ChapterViewProps {
  chapter: Chapter;
  glossary: GlossaryEntry[];
  checked: Record<string, boolean>;
  onToggleCheck: (id: string, value: boolean) => void;
  onOpenGlossary: (term: string) => void;
  prev: Chapter | null;
  next: Chapter | null;
  onNavigate: (chapterId: string) => void;
  focusTerm?: string;
  isRead: boolean;
  onToggleRead: (chapterId: string) => void;
}

export function ChapterView({
  chapter,
  glossary,
  checked,
  onToggleCheck,
  onOpenGlossary,
  prev,
  next,
  onNavigate,
  focusTerm,
  isRead,
  onToggleRead,
}: ChapterViewProps) {
  const [pixOpen, setPixOpen] = useState(false);

  if (chapter.kind === "glossario") {
    return <GlossaryPage glossary={glossary} focusTerm={focusTerm} />;
  }

  if (chapter.kind === "autor") {
    return <AuthorPage chapter={chapter} glossary={glossary} onOpenGlossary={onOpenGlossary} />;
  }

  if (isChapterLocked(chapter.number)) {
    return (
      <article className="pb-10">
        <ChapterHeader chapter={chapter} />
        <div className="mt-10 rounded-lg border border-border bg-card p-8 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
            <Lock className="h-5 w-5" />
          </span>
          <h2 className="mt-4 text-lg font-bold">Este capítulo faz parte da edição apoiada</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            Para liberar {chapter.label} e os demais capítulos, escolha qualquer valor de apoio
            via Pix e receba o código de acesso.
          </p>
          <Button className="mt-5 gap-2" onClick={() => setPixOpen(true)}>
            <HeartHandshake className="h-4 w-4" />
            Apoiar e desbloquear
          </Button>
        </div>
        <PixModal open={pixOpen} onClose={() => setPixOpen(false)} />
      </article>
    );
  }

  return (
    <article className="min-w-0 pb-10">
      <ChapterHeader chapter={chapter} />
      <div className="mt-3 flex justify-end">
        <ShareButton chapterId={chapter.id} chapterLabel={chapter.label} chapterTitle={chapter.title} />
      </div>
      {chapter.kind === "aprenda-mais" ? (
        <SimpleAudioPlayer
          key="aprenda-mais-audio"
          src={EXTRA_AUDIO.encerramento}
          titulo="Encerramento — mensagem final do autor"
          legenda="Ouça o fechamento do livro antes de partir para a prática"
        />
      ) : (
        CHAPTER_AUDIO[chapter.id] && (
          <ChapterAudioPlayer key={chapter.id} chapterId={chapter.id} />
        )
      )}
      <div
        className="mt-8 space-y-6"
        style={{ fontSize: "var(--reading-size)", lineHeight: "var(--reading-leading)" }}
      >
        {chapter.blocks.map((bl) => (
          <BlockRenderer
            key={bl.id}
            block={bl}
            chapterId={chapter.id}
            glossary={glossary}
            checked={checked}
            onToggleCheck={onToggleCheck}
            onOpenGlossary={onOpenGlossary}
          />
        ))}
      </div>
      {chapter.notes.length > 0 && <NotesBlock chapter={chapter} />}
      <ReadToggle
        isRead={isRead}
        label={chapter.label}
        onToggle={() => onToggleRead(chapter.id)}
      />
      <SupportCard onSupport={() => setPixOpen(true)} chapterLabel={chapter.label} />
      <PrevNext prev={prev} next={next} onNavigate={onNavigate} />
      <div className="mt-6 flex justify-center border-t border-border pt-6">
        <ShareButton chapterId={chapter.id} chapterLabel={chapter.label} chapterTitle={chapter.title} />
      </div>
      <PixModal open={pixOpen} onClose={() => setPixOpen(false)} />
    </article>
  );
}

/** Adapta um bloco figure do livro ao componente BookFigure (com lightbox). */
function BookFigureWrapper({
  id,
  file,
  caption,
  alt,
  explanation,
  question,
}: {
  id: string;
  file: string;
  caption: string;
  alt: string;
  explanation?: string;
  question?: string;
}) {
  const src = FIGURE_SOURCES[file] ?? "";
  // Dois formatos oficiais de legenda:
  //   "Figura X.Y — Título..." (32 ilustracoes originais, com travessao)
  //   "Figura X.Y. Título..."  (novas ilustracoes 4K do Cap. 2/8, com ponto)
  const dash = caption.indexOf(" — ");
  let number: string;
  let title: string;
  if (dash >= 0) {
    number = caption.slice(0, dash);
    title = caption.slice(dash + 3);
  } else {
    const ponto = caption.match(/^(Figura [0-9.]+)\.\s*(.*)$/);
    if (ponto) {
      number = ponto[1];
      title = ponto[2];
    } else {
      number = "Figura";
      title = caption;
    }
  }
  return (
    <BookFigure
      id={id}
      number={number}
      title={title.length > 90 ? title.slice(0, 90) + "…" : title}
      src={src}
      caption={title}
      alt={alt}
      explanation={explanation}
      question={question}
    />
  );
}

/** Indica se um titulo e uma pergunta-guia (recebe destaque na margem). */
function isQuestionHeading(text: string): boolean {
  return text.trim().endsWith("?");
}

/** Numero da pergunta ("8-12.") em fonte menor, antes do texto. */
function QuestionNumber({ text }: { text: string }) {
  const m = text.match(/^(\d+(?:-\d+)?)\.\s+/);
  if (!m) return null;
  return (
    <span className="mr-1.5 font-mono text-[0.72em] font-semibold text-muted-foreground">
      {m[1]}.
    </span>
  );
}

/**
 * Caixa branca: espaco para o leitor anotar a resposta ANTES de ler os
 * paragrafos (formato das materias de estudo). Fica salva no navegador.
 */
function AnswerBox({ storageKey }: { storageKey: string }) {
  const chave = "resposta-" + storageKey;
  const [valor, setValor] = useState<string>(() => {
    try {
      return localStorage.getItem(chave) ?? "";
    } catch {
      return "";
    }
  });
  return (
    <div className="mt-2 mb-5 rounded-md border border-border bg-card p-3">
      <textarea
        value={valor}
        onChange={(e) => {
          setValor(e.target.value);
          // a caixa cresce conforme a pessoa escreve
          const el = e.target;
          el.style.height = "auto";
          el.style.height = el.scrollHeight + "px";
          try {
            localStorage.setItem(chave, e.target.value);
          } catch {
            /* navegacao privada: segue sem salvar */
          }
        }}
        ref={(el) => {
          if (el) {
            el.style.height = "auto";
            el.style.height = el.scrollHeight + "px";
          }
        }}
        rows={1}
        aria-label="Anote sua resposta depois de ler"
        placeholder="Anote sua resposta depois de ler..."
        className="w-full min-h-[1.6em] resize-none overflow-hidden border-0 bg-transparent p-0 text-base leading-relaxed text-foreground outline-none placeholder:text-muted-foreground/60 focus:ring-0"
      />
    </div>
  );
}

/** Alternância manual Lido / Não lido no rodapé do capítulo. */
function ReadToggle({
  isRead,
  label,
  onToggle,
}: {
  isRead: boolean;
  label: string;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={cn(
        "mt-12 inline-flex items-center gap-2 rounded-md border px-3 py-2 text-xs font-semibold transition-colors",
        isRead
          ? "border-primary/40 bg-primary/5 text-primary hover:bg-primary/10"
          : "border-border text-muted-foreground hover:bg-secondary hover:text-foreground",
      )}
    >
      {isRead ? <Check className="h-3.5 w-3.5" /> : <Circle className="h-3.5 w-3.5" />}
      {isRead ? `${label} marcado como lido` : `Marcar ${label} como lido`}
    </button>
  );
}

/** No Modo Foco, os quadros de apoio ficam ocultos (com botao para revezar). */
function FocusBox({
  block,
  glossary,
  checked,
  onToggleCheck,
  onOpenGlossary,
}: {
  block: BookBlock & { type: "box" };
  glossary: GlossaryEntry[];
  checked: Record<string, boolean>;
  onToggleCheck: (id: string, value: boolean) => void;
  onOpenGlossary: (term: string) => void;
}) {
  const focus = useFocusMode();
  const [revealed, setRevealed] = useState(false);
  // ao desligar/religar o modo foco pelo cabecalho, o estado individual volta ao
  // padrao (tudo recolhido) - senao o botao principal parecia perder a funcao
  useEffect(() => {
    if (!focus) setRevealed(false);
  }, [focus]);
  if (!focus) {
    return (
      <BoxCard
        block={block}
        glossary={glossary}
        checked={checked}
        onToggleCheck={onToggleCheck}
        onOpenGlossary={onOpenGlossary}
      />
    );
  }
  if (revealed) {
    return (
      <div id={block.id} className="scroll-mt-24">
        <BoxCard
          block={block}
          glossary={glossary}
          checked={checked}
          onToggleCheck={onToggleCheck}
          onOpenGlossary={onOpenGlossary}
        />
        <div className="mt-1.5 flex justify-end">
          <Button
            variant="ghost"
            size="sm"
            className="gap-1.5 text-xs text-muted-foreground"
            onClick={() => setRevealed(false)}
          >
            <EyeOff className="h-3.5 w-3.5" />
            Ocultar quadro
          </Button>
        </div>
      </div>
    );
  }
  return (
    <div
      id={block.id}
      className="scroll-mt-24 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-dashed border-border bg-muted/40 px-4 py-3"
    >
      <span className="text-sm text-muted-foreground">
        <span className="font-semibold text-foreground">{block.title}</span> oculto pelo Modo
        Foco
      </span>
      <Button variant="outline" size="sm" className="gap-1.5 text-xs" onClick={() => setRevealed(true)}>
        <Eye className="h-3.5 w-3.5" />
        Ver quadro
      </Button>
    </div>
  );
}

function ChapterHeader({ chapter }: { chapter: Chapter }) {
  return (
    <header className="border-b border-border pb-6">
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="accent">
          <BookOpenCheck className="h-3.5 w-3.5" />
          {chapter.label}
        </Badge>
        {chapter.tagline && (
          <Badge variant="outline" className="font-medium normal-case">
            {chapter.tagline}
          </Badge>
        )}
      </div>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
        {chapter.title}
      </h1>
      <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Clock3 className="h-3.5 w-3.5" />
          {chapter.readingMinutes} min de leitura
        </span>
        <span className="inline-flex items-center gap-1.5">
          <FileText className="h-3.5 w-3.5" />
          {chapter.wordCount.toLocaleString("pt-BR")} palavras
        </span>
        {!!chapter.termCount && (
          <span className="inline-flex items-center gap-1.5">
            <Star className="h-3.5 w-3.5" />
            {chapter.termCount} termos explicados
          </span>
        )}
        {chapter.notes.length > 0 && (
          <span className="inline-flex items-center gap-1.5">
            <Star className="h-3.5 w-3.5" />
            {chapter.notes.length} termos explicados
          </span>
        )}
      </div>
    </header>
  );
}

function BlockRenderer({
  block,
  chapterId,
  glossary,
  checked,
  onToggleCheck,
  onOpenGlossary,
}: {
  block: BookBlock;
  glossary: GlossaryEntry[];
  chapterId: string;
  checked: Record<string, boolean>;
  onToggleCheck: (id: string, value: boolean) => void;
  onOpenGlossary: (term: string) => void;
}) {
  switch (block.type) {
    case "recap":
      return (
        <div id={block.id} className="scroll-mt-24">
          <div className="flex gap-2.5">
            <span
              aria-hidden="true"
              className="mt-[0.35em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
            />
            <div className="min-w-0 flex-1">
              <p className="text-[0.98em] font-medium leading-relaxed text-foreground">
                {block.text}
              </p>
              <AnswerBox storageKey={chapterId + "-" + block.id} />
            </div>
          </div>
        </div>
      );
    case "heading":
      if (isQuestionHeading(block.text)) {
        if (block.level >= 3) {
          return (
            <div id={block.id} className="scroll-mt-24 pt-3">
              <h3 className="text-[1.02em] font-medium text-muted-foreground">
                <QuestionNumber text={block.text} />
                <RichText
                  text={block.text.replace(/^\d+(?:-\d+)?\.\s+/, "")}
                  glossary={glossary}
                  onOpenGlossary={onOpenGlossary}
                  boldLead={false}
                />
              </h3>
              <AnswerBox storageKey={chapterId + "-" + block.id} />
            </div>
          );
        }
        return (
          <h2
            id={block.id}
            className="scroll-mt-24 mt-8 border-l-4 border-l-primary bg-primary/5 py-2 pl-3 pr-2 text-[1.28em] font-extrabold tracking-tight first:mt-0"
          >
            <QuestionNumber text={block.text} />
            <RichText
              text={block.text.replace(/^\d+(?:-\d+)?\.\s+/, "")}
              glossary={glossary}
              onOpenGlossary={onOpenGlossary}
              boldLead={false}
            />
          </h2>
        );
      }
      if (block.level >= 3) {
        return (
          <h3 id={block.id} className="scroll-mt-24 pt-2 text-[1.15em] font-bold">
            <RichText
              text={block.text}
              glossary={glossary}
              onOpenGlossary={onOpenGlossary}
              boldLead={false}
            />
          </h3>
        );
      }
      return (
        <h2
          id={block.id}
          className="scroll-mt-24 mt-8 border-l-4 border-l-primary bg-primary/5 py-2 pl-3 pr-2 text-[1.28em] font-extrabold tracking-tight first:mt-0"
        >
          <RichText
            text={block.text}
            glossary={glossary}
            onOpenGlossary={onOpenGlossary}
            boldLead={false}
          />
        </h2>
      );
    case "paragraph": {
      const m = block.text.match(/^(\d+)\.\s+/);
      const corpo = m ? block.text.slice(m[0].length) : block.text;
      if (!m) {
        return (
          <p id={block.id} className="scroll-mt-24">
            <RichText text={corpo} glossary={glossary} onOpenGlossary={onOpenGlossary} />
          </p>
        );
      }
      return (
        <p id={block.id} className="scroll-mt-24 grid grid-cols-[1.9rem_1fr] gap-3">
          <span
            aria-hidden="true"
            className="pt-[0.2em] text-right font-mono text-[0.78em] font-bold leading-relaxed text-muted-foreground/60"
          >
            {m[1]}
          </span>
          <span className="min-w-0">
            <RichText text={corpo} glossary={glossary} onOpenGlossary={onOpenGlossary} />
          </span>
        </p>
      );
    }
    case "quote":
      return (
        <blockquote
          id={block.id}
          className="scroll-mt-24 rounded-lg border-l-4 border-l-primary bg-accent/60 px-5 py-4 text-[1.05em] font-semibold"
        >
          <RichText
            text={block.text}
            glossary={glossary}
            onOpenGlossary={onOpenGlossary}
            boldLead={false}
          />
        </blockquote>
      );
    case "list":
      return (
        <ul id={block.id} className="scroll-mt-24 space-y-2 pl-1">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              <span>
                <RichText text={item} glossary={glossary} onOpenGlossary={onOpenGlossary} boldLead={!/^\d+\.\s/.test(item)} />
              </span>
            </li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div id={block.id} className="scroll-mt-24 overflow-x-auto">
          <table className="w-full border-collapse text-[0.92em]">
            <thead>
              <tr>
                {block.headers.map((h, i) => (
                  <th
                    key={i}
                    className="border border-border bg-primary/5 px-3 py-2 text-left align-bottom font-bold text-primary"
                  >
                    <RichText text={h} glossary={glossary} onOpenGlossary={onOpenGlossary} boldLead={false} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i} className={i % 2 ? "bg-muted/30" : undefined}>
                  {row.map((cell, j) => (
                    <td key={j} className="border border-border px-3 py-2 align-top leading-relaxed">
                      <RichText text={cell} glossary={glossary} onOpenGlossary={onOpenGlossary} boldLead={false} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "diagrama":
      return (
        <div
          id={block.id}
          className="scroll-mt-24 overflow-hidden rounded-lg border border-border border-l-4 border-l-primary bg-muted/40"
        >
          {block.title && (
            <p className="border-b border-border/60 px-4 pb-2 pt-3 text-[0.8em] font-bold uppercase tracking-wide text-primary">
              {block.title}
            </p>
          )}
          <pre className="overflow-x-auto px-4 py-3 font-mono text-[0.76em] leading-relaxed text-foreground/90">
            {block.lines.join("\n")}
          </pre>
        </div>
      );
    case "box":
      if (block.category !== "referencias" && block.category !== "licao") {
        return (
          <FocusBox
            block={block}
            glossary={glossary}
            checked={checked}
            onToggleCheck={onToggleCheck}
            onOpenGlossary={onOpenGlossary}
          />
        );
      }
      return (
        <BoxCard
          block={block}
          glossary={glossary}
          checked={checked}
          onToggleCheck={onToggleCheck}
          onOpenGlossary={onOpenGlossary}
        />
      );
    case "figure":
      return (
        <BookFigureWrapper
          id={block.id}
          file={block.file}
          caption={block.caption}
          alt={block.alt}
          explanation={block.explanation}
          question={block.question}
        />
      );
    case "question":
      return (
        <QuestionBlock
          id={block.id}
          title={block.title}
          text={block.text}
          storageKey={block.storageKey}
          showActions={block.showActions}
        />
      );
  }
}

function NotesBlock({ chapter }: { chapter: Chapter }) {
  return (
    <section className="mt-12 rounded-lg border border-dashed border-border bg-muted/30 p-5">
      <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-muted-foreground">
        Notas de rodapé — {chapter.label}
      </h3>
      <dl className="space-y-2.5 text-[0.85em]" style={{ fontSize: "calc(var(--reading-size) * 0.85)" }}>
        {chapter.notes.map((n, i) => (
          <div key={i}>
            <dt className="font-semibold text-primary">{n.term}</dt>
            <dd className="mt-0.5 leading-relaxed text-muted-foreground">{n.definition}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-xs text-muted-foreground">
        Os termos marcados com asterisco no texto também podem ser consultados por tooltip e no{" "}
        <span className="font-semibold text-primary">Glossário completo</span>.
      </p>
    </section>
  );
}

function AuthorPage({
  chapter,
  glossary,
  onOpenGlossary,
}: {
  chapter: Chapter;
  glossary: GlossaryEntry[];
  onOpenGlossary: (term: string) => void;
}) {
  return (
    <article className="pb-10">
      <ChapterHeader chapter={chapter} />
      <div
        className="mt-8 space-y-6"
        style={{ fontSize: "var(--reading-size)", lineHeight: "var(--reading-leading)" }}
      >
        {chapter.blocks.map((bl) => (
          <BlockRenderer
            key={bl.id}
            block={bl}
            chapterId={chapter.id}
            glossary={glossary}
            checked={{}}
            onToggleCheck={() => {}}
            onOpenGlossary={onOpenGlossary}
          />
        ))}
      </div>
      <div className="mt-8">
        <a
          href={PORTFOLIO_URL}
          target="_blank"
          rel="noreferrer"
          className={cn(buttonVariants({ variant: "outline", size: "sm" }), "gap-2")}
        >
          <ExternalLink className="h-3.5 w-3.5" />
          Ver o perfil profissional do autor
        </a>
      </div>
    </article>
  );
}

function PrevNext({
  prev,
  next,
  onNavigate,
}: {
  prev: Chapter | null;
  next: Chapter | null;
  onNavigate: (chapterId: string) => void;
}) {
  return (
    <nav className="mt-14 grid gap-3 border-t border-border pt-8 sm:grid-cols-2">
      {prev ? (
        <Button
          variant="outline"
          className="h-auto w-full min-w-0 justify-start gap-3 overflow-hidden whitespace-normal px-4 py-4 text-left"
          onClick={() => onNavigate(prev.id)}
        >
          <ArrowLeft className="h-4 w-4 shrink-0" />
          <span className="min-w-0 flex-1">
            <span className="block text-xs font-medium text-muted-foreground">
              {prev.label} - anterior
            </span>
            <span className="block line-clamp-2 font-bold leading-snug">
              {prev.title}
            </span>
          </span>
        </Button>
      ) : (
        <div />
      )}
      {next && (
        <Button
          variant="outline"
          className="h-auto w-full min-w-0 justify-between gap-3 overflow-hidden whitespace-normal px-4 py-4 text-left sm:col-start-2 sm:justify-end sm:text-right"
          onClick={() => onNavigate(next.id)}
        >
          <span className="min-w-0 flex-1">
            <span className="block text-xs font-medium text-muted-foreground">
              {next.label} - próxima
            </span>
            <span className="block line-clamp-2 font-bold leading-snug">
              {next.title}
            </span>
          </span>
          <ArrowRight className="h-4 w-4 shrink-0" />
        </Button>
      )}
    </nav>
  );
}