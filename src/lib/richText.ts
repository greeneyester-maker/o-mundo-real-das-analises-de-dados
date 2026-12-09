import type { GlossaryEntry } from "@/data/types";

export interface CompanyLabel {
  company: string;
  label: string;
}

export type RichPart =
  | { kind: "text"; value: string }
  | { kind: "bold"; value: string }
  | { kind: "term"; value: string; entry: GlossaryEntry | null }
  | { kind: "company"; value: string; label: string | null }
  | { kind: "link"; value: string; href: string };

let cachedKey = "";
let cachedRegex: RegExp | null = null;
let cachedMap: Map<string, GlossaryEntry> | null = null;

let cachedCoKey = "";
let cachedCoRegex: RegExp | null = null;
let cachedCoMap: Map<string, string> | null = null;

function normalizeKey(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function escapeRe(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Indice do glossario. O padrao usa os nomes ORIGINAIS (com acento): sem isso,
 * "camada semantica" (sem acento) nunca casa com "camada semântica" no texto.
 */
export function buildGlossaryIndex(glossary: GlossaryEntry[]) {
  const key = glossary.map((g) => g.term).join("|");
  if (key === cachedKey && cachedRegex && cachedMap) {
    return { regex: cachedRegex, map: cachedMap };
  }
  const map = new Map<string, GlossaryEntry>();
  const originais: string[] = [];
  for (const g of glossary) {
    for (const s of [g.alias, g.term]) {
      map.set(normalizeKey(s), g);
      originais.push(s);
    }
  }
  const sorted = [...new Set(originais)].sort((a, b) => b.length - a.length);
  const pattern = sorted.map(escapeRe).join("|");
  // aceita "(LLM)*", "sell-in)*," - fecha-parenteses opcional antes do asterisco
  const regex = new RegExp(`\\b(?:${pattern})s?\\)?\\*`, "gi");
  cachedKey = key;
  cachedRegex = regex;
  cachedMap = map;
  return { regex, map };
}

/** Indice das etiquetas de empresa (marcador ~). */
export function buildCompanyIndex(companies: CompanyLabel[]) {
  const key = companies.map((c) => c.company).join("|");
  if (key === cachedCoKey && cachedCoRegex && cachedCoMap) {
    return { regex: cachedCoRegex, map: cachedCoMap };
  }
  const map = new Map<string, string>();
  const originais: string[] = [];
  for (const c of companies) {
    map.set(normalizeKey(c.company), c.label);
    originais.push(c.company);
  }
  const sorted = [...new Set(originais)].sort((a, b) => b.length - a.length);
  const regex = new RegExp(`\\b(?:${sorted.map(escapeRe).join("|")})\\~`, "gi");
  cachedCoKey = key;
  cachedCoRegex = regex;
  cachedCoMap = map;
  return { regex, map };
}

/** Converte texto com marcas "termo*" e "empresa~" em partes interativas. */
export function parseRichText(
  text: string,
  glossary: GlossaryEntry[],
  companies: CompanyLabel[] = [],
): RichPart[] {
  const parts: RichPart[] = [];
  let consumido = 0;

  // links markdown [texto](url) — prioridade sobre os demais marcadores
  const linkRe = /\[([^\]\n]+)\]\((https?:\/\/[^)\s]+)\)/g;
  let lm: RegExpExecArray | null;
  while ((lm = linkRe.exec(text)) !== null) {
    if (lm.index > consumido) {
      parts.push(...parseRichText(text.slice(consumido, lm.index), glossary, companies));
    }
    parts.push({ kind: "link", value: lm[1], href: lm[2] });
    consumido = lm.index + lm[0].length;
  }
  if (consumido > 0) {
    if (consumido >= text.length) return parts;
    text = text.slice(consumido);
    consumido = 0;
  }

  // negrito **...** — conteudo pode conter uma marca de glossário solta (termo*)
  const boldRe = /\*\*((?:[^*]|\*(?!\*))+?)\*\*/g;
  let bm: RegExpExecArray | null;
  while ((bm = boldRe.exec(text)) !== null) {
    if (bm.index > consumido) {
      parts.push(...parseRichText(text.slice(consumido, bm.index), glossary, companies));
    }
    parts.push({ kind: "bold", value: bm[1] });
    consumido = bm.index + bm[0].length;
  }
  if (consumido > 0) {
    if (consumido >= text.length) return parts;
    text = text.slice(consumido);
    consumido = 0;
  }

  const empReg = companies.length ? buildCompanyIndex(companies) : null;
  if (empReg) {
    empReg.regex.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = empReg.regex.exec(text)) !== null) {
      if (m.index > consumido) {
        parts.push(...parseRichText(text.slice(consumido, m.index), glossary, []));
      }
      const display = m[0].replace(/\~$/, "");
      const label = empReg.map.get(normalizeKey(display)) ?? null;
      parts.push({ kind: "company", value: display, label });
      consumido = m.index + m[0].length;
    }
    if (consumido >= text.length) return parts;
    text = text.slice(consumido);
    consumido = 0;
  }

  const { regex, map } = buildGlossaryIndex(glossary);
  regex.lastIndex = 0;
  let g: RegExpExecArray | null;
  while ((g = regex.exec(text)) !== null) {
    if (g.index > consumido) {
      parts.push({ kind: "text", value: text.slice(consumido, g.index) });
    }
    const display = g[0].replace(/\*$/, "");
    const lookup = normalizeKey(display.replace(/\)$/, "")).replace(/s$/, "");
    const entry = map.get(lookup) ?? map.get(normalizeKey(display)) ?? null;
    parts.push({ kind: "term", value: display, entry });
    consumido = g.index + g[0].length;
  }
  if (consumido < text.length) {
    parts.push({ kind: "text", value: text.slice(consumido) });
  }
  return parts;
}

/** Remove as marcas para textos onde tooltips nao se aplicam. */
export function stripTermMarks(text: string) {
  return text.replace(/[*~]/g, "");
}