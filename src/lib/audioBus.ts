/**
 * Um audio por vez.
 *
 * Registro do elemento que esta tocando, compartilhado por TODOS os players
 * do site (capitulos, capa e encerramento): ao iniciar uma faixa, a anterior
 * e pausada — evita dois sons sobrepostos na mesma pagina.
 *
 * Fica num modulo separado (e nao dentro de um componente) porque o player dos
 * capitulos e o player simples precisam enxergar o mesmo registro.
 */

let activeAudio: HTMLAudioElement | null = null;

/** Pausa o audio que estiver tocando, seja de qual player for. */
export function pauseActiveAudio(): void {
  if (activeAudio && !activeAudio.paused) {
    activeAudio.pause();
  }
}

/** Marca o elemento como o audio ativo (sem pausar o anterior: quem chama ja pausou). */
export function setActiveAudio(el: HTMLAudioElement | null): void {
  activeAudio = el;
}

/** Libera o registro, mas somente se ainda for o deste elemento. */
export function clearActiveAudio(el: HTMLAudioElement | null): void {
  if (activeAudio === el) {
    activeAudio = null;
  }
}

/** Velocidades oferecidas no player. */
export const SPEEDS = [1, 1.25, 1.5, 2] as const;

/** mm:ss — tolera duracao desconhecida (NaN) antes de os metadados carregarem. */
export function fmt(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) seconds = 0;
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}