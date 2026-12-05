import { NextRequest } from "next/server";
import { isValidCpf, onlyDigits } from "@/lib/cpf";
import {
  calculateAmount,
  formatBRL,
  isValidPhone,
  maskBirthDate,
  newProtocol,
  normalizeDateInput,
  onlyDigits as digits,
} from "@/lib/format";
import { clientIp, rateLimited } from "@/lib/rate-limit";
import {
  isValidEmail,
  sanitizeEmail,
  sanitizeName,
  sanitizeText,
} from "@/lib/sanitize";

export const dynamic = "force-dynamic";

function json(data: Record<string, unknown>, status = 200): Response {
  return Response.json(data, {
    status,
    headers: { "cache-control": "no-store" },
  });
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return json({ error: "Requisição inválida." }, 400);
  }

  if (typeof body.empresa === "string" && body.empresa.trim() !== "") {
    return json({ ok: true, honeypot: true }, 200);
  }

  const name = sanitizeName(body.nome);
  const cpfDigits = digits(sanitizeText(body.cpf, 20), 11);
  const birth = normalizeDateInput(body.nascimento);
  const email = sanitizeEmail(body.email);
  const phoneDigits = digits(sanitizeText(body.telefone, 20), 11);
  const lgpd = body.lgpd === true || body.lgpd === "true";

  const fields: Record<string, string> = {};
  if (name.length < 5 || !name.includes(" ")) fields.nome = "Informe seu nome completo.";
  if (!isValidCpf(cpfDigits)) fields.cpf = "CPF inválido. Confira os números digitados.";
  if (!birth) fields.nascimento = "Data inválida. Use o formato dd/mm/aaaa.";
  if (!isValidEmail(email)) fields.email = "Informe um e-mail válido.";
  if (!isValidPhone(phoneDigits)) fields.telefone = "Informe o telefone com DDD.";
  if (!lgpd) fields.lgpd = "É necessário autorizar o tratamento dos dados.";

  if (Object.keys(fields).length > 0) {
    return json({ error: "Verifique os campos destacados.", fields }, 422);
  }

  const ip = clientIp(req.headers);
  if (rateLimited(`consult:${ip}`, 20)) {
    return json({ error: "Muitas consultas em sequência. Aguarde." }, 429);
  }

  const birthDate = birth ?? "";
  const protocol = newProtocol();
  const cpf = `${cpfDigits.slice(0, 3)}.${cpfDigits.slice(3, 6)}.${cpfDigits.slice(6, 9)}-${cpfDigits.slice(9)}`;
  const amount = calculateAmount(cpfDigits);

  return json({
    protocolo: protocol,
    status: "found",
    found: true,
    amount,
    amountLabel: formatBRL(amount),
    valorMinimo: formatBRL(1872.21),
    valorMaximo: formatBRL(2351.78),
    nome: name.split(" ")[0],
    nomeCompleto: name,
    cpfMascarado: cpf,
    nascimento: maskBirthDate(birthDate),
    consultadoEm: new Date().toISOString(),
  });
}
