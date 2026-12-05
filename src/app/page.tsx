import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Clock3,
  FileText,
  Info,
  Landmark,
  Lock,
  Percent,
  PiggyBank,
  ReceiptText,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { Breadcrumbs, SectionTitle } from "@/components/chrome";

const SITUACOES = [
  {
    icon: Landmark,
    title: "Contas bancárias inativas",
    text: "Saldos remanescentes em contas sem movimentação por mais de 12 meses, inclusive após o encerramento da relação contratual.",
  },
  {
    icon: PiggyBank,
    title: "Aplicações não resgatadas",
    text: "CDB, Tesouro Direto, letras financeiras e fundos com vencimento ou resgate não solicitado pelo titular.",
  },
  {
    icon: ReceiptText,
    title: "Cheques não compensados",
    text: "Títulos emitidos em seu nome que nunca foram apresentados à instituição financeira para pagamento.",
  },
  {
    icon: Percent,
    title: "Devoluções tributárias",
    text: "Valores recolhidos a maior em tributos, taxas e contribuições federais e ainda não devolvidos ao contribuinte.",
  },
];

const PASSOS = [
  {
    title: "Preencha seus dados",
    text: "Nome completo, CPF, data de nascimento, e-mail e telefone celular — cinco campos, leva menos de um minuto.",
  },
  {
    title: "Análise automática",
    text: "Seus dados são validados em tempo real e a análise é processada em ambiente criptografado, sem senha nem dados de cartão.",
  },
  {
    title: "Veja o resultado",
    text: "O painel informa o valor localizado, a instituição responsável, a situação e o protocolo da consulta.",
  },
];

export default function HomePage() {
  return (
    <>
      <Breadcrumbs
        items={[{ label: "Início" }, { label: "Serviços" }, { label: "Recuperação de Valores" }]}
      />

      {/* ---------------------------------------------------- Hero */}
      <section className="relative isolate overflow-hidden bg-gov-blue-dark">
        <img
          src="images/hero.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(7,29,65,0.97) 0%, rgba(7,29,65,0.93) 52%, rgba(7,29,65,0.8) 100%)",
          }}
        />
        <div className="relative mx-auto max-w-[1180px] px-4 py-12 sm:py-16 lg:px-6 lg:py-20">
          <p className="eyebrow text-gov-yellow">
            Serviço de consulta e recuperação
          </p>
          <h1 className="mt-3 max-w-[15ch] text-[clamp(2rem,6vw,3.4rem)] font-bold leading-[1.08] text-white">
            Recuperação de Valores Esquecidos
          </h1>
          <p className="mt-4 max-w-[56ch] text-[17px] leading-relaxed text-white/90 sm:text-[19px]">
            Você pode ter valores em seu nome esperando devolução — em contas
            inativas, aplicações, cheques e tributos. Faça a consulta
            oficialmente, sem custo e em menos de um minuto.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href="/consulta" className="btn btn-yellow btn-lg">
              Consultar Valores
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <a href="#como-funciona" className="btn btn-outline-light btn-lg">
              Como funciona
            </a>
          </div>

          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-white/85">
            {[
              { icon: BadgeCheck, label: "Consulta gratuita" },
              { icon: Lock, label: "Ambiente criptografado" },
              { icon: Clock3, label: "Resposta em segundos" },
            ].map((chip) => (
              <li key={chip.label} className="flex items-center gap-2">
                <chip.icon className="h-4 w-4 text-gov-yellow" aria-hidden="true" />
                {chip.label}
              </li>
            ))}
          </ul>

          <p className="mt-4 text-[13px] text-white/65">
            Não solicitamos senha, token ou dados de cartão. Ambiente protegido
            por TLS.
          </p>
        </div>
        <span className="absolute inset-x-0 bottom-0 block h-1.5 bg-gov-yellow" />
      </section>

      {/* ---------------------------------------------------- Conteúdo + trilho lateral */}
      <div className="mx-auto grid max-w-[1180px] gap-8 px-4 py-10 lg:grid-cols-[minmax(0,1fr)_310px] lg:px-6">
        <main className="min-w-0">
          <div className="alert alert-info">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-gov-blue" aria-hidden="true" />
            <span>
              <strong>Direito do cidadão:</strong> valores gerados ou depositados
              em seu nome e não recebidos podem ser solicitados a qualquer
              momento. A consulta começa com o seu CPF — é gratuita e não gera
              compromisso.
            </span>
          </div>

          {/* Situações */}
          <section className="mt-10" aria-labelledby="tit-situacoes">
            <SectionTitle eyebrow="Quem pode consultar">
              <span id="tit-situacoes">Você pode ter valores esquecidos se…</span>
            </SectionTitle>

            <ul className="divide-y divide-gov-line border border-gov-line bg-white">
              {SITUACOES.map((item) => (
                <li
                  key={item.title}
                  className="flex gap-4 px-5 py-5 transition-colors hover:bg-[#f7faff] sm:gap-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-gov-blue-tint text-gov-blue">
                    <item.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-[17px] text-gov-blue-dark">{item.title}</h3>
                    <p className="mt-1 text-[15px] text-gov-muted">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Como funciona */}
          <section id="como-funciona" className="mt-12" aria-labelledby="tit-como">
            <SectionTitle eyebrow="Processo">
              <span id="tit-como">Como funciona a consulta</span>
            </SectionTitle>

            <div className="grid gap-6 md:grid-cols-2">
              <ol className="space-y-5">
                {PASSOS.map((passo, index) => (
                  <li key={passo.title} className="flex gap-4">
                    <span className="tnum flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gov-blue text-[15px] font-bold text-white">
                      {index + 1}
                    </span>
                    <div className="border-b border-gov-line pb-4 md:min-h-[104px]">
                      <h3 className="text-[17px]">{passo.title}</h3>
                      <p className="mt-1 text-[15px] text-gov-muted">{passo.text}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <figure className="relative overflow-hidden border border-gov-line bg-white">
                <img
                  src="images/processo.jpg"
                  alt="Pasta de arquivo e documentos organizados sobre uma mesa, representando a conferência de registros"
                  className="h-full min-h-[240px] w-full object-cover"
                  loading="lazy"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gov-blue-dark/88 px-4 py-2.5 text-[13px] text-white">
                  Conferência de registros em ambiente institucional
                </figcaption>
              </figure>
            </div>
          </section>

          {/* CTA intermediário */}
          <section className="on-dark mt-12 bg-gov-blue px-5 py-7 sm:px-7">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-[22px] text-white">Ainda não consultou?</h2>
                <p className="mt-1 max-w-[46ch] text-[15px] text-white/85">
                  Preencha os cinco campos e receba o valor da análise com
                  protocolo imediatamente.
                </p>
              </div>
              <Link href="/consulta" className="btn btn-yellow btn-lg shrink-0">
                Consultar Valores
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </div>
          </section>

          {/* Documentos */}
          <section id="documentos" className="mt-12" aria-labelledby="tit-docs">
            <SectionTitle eyebrow="Requisitos">
              <span id="tit-docs">O que você precisa ter em mãos</span>
            </SectionTitle>
            <ul className="grid gap-3 sm:grid-cols-2">
              {[
                "Nome completo e CPF com os 11 dígitos",
                "Data de nascimento",
                "E-mail válido e telefone celular com DDD",
                "Até 1 minuto — não pedimos senha nem cartão",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border border-gov-line bg-white px-4 py-3.5 text-[15px]"
                >
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-gov-green" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-3 flex items-start gap-2 text-[14px] text-gov-muted">
              <FileText className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              Não é necessário senha bancária, token, e-CPF nem dados de cartão.
            </p>
          </section>

          {/* Segurança */}
          <section id="seguranca" className="on-dark mt-12 bg-gov-blue-dark px-5 py-7 sm:px-7">
            <p className="eyebrow text-gov-yellow">Segurança e privacidade</p>
            <h2 className="mt-2 text-[22px] text-white">
              Seus dados são tratados com padrão oficial
            </h2>
            <ul className="mt-5 grid gap-5 sm:grid-cols-3">
              {[
                {
                  icon: Lock,
                  title: "Conexão criptografada",
                  text: "Todo o envio ocorre por HTTPS/TLS, sem armazenar credenciais.",
                },
                {
                  icon: ShieldCheck,
                  title: "Conforme a LGPD",
                  text: "Uso exclusivo para a consulta solicitada (Lei nº 13.709/2018).",
                },
                {
                  icon: Wallet,
                  title: "Nunca pedimos senhas",
                  text: "O serviço não solicita senha bancária, token ou cartão.",
                },
              ].map((item) => (
                <li key={item.title} className="border-t-2 border-gov-yellow pt-3">
                  <item.icon className="h-6 w-6 text-gov-yellow" aria-hidden="true" />
                  <h3 className="mt-2 text-[16px] text-white">{item.title}</h3>
                  <p className="mt-1 text-[14px] text-white/75">{item.text}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* Orientação / base legal */}
          <section id="orientacao" className="box mt-12">
            <h2 className="text-[20px]">Orientação e base legal</h2>
            <p className="mt-3 text-[15px] text-gov-muted">
              Os valores com credores não identificados permanecem à disposição
              do titular ou de seus sucessores. A pretensão de cobrança de
              débito bancário prescreve em 5 anos (Súmula 150 do STJ), e o
              tratamento dos dados pessoais observa a Lei nº 13.709/2018 (LGPD).
            </p>
            <ul className="mt-4 space-y-1.5 text-[15px] text-gov-muted">
              <li>· Consulta sem custo e sem qualquer compromisso de contratação.</li>
              <li>· Resultados sujeitos à conferência da instituição responsável.</li>
              <li>· Valores já devolvidos ou prescritos não são localizados.</li>
              <li>· O protocolo emitido comprova a data da consulta.</li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/consulta" className="btn btn-primary">
                Consultar Valores
              </Link>
              <a href="#atendimento" className="btn btn-outline">
                Falar com atendimento
              </a>
            </div>
          </section>
        </main>

        {/* ------------------------------------------------ Trilho lateral */}
        <aside className="space-y-6 lg:sticky lg:top-6 lg:self-start">
          <div className="box box-tint">
            <h2 className="box-title">Documentos necessários</h2>
            <ul className="space-y-2.5 text-[14px] text-gov-ink">
              {[
                "Nome completo",
                "CPF (11 dígitos)",
                "Data de nascimento",
                "E-mail e telefone com DDD",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-gov-green" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/consulta"
              className="btn btn-primary btn-block mt-4"
            >
              Consultar Valores
            </Link>
          </div>

          <nav className="box" aria-label="Serviços relacionados">
            <h2 className="box-title">Serviços relacionados</h2>
            <ul className="space-y-2 text-[14px]">
              {[
                { label: "Consulta de contas inativas", href: "/consulta" },
                { label: "Regularização cadastral", href: "/#documentos" },
                { label: "Extrato de aplicações", href: "/#como-funciona" },
                { label: "Segunda via de comprovante", href: "/resultado" },
              ].map((link) => (
                <li key={link.label} className="border-b border-gov-line pb-2 last:border-b-0">
                  <Link href={link.href} className="link-gov">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="box" id="atendimento-box">
            <h2 className="box-title">Atendimento</h2>
            <p className="text-[15px] font-bold text-gov-blue-dark">
              Ouvidoria — Disque 139
            </p>
            <p className="mt-1 text-[14px] text-gov-muted">
              Segunda a sexta, das 8h às 18h. Atendimento digital disponível 24
              horas.
            </p>

          </div>
        </aside>
      </div>
    </>
  );
}
