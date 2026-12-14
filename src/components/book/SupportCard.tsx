import { HeartHandshake } from "lucide-react";
import { SupportButton } from "@/components/book/SupportButton";

interface SupportCardProps {
  onSupport: () => void;
  chapterLabel?: string;
}

/** Card discreto de apoio via Pix exibido ao final dos capítulos. */
export function SupportCard({ onSupport, chapterLabel }: SupportCardProps) {
  return (
    <section className="mt-12 overflow-hidden rounded-lg border border-border bg-gradient-to-br from-accent/70 to-card">
      <div className="flex flex-col items-start gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
            <HeartHandshake className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-sm font-bold">Gostou{chapterLabel ? ` do ${chapterLabel}` : ""}?</h3>
            <p className="mt-1 max-w-md text-xs leading-relaxed text-muted-foreground">
              Apoie a obra com qualquer valor via Pix e ajude a manter a leitura independente
              acessível a mais pessoas.
            </p>
          </div>
        </div>
        <SupportButton
          onSupport={onSupport}
          className="shrink-0 bg-black text-white hover:bg-[#26262b] dark:bg-white dark:text-black dark:hover:bg-[#e4e4e7]"
        />
      </div>
    </section>
  );
}
