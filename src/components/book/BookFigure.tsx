import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Eye, EyeOff, Maximize2, Minus, Plus, X, ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useFocusMode } from "@/lib/focusMode";

const ZOOM_LEVELS = [100, 150, 200] as const;

interface BookFigureProps {
  id?: string;
  number: string;
  title: string;
  src: string;
  caption: string;
  alt: string;
  explanation?: string;
  question?: string;
}

export function BookFigure({
  id,
  number,
  title,
  src,
  caption,
  alt,
  explanation,
  question,
}: BookFigureProps) {
  const [lightbox, setLightbox] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const focus = useFocusMode();
  const hidden = focus && !revealed;

  return (
    <figure id={id} className="scroll-mt-24">
      {hidden ? (
        <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-border bg-muted/40 px-4 py-3">
          <span className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{number}</span> — ilustração
            oculta pelo Modo Foco
          </span>
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5 text-xs"
            onClick={() => setRevealed(true)}
          >
            <Eye className="h-3.5 w-3.5" />
            Ver ilustração
          </Button>
        </div>
      ) : (
        <div className="relative mx-auto w-full max-w-3xl">
          <div className="overflow-hidden rounded-xl border border-border bg-white p-2 sm:p-3">
            <div
              role="button"
              tabIndex={0}
              onClick={() => setLightbox(true)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setLightbox(true);
                }
              }}
              className="block w-full cursor-zoom-in"
              aria-label={"Ampliar " + number + ": " + title}
            >
              <img
                src={src}
                alt={alt}
                decoding="async"
                className="block h-auto w-full object-contain"
                style={{ aspectRatio: "13 / 6.9" }}
              />
            </div>
          </div>
          <div className="absolute right-3 top-3 flex items-center gap-1.5">
            {focus && (
              <Button
                variant="secondary"
                size="sm"
                className="gap-1.5 text-xs"
                onClick={() => setRevealed(false)}
              >
                <EyeOff className="h-3.5 w-3.5" />
                Ocultar
              </Button>
            )}
            <Button
              variant="secondary"
              size="sm"
              className="gap-1.5 text-xs"
              onClick={() => setLightbox(true)}
            >
              <ZoomIn className="h-3.5 w-3.5" />
              Ampliar
            </Button>
          </div>
        </div>
      )}
      <figcaption className="mx-auto mt-2 max-w-3xl px-1 text-sm leading-relaxed">
        <span className="block font-semibold text-foreground">
          {number}. {caption}
        </span>
        {explanation ? (
          <span className="mt-1 block text-sm text-muted-foreground">
            {explanation}
          </span>
        ) : null}
        {question ? (
          <span className="mt-1.5 block text-sm italic text-foreground/85">
            {question}
          </span>
        ) : null}
      </figcaption>
      {lightbox && (
        <Lightbox
          number={number}
          title={title}
          src={src}
          alt={alt}
          onClose={() => setLightbox(false)}
        />
      )}
    </figure>
  );
}

interface LightboxProps {
  number: string;
  title: string;
  src: string;
  alt: string;
  onClose: () => void;
}

function Lightbox({ number, title, src, alt, onClose }: LightboxProps) {
  const [zoom, setZoom] = useState<number>(100);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "+" || e.key === "=") {
        setZoom((z) => Math.min(200, z + 50));
      }
      if (e.key === "-") {
        setZoom((z) => Math.max(100, z - 50));
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const step = useCallback(
    (dir: 1 | -1) => setZoom((z) => Math.min(200, Math.max(100, z + dir * 50))),
    [],
  );

  return createPortal(
    <div className="fixed inset-0 z-50 flex flex-col">
      <div
        className="animate-fade-in absolute inset-0 bg-ink/80 backdrop-blur-sm"
        onClick={onClose}
      />
      <header className="relative flex items-center justify-between gap-3 border-b border-white/10 bg-ink/90 px-4 py-3 text-ink-foreground">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="shrink-0 rounded bg-white/10 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide">
            {number}
          </span>
          <span className="truncate text-sm font-semibold">{title}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-0.5 rounded-md border border-white/15 p-0.5">
            {ZOOM_LEVELS.map((z) => (
              <button
                key={z}
                type="button"
                onClick={() => setZoom(z)}
                className={cn(
                  "inline-flex h-7 min-w-9 items-center justify-center rounded px-1.5 text-[11px] font-bold transition-colors",
                  zoom === z
                    ? "bg-white text-ink"
                    : "text-ink-muted hover:bg-white/10 hover:text-ink-foreground",
                )}
              >
                {z}%
              </button>
            ))}
          </div>
          <Button
            variant="ghost"
            size="iconSm"
            className="text-ink-foreground hover:bg-white/10 hover:text-ink-foreground"
            onClick={() => step(-1)}
            aria-label="Diminuir zoom"
          >
            <Minus className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="iconSm"
            className="text-ink-foreground hover:bg-white/10 hover:text-ink-foreground"
            onClick={() => step(1)}
            aria-label="Aumentar zoom"
          >
            <Plus className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="iconSm"
            className="text-ink-foreground hover:bg-white/10 hover:text-ink-foreground"
            onClick={onClose}
            aria-label="Fechar"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </header>
      <div className="relative flex-1 overflow-auto p-4">
        <div
          className="mx-auto bg-white"
          style={{
            width: `${zoom}%`,
            minWidth: zoom > 100 ? "min-content" : undefined,
            transition: "width 0.15s ease-out",
          }}
        >
          <img src={src} alt={alt} className="h-auto w-full object-contain" />
        </div>
      </div>
      <footer className="relative border-t border-white/10 bg-ink/90 px-2 py-2 text-center text-[11px] text-ink-muted">
        <Maximize2 className="mr-1 inline h-3 w-3" />
        Arraste para navegar · Esc para fechar · + e - para zoom
      </footer>
    </div>,
    document.body,
  );
}