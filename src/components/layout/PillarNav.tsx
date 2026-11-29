"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";

type Pillar = "planner" | "work" | "housing" | "community";

const tabsByPillar: Partial<Record<Pillar, { href: string; key: "jobs" | "guide" | "posts" | "messages" }[]>> = {
  work: [{ href: "/trabalho", key: "jobs" }, { href: "/trabalho/guia", key: "guide" }],
  community: [{ href: "/comunidade", key: "posts" }, { href: "/conversas", key: "messages" }],
};

const safetyAnchor: Record<Pillar, string> = {
  planner: "rede-de-apoio",
  work: "vagas-suspeitas",
  housing: "moradia",
  community: "negociacoes",
};

/**
 * Faixa do pilar: subpáginas do pilar (quando houver) e o atalho para Segurança,
 * eixo transversal acessível a partir de todos os pilares.
 */
export function PillarNav({ pillar, className }: { pillar: Pillar; className?: string }) {
  const { t } = useI18n();
  const pathname = usePathname();
  const tabs = tabsByPillar[pillar];
  return (
    <div className={cn("-mb-4 flex flex-wrap items-center justify-between gap-3 pt-6 sm:-mb-6", className)}>
      {tabs ? (
        <nav aria-label={t.pillar.tabsLabel}>
          <ul className="flex gap-1 rounded-xl bg-surface-2 p-1">
            {tabs.map((tab) => {
              const active = pathname === tab.href || (tab.href !== "/trabalho" && pathname.startsWith(`${tab.href}/`)) || (tab.href === "/trabalho" && /^\/trabalho\/(?!guia)/.test(pathname));
              return (
                <li key={tab.href}>
                  <Link
                    href={tab.href}
                    aria-current={active ? "page" : undefined}
                    className={cn("block rounded-lg px-3 py-1.5 text-sm font-medium", active ? "bg-surface text-fg shadow-sm" : "text-muted hover:text-fg")}
                  >
                    {t.pillar[tab.key]}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : <span />}
      <Link
        href={`/seguranca#${safetyAnchor[pillar]}`}
        className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent-soft px-3 py-1.5 text-xs font-medium text-accent hover:border-accent"
      >
        <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
        {t.pillar.safety[pillar]}
      </Link>
    </div>
  );
}
