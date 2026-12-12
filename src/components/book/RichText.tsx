import type { GlossaryEntry } from "@/data/types";
import { BOOK } from "@/data/bookData";
import { parseRichText, type CompanyLabel } from "@/lib/richText";
import { GlossaryTerm, CompanyLabelTerm } from "./GlossaryTerm";

interface RichTextProps {
  text: string;
  glossary: GlossaryEntry[];
  companies?: CompanyLabel[];
  onOpenGlossary?: (term: string) => void;
  /** Coloca em negrito o rótulo antes de ":" (ligado em parágrafos, listas e boxes). */
  boldLead?: boolean;
}

/** Rótulos com vírgula que também recebem negrito automático. */
const EXPLICIT_LABELS = [
  "Efeitos 3D, sombras e gradientes:",
  "Confiança é operação, não promessa:",
  "Métrica errada, conta certa:",
];

/**
 * Detecta subtítulo embutido no início do texto (ex.: "Geração 2 - BI visual e
 * self-service*:"). Retorna o rótulo (com os dois-pontos) e o restante.
 */
/**
 * Indice do primeiro ':' que NAO esteja dentro de um par de negrito
 * (<strong>…</strong> ou **…**). Os pares sao mascarados por espacos do mesmo
 * tamanho (indices preservados): sem isso, "**OBJETIVO:**" era cortado no meio
 * do par e os asteriscos vazavam como texto literal na tela.
 */
function primeiroIndiceDeRotulo(text: string): number {
  const semMarca = text
    .replace(/<strong>[\s\S]*?<\/strong>/g, (m) => " ".repeat(m.length))
    .replace(/\*\*[\s\S]*?\*\*/g, (m) => " ".repeat(m.length));
  return semMarca.indexOf(":");
}

function splitEmbeddedLabel(
  text: string,
): { label: string; rest: string } | null {
  for (const label of EXPLICIT_LABELS) {
    if (text.startsWith(label)) {
      return { label, rest: text.slice(label.length) };
    }
  }
  const idx = primeiroIndiceDeRotulo(text);
  if (idx <= 0) return null;
  const core = text.slice(0, idx);
  if (core.length < 2 || core.length > 48) return null;
  if (/[.!?]$/.test(core)) return null; // não termina com pontuação final
  if (/^[""]/.test(core)) return null; // não começa com aspas
  if (/^http/i.test(core)) return null; // não é URL
  if (/[0-9]$/.test(core)) return null; // não termina com dígito
  return { label: text.slice(0, idx + 1), rest: text.slice(idx + 1) };
}

/** Renderiza texto com termos de glossário e etiquetas de empresa interativos. */
export function RichText({
  text,
  glossary,
  companies = BOOK.companyLabels,
  onOpenGlossary,
  boldLead = true,
}: RichTextProps) {
  const split = boldLead ? splitEmbeddedLabel(text) : null;

  if (split) {
    return (
      <>
        <strong className="font-bold text-foreground">
          <RichText
            text={split.label}
            glossary={glossary}
            companies={companies}
            onOpenGlossary={onOpenGlossary}
            boldLead={false}
          />
        </strong>
        <RichText
          text={split.rest}
          glossary={glossary}
          companies={companies}
          onOpenGlossary={onOpenGlossary}
          boldLead={false}
        />
      </>
    );
  }

  const parts = parseRichText(text, glossary, companies);
  return (
    <>
      {parts.map((p, i) =>
        p.kind === "term" ? (
          <GlossaryTerm
            key={`${p.value}-${i}`}
            display={p.value}
            entry={p.entry}
            onOpenGlossary={onOpenGlossary}
          />
        ) : p.kind === "bold" ? (
          <strong key={`bold-${i}`} className="font-bold">
            <RichText
              text={p.value}
              glossary={glossary}
              companies={companies}
              onOpenGlossary={onOpenGlossary}
              boldLead={false}
            />
          </strong>
        ) : p.kind === "company" ? (
          <CompanyLabelTerm key={`${p.value}-${i}`} display={p.value} label={p.label} />
        ) : p.kind === "link" ? (
          <a
            key={`${p.value}-${i}`}
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary underline underline-offset-2 hover:opacity-90"
          >
            {p.value}
          </a>
        ) : (
          <span key={i}>{p.value}</span>
        ),
      )}
    </>
  );
}