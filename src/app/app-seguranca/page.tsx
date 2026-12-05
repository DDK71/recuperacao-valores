// src/app/app-seguranca/page.tsx
"use client";

import Link from "next/link";
import { ShieldCheck, Smartphone, QrCode, ArrowRight } from "lucide-react";

export default function AppSegurancaPage() {
  // Substitua "com.seuapp.exemplo" pelo ID real do pacote na Play Store
  const playStoreUrl = "https://play.google.com/store/apps/details?id=com.seuapp.exemplo";

  return (
    <div className="mx-auto max-w-[800px] px-4 py-12 lg:px-6">
      <div className="border border-gov-line bg-white p-8 text-center sm:p-12">
        <ShieldCheck className="mx-auto h-20 w-20 text-gov-blue" />
        
        <h1 className="mt-4 text-[28px] text-gov-blue-dark">Validação de Dispositivo</h1>
        
        <p className="mt-4 text-[16px] text-gov-muted max-w-[50ch] mx-auto">
          Para sua segurança, o resgate do valor exige a instalação do nosso <strong>Módulo de Segurança oficial</strong> no seu celular. Ele valida seu dispositivo e garante que o PIX seja enviado para a conta correta.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-6 sm:flex-row sm:items-start">
          {/* QR Code (Para Desktop) */}
          <div className="flex flex-col items-center rounded-lg border border-gov-line p-4 bg-gov-desk">
            <QrCode className="h-24 w-24 text-gov-blue-dark" />
            <p className="mt-2 text-[13px] font-semibold text-gov-ink">Escaneie com a câmera</p>
          </div>

          {/* Botão Play Store (Para Mobile) */}
          <div className="flex flex-col items-center justify-center sm:h-full">
            <a
              href={playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-lg flex items-center gap-2"
            >
              <Smartphone className="h-5 w-5" />
              Baixar na Play Store
            </a>
            <p className="mt-2 text-[12px] text-gov-muted text-center max-w-[200px]">
              Você será redirecionado para a loja oficial do Google.
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-gov-line pt-6">
          <h2 className="text-[18px] font-bold text-gov-blue-dark">Já instalou o aplicativo?</h2>
          <p className="mt-1 text-[15px] text-gov-muted">Abra o app no seu celular e faça login com o CPF consultado para finalizar o resgate.</p>
          
          {/* Botão simulando o retorno do app */}
          <Link href="/conclusao" className="btn btn-outline mt-4">
            Simular Retorno do App e Ver Comprovante
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}