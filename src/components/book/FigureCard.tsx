import { FIGURE_SOURCES } from "@/data/figures";

interface FigureCardProps {
  id: string;
  file: string;
  caption: string;
  alt: string;
}

/** Figura oficial do livro com legenda e texto alternativo. */
export function FigureCard({ id, file, caption, alt }: FigureCardProps) {
  const src = FIGURE_SOURCES[file];
  return (
    <figure id={id} className="scroll-mt-24">
      <div className="overflow-hidden rounded-lg border border-border bg-card p-3 sm:p-4">
        {src ? (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="h-auto w-full"
          />
        ) : (
          <div className="flex h-40 items-center justify-center text-xs text-muted-foreground">
            Imagem indisponível: {file}
          </div>
        )}
      </div>
      <figcaption className="mt-2 px-1 text-center text-[0.78em] leading-relaxed text-muted-foreground">
        {caption}
      </figcaption>
    </figure>
  );
}