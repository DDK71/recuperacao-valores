import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Check, HelpCircle, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/chrome";
import ResultPanel from "@/components/result-panel";

export const metadata: Metadata = {
  title: "Resultado da consulta",
  description:
    "Painel oficial com o resultado da consulta de valores esquecidos: valor localizado, instituição responsável e protocolo.",
};

const STEPS = [
  { label: "Dados", state: "done" },
  { label: "Análise", state: "done" },
  { label: "Resultado", state: "current" },
];

export default function ResultadoPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", href: "/" },
          { label: "Consulta de valores", href: "/consulta" },
          { label: "Resultado" },
        ]}
      />

      <div className="mx-auto max-w-[1180px] px-4 py-7 lg:px-6">
        <Link href="/consulta" className="link-gov inline-flex items-center gap-1.5 text-[14px] no-print">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Refazer consulta
        </Link>

        <header className="mt-4">
          <p className="eyebrow text-gov-blue">Etapa 3 de 3</p>
          <h1 className="mt-1.5 text-[clamp(1.75rem,4.6vw,2.5rem)]">
            Resultado da consulta
          </h1>
          <p className="mt-2 max-w-[62ch] text-[16px] text-gov-muted">
            Os dados abaixo correspondem à consulta registrada no seu navegador.
            Guarde o protocolo para qualquer acompanhamento.
          </p>
        </header>

        <ol
          className="mt-6 grid gap-2 sm:grid-cols-3 no-print"
          aria-label="Progresso da consulta"
        >
          {STEPS.map((step, index) => (
            <li
              key={step.label}
              className={`flex items-center gap-3 border-t-4 bg-white px-4 py-3 ${
                step.state === "done" ? "border-gov-green" : "border-gov-blue"
              }`}
            >
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full text-[13px] font-bold ${
                  step.state === "done" ? "bg-gov-green" : "bg-gov-blue"
                } text-white`}
                aria-hidden="true"
              >
                {step.state === "done" ? <Check className="h-4 w-4" /> : index + 1}
              </span>
              <span className="text-[14px] font-semibold">{step.label}</span>
              <span className="sr-only">
                {step.state === "current" ? "(etapa atual)" : "(concluída)"}
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_310px]">
          <div className="min-w-0">
            <ResultPanel />
          </div>

          <aside className="space-y-6 no-print lg:sticky lg:top-6 lg:self-start">
            <div className="box box-tint">
              <h2 className="box-title">Como aproveitar o resultado</h2>
              <ul className="space-y-2.5 text-[14px] text-gov-ink">
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-gov-green" aria-hidden="true" />
                  Anote ou imprima o protocolo da consulta.
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-gov-green" aria-hidden="true" />
                  Confirme seus dados cadastrais na instituição.
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-gov-green" aria-hidden="true" />
                  Consulte novamente em até 30 dias.
                </li>
              </ul>
            </div>

            <div className="box">
              <h2 className="box-title">Privacidade</h2>
              <p className="flex items-start gap-2 text-[14px] text-gov-muted">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gov-blue" aria-hidden="true" />
                O resultado fica apenas neste dispositivo. Nada é compartilhado
                com terceiros sem sua autorização.
              </p>
            </div>

            <div className="box">
              <h2 className="box-title">Atendimento</h2>
              <p className="text-[14px] text-gov-muted">
                Ouvidoria — <strong className="text-gov-blue-dark">Disque 139</strong>
                <br />
                Segunda a sexta, das 8h às 18h.
              </p>
              <Link href="/#orientacao" className="link-gov mt-3 inline-flex items-center gap-1.5 text-[14px]">
                <HelpCircle className="h-4 w-4" aria-hidden="true" />
                Orientação e base legal
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
