import { useSyncExternalStore } from "react";

/**
 * Respostas das perguntas da secao "Aprenda Mais".
 * Salvas no localStorage do leitor (chaves aprenda_mais_q1..q4) e
 * espelhadas num store em memoria para as caixas se atualizarem juntas
 * (copy/clear), sem prop-drilling.
 */

export const AM_KEYS = [
  "aprenda_mais_q1",
  "aprenda_mais_q2",
  "aprenda_mais_q3",
  "aprenda_mais_q4",
] as const;

export const AM_QUESTIONS: { key: string; title: string }[] = [
  { key: "aprenda_mais_q1", title: "Pergunta 1 — Os números batem na sua empresa?" },
  { key: "aprenda_mais_q2", title: "Pergunta 2 — Você confia no número sem conferir?" },
  { key: "aprenda_mais_q3", title: "Pergunta 3 — Seu gráfico vai direto ao ponto?" },
  { key: "aprenda_mais_q4", title: "Pergunta 4 — O que você pode passar para a IA?" },
];

let values: Record<string, string> = {};

function load(): void {
  if (typeof window === "undefined") return;
  try {
    for (const k of AM_KEYS) values[k] = window.localStorage.getItem(k) ?? "";
  } catch {
    /* armazenamento indisponivel: respostas ficam so na sessao */
  }
}

load();

const listeners = new Set<() => void>();

function emit(): void {
  for (const l of listeners) l();
}

function persist(): void {
  try {
    for (const k of AM_KEYS) window.localStorage.setItem(k, values[k] ?? "");
  } catch {
    /* ignorado */
  }
}

export function getAnswer(key: string): string {
  return values[key] ?? "";
}

export function setAnswer(key: string, value: string): void {
  values[key] = value;
  persist();
  emit();
}

export function clearAnswers(): void {
  for (const k of AM_KEYS) values[k] = "";
  persist();
  emit();
}

/** Texto pronto para area de transferencia: as 4 perguntas com as respostas. */
export function formatAnswers(): string {
  return AM_QUESTIONS.map(
    (q) => `${q.title}\n${getAnswer(q.key).trim() || "(sem resposta)"}`,
  ).join("\n\n");
}

export async function copyAnswers(): Promise<boolean> {
  const text = formatAnswers();
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // fallback: area temporaria + execCommand (sem permissao / HTTP nao seguro)
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "0";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
}

export function useAnswer(key: string): string {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    () => values[key] ?? "",
    () => "",
  );
}