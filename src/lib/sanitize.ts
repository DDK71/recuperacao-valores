/**
 * Sanitização de entrada (hardening contra XSS / injeção).
 *
 * - remove tags HTML e caracteres de controle antes de qualquer persistência;
 * - normaliza espaços e limita o tamanho de cada campo;
 * - a persistência usa Drizzle ORM com query parametrizada (sem concatenação
 *   de SQL), e o React escapa a saída — dupla proteção contra XSS/SQLi.
 */

const TAGS = /<[^>]*>?/g;
const CONTROLS = /[\u0000-\u001F\u007F]/g;

export function sanitizeText(input: unknown, maxLength = 160): string {
  if (typeof input !== "string") return "";
  return input
    .replace(TAGS, "")
    .replace(CONTROLS, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

/** Mantém apenas letras (com acentos), apóstrofos, hífens e espaços. */
export function sanitizeName(input: unknown, maxLength = 120): string {
  return sanitizeText(input, maxLength * 2)
    .replace(/[^\p{L}\p{M}'\- ]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

export function sanitizeEmail(input: unknown, maxLength = 254): string {
  return sanitizeText(input, maxLength)
    .toLowerCase()
    .replace(/[<>()[\]\\,;:\s]/g, (m) => (m === " " ? "" : ""));
}

export function isValidEmail(value: string): boolean {
  if (!value || value.length > 254) return false;
  if (value.includes("..")) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

/** Fallback defensivo para qualquer texto exibido fora do React. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
