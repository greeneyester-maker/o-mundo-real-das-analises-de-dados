import { BOOK } from "@/data/bookData";
import type { BookBlock, Chapter } from "@/data/types";

function cleanDisplay(s: string): string {
  return s
    .replace(/\[([^\]\n]+)\]\(https?:\/\/[^)\s]+\)/g, "$1")
    .replace(/[*~]/g, "");
}

export interface SearchHit {
  chapterId: string;
  chapterLabel: string;
  blockId: string;
  kind: "chapter" | "box" | "paragraph" | "heading" | "list" | "quote" | "figure" | "question" | "glossary" | "recap" | "table" | "fluxo";
  title: string;
  snippet: string;
  score: number;
}

interface IndexEntry {
  chapterId: string;
  chapterLabel: string;
  blockId: string;
  kind: SearchHit["kind"];
  title: string;
  text: string;
}

function blockTexts(bl: BookBlock): string[] {
  switch (bl.type) {
    case "heading":
    case "paragraph":
    case "quote":
    case "recap":
      return [bl.text];
    case "list":
      return bl.items;
    case "figure":
      return [bl.caption, bl.alt];
    case "question":
      return [bl.title, bl.text];
    case "table":
      return [...bl.headers, ...bl.rows.flat()];
    case "fluxo":
      return [bl.title ?? "", ...bl.columns.flatMap((c) => [c.label, ...c.steps])];
    case "box": {
      const out = [bl.title, bl.subtitle ?? "", ...bl.rows];
      if (bl.checklist) out.push(...bl.checklist.items.map((i) => i.text));
      return out;
    }
    default:
      return [];
  }
}

function blockTitle(ch: Chapter, bl: BookBlock): string {
  if (bl.type === "heading") return cleanDisplay(bl.text);
  if (bl.type === "box") return cleanDisplay(bl.subtitle ? `${bl.title} — ${bl.subtitle}` : bl.title);
  return ch.title;
}

export const SEARCH_INDEX: IndexEntry[] = (() => {
  const entries: IndexEntry[] = [];
  for (const ch of BOOK.chapters) {
    entries.push({
      chapterId: ch.id,
      chapterLabel: ch.label,
      blockId: ch.id,
      kind: "chapter",
      title: ch.title,
      text: `${ch.title} ${ch.tagline ?? ""}`,
    });
    for (const bl of ch.blocks) {
      const text = cleanDisplay(blockTexts(bl).join(" \u2014 "));
      if (!text.trim()) continue;
      entries.push({
        chapterId: ch.id,
        chapterLabel: ch.label,
        blockId: bl.id,
        kind: bl.type === "box" ? "box" : bl.type === "list" ? "list" : bl.type,
        title: blockTitle(ch, bl),
        text,
      });
    }
  }
  for (const g of BOOK.glossary) {
    entries.push({
      chapterId: "glossario",
      chapterLabel: "Glossário",
      blockId: `glossario-${g.term}`,
      kind: "glossary",
      title: g.term,
      text: `${g.term} ${g.definition}`,
    });
  }
  return entries;
})();

function norm(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/** Mapeia um índice do texto normalizado de volta para o texto original. */
function mapIndexBack(normIdx: number, original: string) {
  let oi = 0;
  let ni = 0;
  while (oi < original.length && ni < normIdx) {
    const ch = original[oi];
    oi += 1;
    const dec = ch.normalize("NFD").replace(/[\u0300-\u036f]/g, "").length;
    ni += dec;
  }
  return oi;
}

export function searchBook(query: string, limit = 24): SearchHit[] {
  const q = norm(query.trim());
  if (q.length < 2) return [];
  const terms = q.split(/\s+/);
  const hits: SearchHit[] = [];
  for (const e of SEARCH_INDEX) {
    const hay = norm(e.text);
    let score = 0;
    let ok = true;
    let firstIdx = -1;
    for (const t of terms) {
      const idx = hay.indexOf(t);
      if (idx === -1) {
        ok = false;
        break;
      }
      if (firstIdx === -1) firstIdx = idx;
      score += idx === 0 ? 12 : idx < 30 ? 8 : 4;
    }
    if (!ok) continue;
    if (e.kind === "chapter") score += 6;
    if (e.kind === "glossary") score += 4;
    if (e.kind === "box") score += 2;
    const start = Math.max(0, mapIndexBack(firstIdx, e.text) - 60);
    hits.push({
      chapterId: e.chapterId,
      chapterLabel: e.chapterLabel,
      blockId: e.blockId,
      kind: e.kind,
      title: e.title,
      snippet:
        (start > 0 ? "\u2026" : "") +
        e.text.slice(start, start + 180).replace(/\s+/g, " ") +
        "\u2026",
      score,
    });
  }
  hits.sort((a, b) => b.score - a.score);
  return hits.slice(0, limit);
}