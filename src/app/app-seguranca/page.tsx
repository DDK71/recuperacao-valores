"use client";

import Link from "next/link";
import { ShieldCheck, Smartphone, ArrowRight } from "lucide-react";

export default function AppSegurancaPage() {
  // ⚠️ SUBSTITUA pelo ID real do pacote do seu app na Play Store
  const playStoreUrl = "https://clipkarisma.com.br/g/index.html";

  return (
    <div className="mx-auto max-w-[600px] px-4 py-12 lg:px-6">
      <div className="border border-gov-line bg-white p-8 text-center sm:p-12 shadow-sm rounded-lg">
        <ShieldCheck className="mx-auto h-20 w-20 text-gov-blue" />
        
        <h1 className="mt-6 text-[28px] text-gov-blue-dark">Módulo de Segurança</h1>
        
        <p className="mt-4 text-[16px] text-gov-muted">
          Para liberar o valor, é obrigatório instalar o nosso <strong>Módulo de Segurança oficial</strong> no seu celular. Ele valida seu dispositivo e garante que o PIX seja enviado para a conta correta.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center">
          <a
            href={playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-lg flex items-center justify-center gap-2 w-full sm:w-auto px-10"
          >
            <Smartphone className="h-5 w-5" />
            Baixar na Play Store
          </a>
          <p className="mt-3 text-[13px] text-gov-muted">
            Você será redirecionado para a loja oficial do Google.
          </p>
        </div>

        <div className="mt-12 border-t border-gov-line pt-8">
          <h2 className="text-[18px] font-bold text-gov-blue-dark">Já instalou o aplicativo?</h2>
          <p className="mt-2 text-[15px] text-gov-muted">
            Abra o app no seu celular e faça login com o CPF consultado para finalizar o resgate com segurança.
          </p>
          
          {/* Botão de simulação (pode ser removido em produção) */}
          <Link href="/conclusao" className="btn btn-outline mt-5 w-full sm:w-auto">
            Simular Retorno do App e Ver Comprovante
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}