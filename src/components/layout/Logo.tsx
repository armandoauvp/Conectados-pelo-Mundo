import Link from "next/link";

/**
 * Símbolo: um gato que abraça o mundo. O corpo em arco envolve o globo e as
 * faíscas perto da orelha indicam conexão. Desenho da autora, redesenhado em vetor.
 */
export function LogoMark({ className = "h-8 w-8", signal = true }: { className?: string; signal?: boolean }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <defs>
        <clipPath id="logo-globo"><circle cx="100" cy="160" r="56" /></clipPath>
      </defs>
      <circle cx="100" cy="160" r="56" className="fill-sky" />
      <g clipPath="url(#logo-globo)" className="fill-bg">
        <path d="M58 132 c10 -8 24 -4 26 6 c2 10 -8 12 -6 22 c2 10 -10 18 -18 12 c-8 -6 -4 -16 -10 -22 c-6 -6 0 -14 8 -18z" />
        <path d="M122 124 c8 -4 18 2 18 10 c0 8 -10 8 -8 16 c2 8 -6 16 -14 12 c-8 -4 -2 -14 -6 -20 c-4 -6 2 -16 10 -18z" />
      </g>
      <g className="fill-primary stroke-primary">
        <path d="M18 160 C18 104 56 80 102 80 C148 80 184 104 184 160 L162 160 A62 62 0 0 0 38 160 Z" strokeWidth="0" />
        <path d="M54 50 L58 16 L80 36 Z" strokeWidth="6" strokeLinejoin="round" />
        <path d="M86 36 L106 16 L110 50 Z" strokeWidth="6" strokeLinejoin="round" />
        <circle cx="82" cy="62" r="30" strokeWidth="0" />
      </g>
      <g fill="none" className="stroke-[#0B3436] dark:stroke-bg" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M65 61 q6 -7 12 0" />
        <path d="M87 61 q6 -7 12 0" />
        <path d="M75 71 q3.5 5 7 0 q3.5 5 7 0" />
        <path d="M52 66 L38 62" />
        <path d="M52 72 L38 74" />
        <path d="M112 66 L126 62" />
        <path d="M112 72 L126 74" />
      </g>
      {signal && (
        <g fill="none" className="stroke-accent" strokeWidth="5" strokeLinecap="round">
          <path d="M118 22 L126 8" />
          <path d="M124 30 L138 22" />
          <path d="M126 39 L141 39" />
        </g>
      )}
    </svg>
  );
}

export function Logo({ label }: { label: string }) {
  return (
    <Link href="/" className="flex items-center gap-2 rounded-lg" aria-label={label}>
      <LogoMark className="h-10 w-10" />
      <span className="font-display text-[15px] font-extrabold leading-[1.05]">
        <span className="block text-primary">Conectados</span>
        <span className="block"><span className="text-accent">pelo</span> <span className="text-sky">Mundo</span></span>
      </span>
    </Link>
  );
}
