import { useSyncExternalStore } from "react";

/**
 * Modo Foco (ocultar ilustracoes) com persistencia em localStorage.
 * Estado global minimalista: evita prop-drilling entre Header e BookFigure.
 */
const STORAGE_KEY = "l3-livro-modo-foco";

let focus = false;
const listeners = new Set<() => void>();

function read(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

focus = read();

function emit(): void {
  for (const l of listeners) l();
}

export function getFocusMode(): boolean {
  return focus;
}

export function setFocusMode(value: boolean): void {
  focus = value;
  try {
    window.localStorage.setItem(STORAGE_KEY, value ? "1" : "0");
  } catch {
    /* armazenamento indisponivel: modo vale so para a sessao */
  }
  emit();
}

export function toggleFocusMode(): void {
  setFocusMode(!focus);
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useFocusMode(): boolean {
  return useSyncExternalStore(
    subscribe,
    getFocusMode,
    () => false,
  );
}