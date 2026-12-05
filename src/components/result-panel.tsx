"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Check,
  Clock,
  FileText,
  Printer,
  RefreshCw,
  Unlock,
} from "lucide-react";

type Result = {
  protocolo?: string;
  status?: string;
  found?: boolean;
  amount?: number | null;
  amountLabel?: string | null;
  valorMinimo?: string;
  valorMaximo?: string;
  nome?: string;
  nomeCompleto?: string;
  cpfMascarado?: string;
  nascimento?: string;
  consultadoEm?: string;
  error?: string;
};

const STAGES = [
  { key: "identified", label: "Identificado", icon: Check },
  { key: "analysis", label: "Em análise", icon: Clock },
  { key: "released", label: "Liberado", icon: Unlock },
];

function formatWhen(iso?: string): string {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleString("pt-BR", {
      dateStyle: "long",
      timeStyle: "short",
    });
  } catch {
    return "—";
  }
}

function useCountUp(target: number): number {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || target <= 0) {
      setValue(target);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const duration = 900;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(target * eased);
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return value;
}

function Skeleton() {
  return (
    <div className="print-sheet border border-gov-line bg-white p-6" aria-busy="true">
      <p className="eyebrow mb-4 text-gov-blue" aria-live="polite">
        Processando a análise…
      </p>
      <div className="skeleton h-8 w-56 rounded-sm" />
      <div className="skeleton mt-5 h-16 w-full rounded-sm" />
      <div className="skeleton mt-3 h-4 w-3/4 rounded-sm" />
      <div className="skeleton mt-3 h-4 w-2/3 rounded-sm" />
      <div className="skeleton mt-6 h-24 w-full rounded-sm" />
    </div>
  );
}

function MissingState() {
  return (
    <div className="print-sheet settle border border-gov-line bg-white p-6 sm:p-8">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <FileText className="h-10 w-10 shrink-0 text-gov-blue" aria-hidden="true" />
        <div>
          <h2 className="text-[22px]">Nenhuma consulta neste dispositivo</h2>
          <p className="mt-2 text-[15px] text-gov-muted">
            O resultado é exibido logo após o preenchimento do formulário e fica
            armazenado apenas no seu navegador.
          </p>
        </div>
      </div>
      <Link href="/consulta" className="btn btn-primary btn-lg mt-6">
        Iniciar consulta
        <ArrowRight className="h-5 w-5" aria-hidden="true" />
      </Link>
    </div>
  );
}

function ErrorState({ result, onRetry }: { result: Result; onRetry: () => void }) {
  return (
    <div className="print-sheet settle border border-gov-line bg-white p-6 sm:p-8">
      <div className="alert alert-error" role="alert">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
        <div>
          <strong className="block">Consulta não concluída</strong>
          <span>
            {result.error ??
              "O serviço de consulta está temporariamente indisponível."}
          </span>
        </div>
      </div>
      {result.protocolo && (
        <p className="mt-4 text-[14px] text-gov-muted">
          Protocolo registrado:{" "}
          <span className="tnum font-bold text-gov-ink">{result.protocolo}</span>
        </p>
      )}
      <button type="button" onClick={onRetry} className="btn btn-primary mt-5">
        <RefreshCw className="h-5 w-5" aria-hidden="true" />
        Tentar novamente
      </button>
    </div>
  );
}

function SituationBar() {
  return (
    <ol className="grid gap-3 sm:grid-cols-3" aria-label="Situação do processo">
      {STAGES.map((stage, index) => {
        const Icon = stage.icon;
        const done = index === 0;
        const current = index === 1;
        return (
          <li
            key={stage.key}
            className={`flex items-center gap-3 border-t-4 bg-white px-4 py-3 ${
              done
                ? "border-gov-green"
                : current
                  ? "border-gov-blue"
                  : "border-gov-line"
            }`}
          >
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-full ${
                done
                  ? "bg-gov-green-soft text-gov-green"
                  : current
                    ? "bg-gov-blue-tint text-gov-blue"
                    : "bg-gov-desk text-gov-muted"
              } ${current ? "pulse-dot" : ""}`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-[14px] font-semibold">
              {index + 1}. {stage.label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function FoundState({ result }: { result: Result }) {
  const amount = typeof result.amount === "number" ? result.amount : 0;
  const animated = useCountUp(amount);

  const rows: { label: string; value: string; mono?: boolean }[] = [
    {
      label: "Titular",
      value: result.nomeCompleto ?? result.nome ?? "—",
    },
    { label: "CPF", value: result.cpfMascarado ?? "—", mono: true },
    { label: "Data de nascimento", value: result.nascimento ?? "—", mono: true },
    {
      label: "Análise realizada em",
      value: formatWhen(result.consultadoEm),
      mono: true,
    },
  ];

  return (
    <div className="print-sheet settle space-y-6">
      <div className="border border-gov-line bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gov-line bg-gov-blue-tint px-5 py-3">
          <p className="eyebrow text-gov-blue">Painel do resultado</p>
          <p className="text-[13px] text-gov-muted">
            Protocolo{" "}
            <span className="tnum font-bold text-gov-ink">
              {result.protocolo ?? "—"}
            </span>
          </p>
        </div>

        <div className="px-5 py-6 sm:px-7">
          <div className="inline-flex items-center gap-2 border-2 border-gov-green bg-gov-green-soft px-4 py-2">
            <Check className="h-4 w-4 text-gov-green" aria-hidden="true" />
            <span className="eyebrow text-[11px] text-[#0f6b1a]">
              Valor identificado
            </span>
          </div>

          <p className="eyebrow mt-6 text-gov-muted">Valor localizado na análise</p>
          <p className="tnum -ml-0.5 mt-1 text-[clamp(2.5rem,9vw,4.25rem)] font-bold leading-none tracking-tight text-gov-blue-dark">
            {animated.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </p>
          <p className="mt-3 max-w-prose text-[15px] text-gov-muted">
            {result.nomeCompleto
              ? `A análise dos dados de ${result.nomeCompleto} identificou um valor em seu nome. `
              : "A análise identificou um valor em seu nome. "}
            A situação atual é{" "}
            <strong className="text-gov-ink">identificação concluída</strong> — a
            liberação segue a rotina do órgão responsável.
          </p>

          {result.valorMinimo && result.valorMaximo && (
            <p className="mt-2 text-[13px] text-gov-muted">
              Faixa de referência da análise:{" "}
              <span className="tnum">
                {result.valorMinimo} a {result.valorMaximo}
              </span>
            </p>
          )}

          <div className="mt-6">
            <SituationBar />
          </div>
        </div>

        <dl className="border-t border-gov-line">
          {rows.map((row) => (
            <div
              key={row.label}
              className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-gov-line px-5 py-3 last:border-b-0 sm:px-7"
            >
              <dt className="eyebrow text-[11px] text-gov-muted">{row.label}</dt>
              <dd
                className={`text-[15px] font-semibold text-gov-ink ${
                  row.mono ? "tnum" : ""
                }`}
              >
                {row.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap gap-3 border-t border-gov-line bg-gov-desk px-5 py-4 sm:px-7">
          <button
            type="button"
            onClick={() => window.print()}
            className="btn btn-outline no-print"
          >
            <Printer className="h-5 w-5" aria-hidden="true" />
            Imprimir comprovante
          </button>
          <Link href="/recebimento" className="btn btn-primary no-print">
            Receber meu valor
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
          <Link href="/consulta" className="btn btn-primary no-print">
            <RefreshCw className="h-5 w-5" aria-hidden="true" />
            Refazer consulta
          </Link>
        </div>
      </div>

      <div className="border border-gov-line bg-white p-5 sm:p-7">
        <h2 className="text-[20px]">Próximos passos</h2>
        <ol className="mt-4 space-y-4">
          {[
            {
              title: "Confirme seus dados cadastrais",
              text: "Mantenha CPF, e-mail e telefone atualizados para receber o andamento.",
            },
            {
              title: "Apresente o protocolo",
              text: `Use o número ${result.protocolo ?? "—"} em qualquer atendimento ou canal de suporte.`,
            },
            {
              title: "Acompanhe a liberação",
              text: "O prazo varia conforme a espécie do valor identificado e o órgão responsável.",
            },
          ].map((step, index) => (
            <li key={step.title} className="flex gap-4">
              <span className="tnum flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gov-blue text-[14px] font-bold text-white">
                {index + 1}
              </span>
              <div>
                <p className="font-semibold text-gov-blue-dark">{step.title}</p>
                <p className="text-[14px] text-gov-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-5 border-t border-gov-line pt-4 text-[13px] text-gov-muted">
          Este painel não substitui a decisão do órgão responsável. Dados
          tratados conforme a Lei nº 13.709/2018 (LGPD).
        </p>
      </div>
    </div>
  );
}

export default function ResultPanel() {
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("fv:result");
      if (raw) setResult(JSON.parse(raw) as Result);
    } catch {
      setResult(null);
    }
    setLoading(false);
  }, []);

  function retry() {
    try {
      sessionStorage.removeItem("fv:result");
    } catch {
      /* ignora */
    }
    window.location.href = "/consulta";
  }

  if (loading) return <Skeleton />;
  if (!result) return <MissingState />;
  if (result.status === "error") {
    return <ErrorState result={result} onRetry={retry} />;
  }

  return <FoundState result={result} />;
}
