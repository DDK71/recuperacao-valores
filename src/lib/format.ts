/** Formatação e utilitários compartilhados (sem dependências de servidor). */

function pad(value: number): string {
  return String(value).length === 1 ? `0${value}` : String(value);
}

export function onlyDigits(value: string, max = 20): string {
  return value.replace(/\D+/g, "").slice(0, max);
}

/* ------------------------------------------------------ data ---------- */

function validDate(day: number, month: number, year: number): boolean {
  const currentYear = new Date().getFullYear();
  if (year < 1900 || year > currentYear || month < 1 || month > 12) {
    return false;
  }
  const daysInMonth = new Date(year, month, 0).getDate();
  return day >= 1 && day <= daysInMonth;
}

/** Máscara dd/mm/aaaa aplicada enquanto o usuário digita. */
export function formatBirthDate(value: string): string {
  const digits = value.replace(/\D+/g, "").slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

/** Valida e normaliza para "dd/mm/aaaa" (ou null). */
export function normalizeDateInput(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const digits = raw.replace(/\D+/g, "");
  if (digits.length !== 8) return null;
  const day = Number(digits.slice(0, 2));
  const month = Number(digits.slice(2, 4));
  const year = Number(digits.slice(4, 8));
  if (!validDate(day, month, year)) return null;
  return `${pad(day)}/${pad(month)}/${year}`;
}

/** Exibição parcial da data: somente o ano aparece. */
export function maskBirthDate(canonical: string): string {
  return `**/**/${canonical.slice(6)}`;
}

/* ---------------------------------------------------- telefone -------- */

export function formatPhone(value: string): string {
  const d = onlyDigits(value, 11);
  if (d.length === 0) return "";
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export function isValidPhone(value: string): boolean {
  const d = onlyDigits(value, 11);
  if (d.length !== 10 && d.length !== 11) return false;
  const ddd = Number(d.slice(0, 2));
  return ddd >= 11 && ddd <= 99;
}

/* --------------------------------------------------- protocolo -------- */

export function newProtocol(): string {
  const now = new Date();
  const stamp =
    now.getUTCFullYear().toString() +
    pad(now.getUTCMonth() + 1) +
    pad(now.getUTCDate());
  const suffix =
    Math.random().toString(36).slice(2, 5).toUpperCase() +
    Math.random().toString(36).slice(2, 5).toUpperCase();
  return `${stamp}-${suffix}`;
}

/* ------------------------------------------------------ valores ------- */

/** Faixa de valores da análise: R$ 1.872,21 a R$ 2.351,78. */
export const VALOR_MINIMO_CENTS = 187_221;
export const VALOR_MAXIMO_CENTS = 235_178;

function hash(value: string): number {
  let h = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Valor da análise — determinístico por CPF: o mesmo titular sempre recebe
 * o mesmo valor, e cada CPF recebe um valor diferente dentro da faixa.
 */
export function calculateAmount(cpfDigits: string): number {
  const span = VALOR_MAXIMO_CENTS - VALOR_MINIMO_CENTS + 1;
  const cents = VALOR_MINIMO_CENTS + (hash(cpfDigits) % span);
  return cents / 100;
}

export function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
