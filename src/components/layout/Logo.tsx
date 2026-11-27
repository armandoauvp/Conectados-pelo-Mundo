import Link from "next/link";

/**
 * Marca "Pés no chão": um arco pontilhado (o percurso da viagem) liga dois pontos
 * apoiados sobre uma linha firme (a base). Traduz o conceito de transição com
 * planejamento: a viagem sempre sustentada por uma base sólida.
 */
export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path
        d="M18 66 Q50 8 82 66"
        fill="none"
        className="stroke-[#3858A5] dark:stroke-[#8FA6E0]"
        strokeWidth="9"
        strokeLinecap="round"
        strokeDasharray="1 15"
      />
      <line x1="10" y1="80" x2="90" y2="80" className="stroke-primary" strokeWidth="9" strokeLinecap="round" />
      <circle cx="18" cy="66" r="9" className="fill-primary" />
      <circle cx="82" cy="66" r="9" className="fill-accent" />
    </svg>
  );
}

export function Logo({ label }: { label: string }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 rounded-lg" aria-label={label}>
      <LogoMark className="h-9 w-9" />
      <span className="font-display text-[15px] font-bold leading-tight tracking-tight">
        Conectados<span className="block text-xs font-medium text-muted">pelo Mundo</span>
      </span>
    </Link>
  );
}
