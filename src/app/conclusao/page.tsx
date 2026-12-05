"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Printer } from "lucide-react";

export default function ConclusaoPage() {
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    const data = sessionStorage.getItem("fv:result");
    if (data) setResult(JSON.parse(data));
  }, []);

  if (!result) {
    return <div className="p-10 text-center">Nenhum dado encontrado. <Link href="/consulta" className="text-gov-blue underline">Voltar ao início</Link></div>;
  }

  return (
    <div className="mx-auto max-w-[800px] px-4 py-12 lg:px-6">
      <div className="border border-gov-line bg-white p-8 text-center">
        <CheckCircle2 className="mx-auto h-20 w-20 text-gov-green" />
        <h1 className="mt-4 text-[32px] text-gov-blue-dark">Resgate Concluído!</h1>
        <p className="mt-2 text-[16px] text-gov-muted">
          Sua solicitação foi registrada com o protocolo <strong>{result.protocolo}</strong>.
        </p>

        <div className="my-8 rounded-lg bg-gov-blue-tint p-6">
          <p className="text-[14px] font-semibold uppercase text-gov-blue">Valor a receber</p>
          <p className="text-[42px] font-bold text-gov-blue-dark">{result.amountLabel}</p>
          <p className="mt-2 text-[14px] text-gov-muted">Prazo estimado de crédito: até 5 dias úteis.</p>
        </div>

        <div className="flex justify-center gap-4">
          <button onClick={() => window.print()} className="btn btn-outline">
            <Printer className="h-5 w-5" /> Imprimir comprovante
          </button>
          <Link href="/" className="btn btn-primary">
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
}
