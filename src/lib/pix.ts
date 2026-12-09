/**
 * Configuração de apoio via Pix.
 * PAID_MODE = false  → livro 100% liberado.
 * PAID_MODE = true   → capítulos a partir de FIRST_PAID_CHAPTER exigem código de acesso.
 */
export const PAID_MODE = false;

/** Código a partir do qual o livro é bloqueado quando PAID_MODE = true. */
export const FIRST_PAID_CHAPTER = 2;

export const PIX_PAYLOAD =
  "00020126760014br.gov.bcb.pix0111365064018000239Desvendando o Mundo da Analise de Dados5204000053039865802BR5925JOSE ANTONIO CABRAL DO RE6009SAO PAULO62070503***630486BA";

export const PIX_BENEFICIARY = "José Antonio Cabral do Re";
export const PIX_CITY = "São Paulo";

/** true quando o capítulo está bloqueado no modo pago. */
export function isChapterLocked(chapterNumber: number | null): boolean {
  if (!PAID_MODE) return false;
  return chapterNumber !== null && chapterNumber >= FIRST_PAID_CHAPTER;
}