export type BoxCategory =
  | "caso"
  | "recapitulacao"
  | "trajetoria"
  | "ia"
  | "desafio"
  | "referencias"
  | "plano90"
  | "passos"
  | "licao"
  | "portfolio"
  | "citacao";

export interface CompanyLabel {
  company: string;
  label: string;
}

export interface GlossaryEntry {
  term: string;
  alias: string;
  definition: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
}

export interface Checklist {
  label: string;
  items: ChecklistItem[];
}

export type BookBlock =
  | { type: "heading"; id: string; level: number; text: string }
  | { type: "recap"; id: string; text: string; storageKey: string }
  | { type: "paragraph"; id: string; text: string }
  | { type: "quote"; id: string; text: string }
  | { type: "list"; id: string; items: string[] }
  | {
      type: "box";
      id: string;
      category: BoxCategory;
      title: string;
      subtitle?: string;
      rows: string[];
      checklist?: Checklist;
    }
  | {
      type: "figure";
      id: string;
      file: string;
      caption: string;
      alt: string;
      explanation?: string;
      question?: string;
    }
  | {
      type: "table";
      id: string;
      headers: string[];
      rows: string[][];
    }
  | {
      type: "fluxo";
      id: string;
      title?: string;
      /** Colunas lado a lado: a 1a em tom neutro (formal/problema), a 2a em ambar (real/solucao). */
      columns: { label: string; steps: string[] }[];
    }
  | {
      type: "question";
      id: string;
      title: string;
      text: string;
      storageKey: string;
      showActions?: boolean;
    };

export interface ChapterNote {
  term: string;
  definition: string;
}

export interface Chapter {
  id: string;
  kind: "prefacio" | "capitulo" | "glossario" | "autor" | "aprenda-mais";
  number: number | null;
  label: string;
  title: string;
  tagline?: string;
  wordCount: number;
  readingMinutes: number;
  /** Quantidade de termos do glossário marcados no capítulo (contagem real do build). */
  termCount?: number;
  blocks: BookBlock[];
  notes: ChapterNote[];
}

export interface Book {
  meta: { title: string; subtitle: string; author: string };
  chapters: Chapter[];
  glossary: GlossaryEntry[];
  companyLabels: CompanyLabel[];
  sumario: string[];
}