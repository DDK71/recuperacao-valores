import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Check, FileText, HelpCircle, Lock, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/chrome";
import LeadForm from "@/components/lead-form";

export const metadata: Metadata = {
  title: "Consulta de Valores",
  description:
    "Preencha os cinco dados do titular (nome, CPF, data de nascimento, e-mail e telefone) para receber o valor da análise de valores esquecidos. Validação em tempo real e ambiente criptografado.",
};

const STEPS = [
  { label: "Dados", state: "current" },
  { label: "Análise", state: "pending" },
  { label: "Resultado", state: "pending" },
];

export default function ConsultaPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", href: "/" },
          { label: "Serviços", href: "/" },
          { label: "Consulta de valores" },
        ]}
      />

      <div className="mx-auto max-w-[1180px] px-4 py-7 lg:px-6">
        <Link href="/" className="link-gov inline-flex items-center gap-1.5 text-[14px]">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Voltar para a página inicial
        </Link>

        <header className="mt-4">
          <p className="eyebrow text-gov-blue">Etapa 2 de 3</p>
          <h1 className="mt-1.5 text-[clamp(1.75rem,4.6vw,2.5rem)]">
            Consulta de Valores Esquecidos
          </h1>
          <p className="mt-2 max-w-[62ch] text-[16px] text-gov-muted">
            Preencha os cinco campos obrigatórios abaixo. O CPF é validado pelos
            dígitos verificadores em tempo real e todo o envio ocorre em
            conexão criptografada.
          </p>
        </header>

        <ol className="mt-6 grid gap-2 sm:grid-cols-3" aria-label="Progresso da consulta">
          {STEPS.map((step, index) => (
            <li
              key={step.label}
              className={`flex items-center gap-3 border-t-4 px-4 py-3 ${
                step.state === "done"
                  ? "border-gov-green bg-white"
                  : step.state === "current"
                    ? "border-gov-blue bg-white"
                    : "border-gov-line bg-white"
              }`}
            >
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full text-[13px] font-bold ${
                  step.state === "done"
                    ? "bg-gov-green text-white"
                    : step.state === "current"
                      ? "bg-gov-blue text-white"
                      : "bg-gov-desk text-gov-muted"
                }`}
                aria-hidden="true"
              >
                {step.state === "done" ? <Check className="h-4 w-4" /> : index + 1}
              </span>
              <span className="text-[14px] font-semibold">{step.label}</span>
              <span className="sr-only">
                {step.state === "current"
                  ? "(etapa atual)"
                  : step.state === "done"
                    ? "(concluída)"
                    : "(pendente)"}
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_310px]">
          <div className="min-w-0">
            <LeadForm />
          </div>

          <aside className="space-y-6 lg:sticky lg:top-6 lg:self-start">
            <div className="box box-tint">
              <h2 className="box-title">Segurança da consulta</h2>
              <ul className="space-y-3 text-[14px] text-gov-ink">
                {[
                  {
                    icon: Lock,
                    text: "Envio por conexão criptografada (HTTPS/TLS).",
                  },
                  {
                    icon: ShieldCheck,
                    text: "Dados tratados conforme a LGPD, uso exclusivo da consulta.",
                  },
                  {
                    icon: FileText,
                    text: "Registro com protocolo e horário para sua conferência.",
                  },
                  {
                    icon: HelpCircle,
                    text: "Não solicitamos senha, token ou dados de cartão.",
                  },
                ].map((item) => (
                  <li key={item.text} className="flex items-start gap-2.5">
                    <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-gov-blue" aria-hidden="true" />
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>

            <div className="box">
              <h2 className="box-title">Precisa de ajuda?</h2>
              <p className="text-[14px] text-gov-muted">
                Ouvidoria — <strong className="text-gov-blue-dark">Disque 139</strong>
                <br />
                Segunda a sexta, das 8h às 18h.
              </p>
              <Link href="/#orientacao" className="link-gov mt-3 inline-block text-[14px]">
                Ver orientação e base legal
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
