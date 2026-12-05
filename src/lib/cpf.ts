/** Validação e máscara de CPF — algoritmo oficial dos dígitos verificadores. */

export function onlyDigits(value: string): string {
  return value.replace(/\D+/g, "").slice(0, 11);
}

/** Aplica a máscara 000.000.000-00 em tempo real. */
export function formatCpf(value: string): string {
  const d = onlyDigits(value);
  if (d.length <= 3) return d;
  if (d.length <= 6) return `${d.slice(0, 3)}.${d.slice(3)}`;
  if (d.length <= 9) return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6)}`;
  return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9)}`;
}

export function isCompleteCpf(value: string): boolean {
  return onlyDigits(value).length === 11;
}

export function isValidCpf(value: string): boolean {
  const cpf = onlyDigits(value);
  if (!/^\d{11}$/.test(cpf)) return false;
  if (/^(\d)\1{10}$/.test(cpf)) return false;

  let sum = 0;
  for (let i = 0; i < 9; i += 1) {
    sum += Number(cpf[i]) * (10 - i);
  }
  const d1 = (sum * 10) % 11;
  if ((d1 === 10 ? 0 : d1) !== Number(cpf[9])) return false;

  sum = 0;
  for (let i = 0; i < 10; i += 1) {
    sum += Number(cpf[i]) * (11 - i);
  }
  const d2 = (sum * 10) % 11;
  return (d2 === 10 ? 0 : d2) === Number(cpf[10]);
}
