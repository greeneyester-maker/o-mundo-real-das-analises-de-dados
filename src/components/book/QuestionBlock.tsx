import { useCallback, useEffect, useRef, useState } from "react";
import { Check, ClipboardCopy, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { clearAnswers, copyAnswers, setAnswer, useAnswer } from "@/lib/aprendaMaisStore";

interface QuestionBlockProps {
  id: string;
  title: string;
  text: string;
  storageKey: string;
  showActions?: boolean;
}

/** Pergunta de reflexão com caixa de anotação salva no navegador do leitor. */
export function QuestionBlock({
  id,
  title,
  text,
  storageKey,
  showActions,
}: QuestionBlockProps) {
  const value = useAnswer(storageKey);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const savedTimer = useRef<number | undefined>(undefined);
  const copyTimer = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      window.clearTimeout(savedTimer.current);
      window.clearTimeout(copyTimer.current);
    },
    [],
  );

  const onChange = useCallback(
    (v: string) => {
      setAnswer(storageKey, v);
      setSaved(true);
      window.clearTimeout(savedTimer.current);
      savedTimer.current = window.setTimeout(() => setSaved(false), 2200);
    },
    [storageKey],
  );

  const onCopy = useCallback(async () => {
    const ok = await copyAnswers();
    setCopied(ok);
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 2200);
  }, []);

  const onClear = useCallback(() => {
    if (
      window.confirm(
        "Apagar todas as suas respostas salvas neste navegador? Essa ação não pode ser desfeita.",
      )
    ) {
      clearAnswers();
    }
  }, []);

  return (
    <div
      id={id}
      className="scroll-mt-24 rounded-lg border border-border bg-card/60 px-4 py-3.5"
    >
      <h4 className="text-[0.98em] font-bold text-foreground">{title}</h4>
      <p className="mt-1 text-[0.92em] leading-relaxed text-muted-foreground">{text}</p>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        placeholder="Anotação opcional: um lembrete, uma dúvida ou uma pesquisa adicional."
        aria-label={title}
        className="mt-2.5 w-full resize-y rounded-md border border-border bg-background px-3 py-2 text-base leading-relaxed text-foreground transition-colors placeholder:text-muted-foreground/70 focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
      />
      <div className="mt-1.5 flex min-h-6 flex-wrap items-center justify-between gap-2">
        <span
          className={
            saved
              ? "inline-flex items-center gap-1 text-[11px] font-medium text-primary transition-opacity"
              : "inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground/0 transition-opacity"
          }
          aria-live="polite"
        >
          {saved && <Check className="h-3 w-3" />}
          {saved && "Salvo no seu navegador"}
        </span>
        {showActions && (
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-1.5 text-xs" onClick={onCopy}>
              <ClipboardCopy className="h-3.5 w-3.5" />
              {copied ? "Copiado!" : "Copiar minhas respostas"}
            </Button>
            <Button variant="ghost" size="sm" className="gap-1.5 text-xs" onClick={onClear}>
              <Trash2 className="h-3.5 w-3.5" />
              Limpar respostas
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}