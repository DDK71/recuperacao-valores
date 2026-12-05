"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Lock,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { formatCpf, isValidCpf, onlyDigits } from "@/lib/cpf";
import {
  formatBirthDate,
  formatPhone,
  isValidPhone,
  normalizeDateInput,
} from "@/lib/format";
import { isValidEmail } from "@/lib/sanitize";

type FieldKey = "nome" | "cpf" | "nascimento" | "email" | "telefone" | "lgpd";
type Errors = Partial<Record<FieldKey, string>>;

type StoredResult = {
  protocolo?: string;
  status?: string;
  [key: string]: unknown;
};

const FIELDS: FieldKey[] = [
  "nome",
  "cpf",
  "nascimento",
  "email",
  "telefone",
  "lgpd",
];

export default function LeadForm() {
  const router = useRouter();

  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [nascimento, setNascimento] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [lgpd, setLgpd] = useState(false);
  const [empresa, setEmpresa] = useState(""); // honeypot

  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function validate(field: FieldKey): string | undefined {
    switch (field) {
      case "nome": {
        const value = nome.trim();
        return value.length >= 5 && value.includes(" ")
          ? undefined
          : "Informe seu nome completo.";
      }
      case "cpf": {
        const digits = onlyDigits(cpf);
        if (digits.length !== 11) return "Informe os 11 dígitos do CPF.";
        return isValidCpf(digits)
          ? undefined
          : "CPF inválido. Confira os números digitados.";
      }
      case "nascimento":
        return normalizeDateInput(nascimento)
          ? undefined
          : "Data inválida. Use o formato dd/mm/aaaa.";
      case "email":
        return isValidEmail(email.trim())
          ? undefined
          : "Informe um e-mail válido, por exemplo: nome@provedor.com.br";
      case "telefone":
        return isValidPhone(telefone)
          ? undefined
          : "Informe o telefone com DDD, por exemplo: (11) 98877-1234";
      case "lgpd":
        return lgpd
          ? undefined
          : "É necessário autorizar o tratamento dos dados para consultar.";
    }
  }

  function showError(field: FieldKey): string | undefined {
    if (submitted || touched[field]) return errors[field] ?? validate(field);
    return undefined;
  }

  function blur(field: FieldKey) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validate(field) }));
  }

  function focusFirstInvalid() {
    const first = document.querySelector<HTMLElement>(
      "[aria-invalid='true'], [data-invalid='true']",
    );
    first?.focus();
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    setServerError(null);

    const nextErrors: Errors = {};
    FIELDS.forEach((field) => {
      const message = validate(field);
      if (message) nextErrors[field] = message;
    });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      focusFirstInvalid();
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/consult", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ nome, cpf, nascimento, email, telefone, lgpd, empresa }),
      });
      const data = (await response.json().catch(() => ({}))) as Record<
        string,
        unknown
      >;

      if (response.ok && typeof data.protocolo === "string") {
        const payload: StoredResult = {
          ...data,
          status: typeof data.status === "string" ? data.status : "found",
        };
        try {
          sessionStorage.setItem("fv:result", JSON.stringify(payload));
        } catch {
          /* armazenamento indisponível */
        }
        router.push("/resultado");
        return;
      }

      if (response.status === 422) {
        setErrors((data.fields as Errors) ?? {});
        setServerError(
          (data.error as string) ?? "Verifique os campos destacados.",
        );
        return;
      }

      setServerError(
        (data.error as string) ?? "Não foi possível concluir a consulta agora.",
      );
    } catch {
      setServerError(
        "Falha de conexão com o servidor. Verifique sua internet e tente novamente.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  const invalid = (field: FieldKey) => Boolean(showError(field));

  return (
    <div className="print-sheet border border-gov-line bg-white">
      <div className="border-b border-gov-line bg-gov-blue-tint px-5 py-3 sm:px-7">
        <p className="eyebrow text-gov-blue">Formulário de consulta</p>
        <p className="mt-1 text-[14px] text-gov-muted">
          Cinco campos obrigatórios, marcados com{" "}
          <span aria-hidden="true">*</span>
          <span className="sr-only">asterisco</span>
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5 px-5 py-6 sm:px-7">
        {serverError && (
          <div className="alert alert-error" role="alert">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{serverError}</span>
          </div>
        )}

        {/* 1 — Nome completo */}
        <div>
          <label htmlFor="nome" className="field-label">
            Nome completo <span className="text-gov-red">*</span>
          </label>
          <input
            id="nome"
            name="nome"
            type="text"
            autoComplete="name"
            className="field"
            placeholder="Como consta no seu documento"
            value={nome}
            aria-invalid={invalid("nome")}
            aria-describedby={invalid("nome") ? "nome-erro" : "nome-ajuda"}
            onChange={(e) => setNome(e.target.value)}
            onBlur={() => blur("nome")}
          />
          {invalid("nome") ? (
            <p id="nome-erro" className="field-error">
              <AlertCircle className="h-4 w-4" aria-hidden="true" />
              {showError("nome")}
            </p>
          ) : (
            <p id="nome-ajuda" className="field-hint">
              Use o mesmo nome do cadastro em CPF.
            </p>
          )}
        </div>

        {/* 2 — CPF */}
        <div>
          <label htmlFor="cpf" className="field-label">
            CPF <span className="text-gov-red">*</span>
          </label>
          <input
            id="cpf"
            name="cpf"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            maxLength={14}
            className="field tnum"
            placeholder="000.000.000-00"
            value={cpf}
            aria-invalid={invalid("cpf")}
            aria-describedby={invalid("cpf") ? "cpf-erro" : "cpf-ajuda"}
            onChange={(e) => setCpf(formatCpf(e.target.value))}
            onBlur={() => blur("cpf")}
          />
          {invalid("cpf") ? (
            <p id="cpf-erro" className="field-error">
              <AlertCircle className="h-4 w-4" aria-hidden="true" />
              {showError("cpf")}
            </p>
          ) : onlyDigits(cpf).length === 11 && isValidCpf(cpf) ? (
            <p id="cpf-ajuda" className="field-ok" aria-live="polite">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              CPF válido — dígitos verificadores conferidos.
            </p>
          ) : (
            <p id="cpf-ajuda" className="field-hint">
              Informe os 11 dígitos. A validação é feita em tempo real.
            </p>
          )}
        </div>

        {/* 3 — Data de nascimento */}
        <div>
          <label htmlFor="nascimento" className="field-label">
            Data de nascimento <span className="text-gov-red">*</span>
          </label>
          <input
            id="nascimento"
            name="nascimento"
            type="text"
            inputMode="numeric"
            autoComplete="bday"
            maxLength={10}
            className="field tnum"
            placeholder="dd/mm/aaaa"
            value={nascimento}
            aria-invalid={invalid("nascimento")}
            aria-describedby={
              invalid("nascimento") ? "nasc-erro" : "nasc-ajuda"
            }
            onChange={(e) => setNascimento(formatBirthDate(e.target.value))}
            onBlur={() => blur("nascimento")}
          />
          {invalid("nascimento") ? (
            <p id="nasc-erro" className="field-error">
              <AlertCircle className="h-4 w-4" aria-hidden="true" />
              {showError("nascimento")}
            </p>
          ) : (
            <p id="nasc-ajuda" className="field-hint">
              Dia, mês e ano de nascimento.
            </p>
          )}
        </div>

        {/* 4 — E-mail */}
        <div>
          <label htmlFor="email" className="field-label">
            E-mail <span className="text-gov-red">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className="field"
            placeholder="nome@provedor.com.br"
            value={email}
            aria-invalid={invalid("email")}
            aria-describedby={invalid("email") ? "email-erro" : "email-ajuda"}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => blur("email")}
          />
          {invalid("email") ? (
            <p id="email-erro" className="field-error">
              <AlertCircle className="h-4 w-4" aria-hidden="true" />
              {showError("email")}
            </p>
          ) : (
            <p id="email-ajuda" className="field-hint">
              Enviaremos o comprovante da consulta para este e-mail.
            </p>
          )}
        </div>

        {/* 5 — Telefone */}
        <div>
          <label htmlFor="telefone" className="field-label">
            Telefone celular <span className="text-gov-red">*</span>
          </label>
          <input
            id="telefone"
            name="telefone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={15}
            className="field tnum"
            placeholder="(11) 98877-1234"
            value={telefone}
            aria-invalid={invalid("telefone")}
            aria-describedby={invalid("telefone") ? "tel-erro" : "tel-ajuda"}
            onChange={(e) => setTelefone(formatPhone(e.target.value))}
            onBlur={() => blur("telefone")}
          />
          {invalid("telefone") ? (
            <p id="tel-erro" className="field-error">
              <AlertCircle className="h-4 w-4" aria-hidden="true" />
              {showError("telefone")}
            </p>
          ) : (
            <p id="tel-ajuda" className="field-hint">
              Com DDD. Usado apenas para retorno do atendimento.
            </p>
          )}
        </div>

        {/* Honeypot anti-bot — invisível para humanos */}
        <div
          className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
          aria-hidden="true"
        >
          <label htmlFor="empresa">Empresa</label>
          <input
            id="empresa"
            name="empresa"
            tabIndex={-1}
            autoComplete="off"
            value={empresa}
            onChange={(e) => setEmpresa(e.target.value)}
          />
        </div>

        {/* Consentimento LGPD */}
        <div>
          <label
            htmlFor="lgpd"
            className="flex cursor-pointer items-start gap-3 border border-gov-line bg-gov-desk p-4 text-[14px] leading-snug"
            data-invalid={invalid("lgpd") ? "true" : undefined}
          >
            <input
              id="lgpd"
              name="lgpd"
              type="checkbox"
              className="mt-0.5 h-5 w-5 shrink-0 accent-[#1351B4]"
              checked={lgpd}
              aria-describedby={invalid("lgpd") ? "lgpd-erro" : undefined}
              onChange={(e) => setLgpd(e.target.checked)}
              onBlur={() => blur("lgpd")}
            />
            <span>
              Autorizo o tratamento dos meus dados pessoais (nome, CPF, data de
              nascimento, e-mail e telefone) exclusivamente para a consulta de
              valores, nos termos da Lei nº 13.709/2018 (LGPD).{" "}
              <span className="text-gov-red">*</span>
            </span>
          </label>
          {invalid("lgpd") && (
            <p id="lgpd-erro" className="field-error">
              <AlertCircle className="h-4 w-4" aria-hidden="true" />
              {showError("lgpd")}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="btn btn-primary btn-lg btn-block"
          disabled={submitting}
        >
          {submitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              Analisando seus dados…
            </>
          ) : (
            <>
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              Consultar Valores
            </>
          )}
        </button>

        {submitting && (
          <div
            className="progress-indeterminate h-1.5 w-full overflow-hidden bg-gov-blue-soft"
            role="progressbar"
            aria-label="Analisando"
          >
            <span />
          </div>
        )}

        <p className="flex items-center justify-center gap-2 text-center text-[13px] text-gov-muted">
          <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
          Conexão criptografada. Não solicitamos senha, token ou dados de cartão.
        </p>

        <p className="flex items-center justify-center gap-2 text-center text-[13px] text-gov-muted">
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          Atendimento de segunda a sexta, das 8h às 18h.
        </p>
      </form>


    </div>
  );
}
