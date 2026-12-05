import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { SiteFooter, SiteHeader, StickyCta } from "@/components/chrome";

export const metadata: Metadata = {
  title: {
    default: "Recuperação de Valores Esquecidos | Gov.br",
    template: "%s | Gov.br — Recuperação de Valores",
  },
  description:
    "Consulte gratuitamente valores esquecidos em seu nome: contas bancárias inativas, aplicações não resgatadas, cheques não compensados e devoluções de tributos. Preencha cinco dados e receba a análise com protocolo. Ambiente seguro e criptografado.",
  keywords: [
    "recuperação de valores",
    "valores esquecidos",
    "contas inativas",
    "consulta CPF",
    "devolução de valores",
  ],
  openGraph: {
    title: "Recuperação de Valores Esquecidos",
    description:
      "Você pode ter valores em seu nome esperando devolução. Consulte em menos de 1 minuto, sem custo.",
    locale: "pt_BR",
    type: "website",
    siteName: "Gov.br — Recuperação de Valores Esquecidos",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="antialiased" suppressHydrationWarning>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Raleway:wght@400;500;600;700&display=swap"
          precedence="default"
        />

        <a href="#conteudo" className="skip-link">
          Pular para o conteúdo
        </a>

        <SiteHeader />

        <div id="conteudo" className="pb-24 lg:pb-0">
          {children}
        </div>

        <SiteFooter />
        <StickyCta />
      </body>
    </html>
  );
}