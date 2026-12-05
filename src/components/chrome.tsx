import Link from "next/link";
import type { ReactNode } from "react";
import { FlagBR, GovBrMark, LogoPlaceholder, SealPlaceholder } from "./brand";

const NAV_ITEMS = [
  { label: "Início", href: "/" },
  { label: "Consulta", href: "/consulta" },
  { label: "Como funciona", href: "/#como-funciona" },
  { label: "Documentos", href: "/#documentos" },
  { label: "Segurança", href: "/#seguranca" },
];

export function SiteHeader() {
  return (
    <header className="no-print">
      {/* Barra institucional */}
      <div className="on-dark bg-gov-blue-dark text-white">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-1.5 text-[12px] lg:px-6">
          <div className="flex items-center gap-2">
            <FlagBR className="h-[13px] w-auto" />
            <span className="eyebrow text-[11px] text-white">Brasil</span>
            <span className="hidden text-white/75 sm:inline">
              Governo do Brasil — Poder Executivo
            </span>
          </div>
          <nav
            aria-label="Links institucionais"
            className="flex items-center gap-4 text-white/85"
          >
            <a href="#atendimento" className="hover:underline">
              Ouvidoria
            </a>
            <a href="#" className="hidden hover:underline sm:inline">
              Acesso à Informação
            </a>
            <a href="#" className="hidden hover:underline md:inline">
              Transparência
            </a>
          </nav>
        </div>
      </div>

      {/* Identidade do serviço */}
      <div className="border-b border-gov-line bg-white">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-3 px-4 py-3 lg:px-6">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-sm"
            aria-label="Página inicial — Recuperação de Valores Esquecidos"
          >
            <GovBrMark className="text-[28px] text-gov-blue sm:text-[32px]" />
            <span className="hidden border-l border-gov-line pl-3 text-[12px] font-bold uppercase tracking-[0.13em] text-gov-muted sm:inline">
              Recuperação de Valores
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <LogoPlaceholder
              label="Logo do órgão"
              className="hidden h-11 w-36 md:flex"
            />
            <SealPlaceholder
              label="Selo"
              className="hidden h-11 w-11 lg:flex"
            />
            <Link href="/consulta" className="btn btn-outline min-h-[40px] px-4 text-sm">
              Entrar
            </Link>
          </div>
        </div>
      </div>

      {/* Faixa de navegação principal */}
      <div className="on-dark bg-gov-blue text-white">
        <nav
          aria-label="Menu principal"
          className="mx-auto flex max-w-[1180px] overflow-x-auto px-2 lg:px-4"
        >
          {NAV_ITEMS.map((item, index) => (
            <Link
              key={item.label}
              href={item.href}
              className={`whitespace-nowrap px-3 py-2.5 text-[14px] font-semibold transition-colors hover:bg-gov-blue-mid ${
                index === 0 ? "bg-gov-blue-mid" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <div className="no-print border-b border-gov-line bg-white">
      <nav
        aria-label="Trilha de navegação"
        className="mx-auto max-w-[1180px] px-4 py-2.5 text-[13px] text-gov-muted lg:px-6"
      >
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {items.map((item, index) => (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {index > 0 && (
                <span aria-hidden="true" className="text-gov-line">
                  ›
                </span>
              )}
              {item.href ? (
                <Link href={item.href} className="link-gov font-normal">
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page" className="font-semibold text-gov-ink">
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}

const FOOTER_COLUMNS: { title: string; links: { label: string; href: string }[] }[] =
  [
    {
      title: "Serviços",
      links: [
        { label: "Consulta de valores", href: "/consulta" },
        { label: "Contas inativas", href: "/#como-funciona" },
        { label: "Documentos necessários", href: "/#documentos" },
        { label: "Orientação ao cidadão", href: "/#orientacao" },
      ],
    },
    {
      title: "Transparência",
      links: [
        { label: "Acesso à Informação", href: "#" },
        { label: "Sistemas de controle", href: "#" },
        { label: "Legislação aplicável", href: "/#orientacao" },
        { label: "Declaração de acessibilidade", href: "#" },
      ],
    },
    {
      title: "Atendimento",
      links: [
        { label: "Ouvidoria — Disque 139", href: "#atendimento" },
        { label: "Segunda via de comprovante", href: "/resultado" },
        { label: "Segurança da consulta", href: "/#seguranca" },
        { label: "Fale conosco", href: "#atendimento" },
      ],
    },
  ];

export function SiteFooter() {
  return (
    <footer
      id="atendimento"
      className="no-print on-dark mt-14 bg-gov-blue-dark text-white"
    >
      <div className="mx-auto max-w-[1180px] px-4 pt-10 pb-28 lg:px-6 lg:pb-10">
        <div className="flex flex-wrap items-start justify-between gap-6 border-b border-white/15 pb-8">
          <div className="flex items-center gap-4">
            <GovBrMark className="text-[30px] text-white" />
            <FlagBR className="h-6 w-auto" />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <LogoPlaceholder
              label="Logo do órgão"
              className="h-12 w-40 border-white/40 bg-white/10"
            />
            <SealPlaceholder
              label="Selo oficial"
              className="h-12 w-12 border-white/40 bg-white/10"
            />
            <SealPlaceholder
              label="Brasão"
              className="h-12 w-12 border-white/40 bg-white/10"
            />
          </div>
        </div>

        <div className="grid gap-8 py-8 sm:grid-cols-2 lg:grid-cols-3">
          {FOOTER_COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="eyebrow mb-3 text-[12px] text-gov-yellow">
                {column.title}
              </h2>
              <ul className="space-y-2 text-[14px] text-white/85">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="underline-offset-2 hover:text-white hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="border-t border-white/15 pt-6 text-[13px] leading-relaxed text-white/70">
          <p>
            Governo do Brasil · Ministério da Gestão e da Inovação em Serviços
            Públicos
          </p>
          <p className="mt-1">
            Ouvidoria-Geral da União — <strong className="text-white">Disque 139</strong>{" "}
            · Atendimento de segunda a sexta, das 8h às 18h
          </p>

        </div>
      </div>
    </footer>
  );
}

/** Barra fixa de conversão para tráfego mobile (Meta Ads). */
export function StickyCta({
  label = "Consultar Valores",
  href = "/consulta",
}: {
  label?: string;
  href?: string;
}) {
  return (
    <div className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-gov-line bg-white/97 px-4 py-2.5 shadow-[0_-6px_18px_rgba(7,29,65,0.14)] backdrop-blur lg:hidden">
      <Link href={href} className="btn btn-primary btn-lg btn-block">
        {label}
      </Link>
    </div>
  );
}

/** Cabeçalho de bloco de conteúdo padronizado. */
export function SectionTitle({
  eyebrow,
  children,
  id,
}: {
  eyebrow?: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <div className="mb-5">
      {eyebrow && (
        <p className="eyebrow mb-1.5 text-gov-blue">{eyebrow}</p>
      )}
      <h2 id={id} className="text-[24px] sm:text-[28px]">
        {children}
      </h2>
      <span className="mt-3 block h-[3px] w-14 bg-gov-yellow" />
    </div>
  );
}
