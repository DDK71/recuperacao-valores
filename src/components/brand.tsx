/** Marcas e selos do Padrão Digital de Governo (SVG desenhado à mão). */

export function FlagBR({ className = "h-4 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 72 50"
      className={className}
      role="img"
      aria-label="Bandeira do Brasil"
      focusable="false"
    >
      <rect width="72" height="50" fill="#009B3A" />
      <path d="M36 4.5 68 25 36 45.5 4 25Z" fill="#FEDF00" />
      <circle cx="36" cy="25" r="11.4" fill="#002776" />
      <path
        d="M25.4 21.6c6.2-3.4 15-3.4 21.2 0"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.4"
      />
      <circle cx="31" cy="30.6" r="1.1" fill="#FFFFFF" />
      <circle cx="40.6" cy="31.6" r="1" fill="#FFFFFF" />
      <circle cx="36.4" cy="17.4" r="0.9" fill="#FFFFFF" />
    </svg>
  );
}

/** Wordmark gov.br (placeholder estilizado da marca oficial). */
export function GovBrMark({
  className = "text-[30px]",
}: {
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-baseline font-bold leading-none tracking-[-0.03em] ${className}`}
      aria-label="gov.br"
    >
      <span aria-hidden="true">gov.br</span>
    </span>
  );
}

/** Espaço reservado para logotipo oficial de órgão/secretaria. */
export function LogoPlaceholder({
  label = "Logo oficial",
  className = "h-11 w-40",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center border border-dashed border-[#9aa7bd] bg-white/70 px-2 text-center ${className}`}
      role="img"
      aria-label={`Espaço reservado: ${label}`}
    >
      <span className="eyebrow text-[9px] leading-tight text-gov-muted">
        {label}
      </span>
    </div>
  );
}

/** Espaço reservado para selo/brasão oficial. */
export function SealPlaceholder({
  label = "Selo oficial",
  className = "h-16 w-16",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden border-2 border-dashed border-[#9aa7bd] text-center ${className}`}
      role="img"
      aria-label={`Espaço reservado para ${label}`}
    >
      <span className="absolute inset-1 rounded-full border border-dashed border-[#b9c3d6]" />
      <span className="eyebrow relative z-10 bg-white/85 px-1 py-0.5 text-[8px] leading-tight text-gov-muted">
        {label}
      </span>
    </div>
  );
}
