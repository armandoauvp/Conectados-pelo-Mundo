"use client";

import {
  ArrowRight, Briefcase, CheckCircle2, Circle, FileCheck2, Home, ListChecks,
  MessagesSquare, Scale, ShieldCheck, Users, Wallet, Wifi,
} from "lucide-react";
import Link from "next/link";
import { LinkButton } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { Card } from "@/components/ui/Card";
import { testimonials } from "@/data/content";
import { useI18n } from "@/i18n/I18nProvider";
import { useStore } from "@/store/AppStore";

export default function HomePage() {
  const { t, l } = useI18n();
  const { state } = useStore();
  const h = t.home;
  const startHref = state.profile ? "/painel" : "/onboarding";

  const dimensions = [
    { icon: ListChecks, ...h.dimensions.planning },
    { icon: Wallet, ...h.dimensions.work },
    { icon: Scale, ...h.dimensions.contract },
    { icon: Home, ...h.dimensions.housing },
    { icon: Wifi, ...h.dimensions.connectivity },
    { icon: FileCheck2, ...h.dimensions.documents },
    { icon: Users, ...h.dimensions.community },
    { icon: ShieldCheck, ...h.dimensions.safety },
  ];
  const pillars = [
    { icon: ListChecks, href: "/planejador", ...h.pillars.planning },
    { icon: Briefcase, href: "/trabalho", ...h.pillars.work },
    { icon: Home, href: "/moradia", ...h.pillars.housing },
    { icon: MessagesSquare, href: "/comunidade", ...h.pillars.community },
  ];
  const reality = [
    h.realityPoints.costs, h.realityPoints.mobility, h.realityPoints.visa,
    h.realityPoints.health, h.realityPoints.stability, h.realityPoints.work,
  ];

  return (
    <>
      {/* HERO */}
      <section className="border-b border-border">
        <div className="container grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:py-24">
          <div>
            <h1 className="text-[2.1rem] font-extrabold leading-[1.1] sm:text-5xl lg:text-[3.4rem]">{h.title}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{h.subtitle}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <LinkButton href={startHref} size="lg">{h.ctaPrimary}</LinkButton>
              <LinkButton href="/trabalho" size="lg" variant="outline">{h.ctaSecondary}</LinkButton>
            </div>
            <p className="mt-6 max-w-xl text-sm text-muted">{h.principles}</p>
          </div>
          <HeroPreview />
        </div>
      </section>

      {/* O QUE É */}
      <section className="container py-16 sm:py-20" aria-labelledby="what-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 id="what-title" className="text-2xl font-bold sm:text-3xl">{h.whatTitle}</h2>
            <p className="mt-4 leading-relaxed text-muted">{h.whatText1}</p>
            <p className="mt-3 leading-relaxed text-muted">{h.whatText2}</p>
            <p className="mt-4 text-sm font-medium">{h.dimensionsNote}</p>
          </div>
          <dl className="grid gap-x-8 sm:grid-cols-2">
            {dimensions.map(({ icon: Icon, title, text }) => (
              <div key={title} className="border-t border-border py-4">
                <dt className="flex items-center gap-2 text-sm font-semibold"><Icon className="h-4 w-4 text-primary" aria-hidden />{title}</dt>
                <dd className="mt-1 text-sm text-muted">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* PILARES */}
      <section className="border-y border-border bg-surface" aria-labelledby="pillars-title">
        <div className="container py-16 sm:py-20">
          <div className="max-w-2xl">
            <h2 id="pillars-title" className="text-2xl font-bold sm:text-3xl">{h.pillarsTitle}</h2>
            <p className="mt-3 text-muted">{h.pillarsText}</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map(({ icon: Icon, href, title, text, cta }) => (
              <Link key={href} href={href} className="flex flex-col rounded-2xl border border-border bg-bg p-6 transition-colors duration-150 hover:border-primary">
                <h3 className="flex items-center gap-2 text-lg font-semibold"><Icon className="h-5 w-5 text-primary" aria-hidden />{title}</h3>
                <p className="mt-2 flex-1 text-sm text-muted">{text}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">{cta}<ArrowRight className="h-4 w-4" aria-hidden /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* REALIDADE */}
      <section className="container py-16 sm:py-20" aria-labelledby="reality-title">
        <div className="grid gap-10 rounded-2xl bg-[#0B3436] p-6 text-white sm:p-10 lg:grid-cols-[1fr_1.3fr] lg:p-12 dark:bg-surface-2">
          <div>
            <h2 id="reality-title" className="text-2xl font-bold text-white sm:text-3xl">{h.realityTitle}</h2>
            <p className="mt-4 leading-relaxed text-white/80">{h.realityText}</p>
            <LinkButton href="/seguranca" variant="outline" className="mt-6 border-white/40 bg-transparent text-white hover:bg-white/10">{h.realityCta}</LinkButton>
            <p className="mt-6 text-xs leading-relaxed text-white/70">{h.realitySource}</p>
          </div>
          <dl className="grid gap-x-8 sm:grid-cols-2">
            {reality.map(({ title, text }) => (
              <div key={title} className="border-t border-white/20 py-4">
                <dt className="text-sm font-semibold text-white">{title}</dt>
                <dd className="mt-1 text-sm text-white/80">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* COMO FUNCIONA + PÚBLICO */}
      <section className="container pb-16 sm:pb-20" aria-labelledby="steps-title">
        <h2 id="steps-title" className="text-2xl font-bold sm:text-3xl">{h.stepsTitle}</h2>
        <ol className="mt-6 grid gap-x-8 md:grid-cols-3">
          {[h.steps.one, h.steps.two, h.steps.three].map((step, i) => (
            <li key={step.title} className="border-t-2 border-primary py-4">
              <h3 className="text-lg font-semibold"><span className="text-primary">{i + 1}.</span> {step.title}</h3>
              <p className="mt-1.5 text-sm text-muted">{step.text}</p>
            </li>
          ))}
        </ol>

        <h2 className="mt-20 text-2xl font-bold sm:text-3xl">{h.audienceTitle}</h2>
        <dl className="mt-6 grid gap-x-8 md:grid-cols-3">
          {[h.audience.remote, h.audience.onsite, h.audience.nomad].map(({ title, text }) => (
            <div key={title} className="border-t border-border py-4">
              <dt className="font-semibold">{title}</dt>
              <dd className="mt-1.5 text-sm text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* DEPOIMENTOS */}
      <section className="border-y border-border bg-surface" aria-labelledby="stories-title">
        <div className="container py-16 sm:py-20">
          <h2 id="stories-title" className="text-2xl font-bold sm:text-3xl">{h.storiesTitle}</h2>
          <p className="mt-2 text-sm text-muted">{h.storiesNote}</p>
          <div className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-3">
            {testimonials.map((item) => (
              <figure key={item.id} className="flex flex-col border-t border-border pt-5">
                <blockquote className="flex-1 leading-relaxed">“{l(item.text)}”</blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <Avatar name={item.name} color={item.color} />
                  <div>
                    <p className="text-sm font-semibold">{item.name}</p>
                    <p className="text-xs text-muted">{l(item.role)}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="container py-16 sm:py-20">
        <div className="flex flex-col items-start gap-6 rounded-2xl bg-primary-soft p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold sm:text-3xl">{h.finalTitle}</h2>
            <p className="mt-2 text-muted">{h.finalText}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <LinkButton href={startHref} size="lg">{h.finalPrimary}</LinkButton>
            <LinkButton href="/comunidade" size="lg" variant="outline">{h.finalSecondary}</LinkButton>
          </div>
        </div>
      </section>
    </>
  );
}

/** Prévia da interface do planejador, marcada como exemplo. */
function HeroPreview() {
  const { t } = useI18n();
  const h = t.home;
  return (
    <figure className="mx-auto w-full max-w-md lg:max-w-none">
      <Card className="p-5 sm:p-6" aria-hidden>
        <div className="flex items-center justify-between">
          <p className="font-display font-semibold">{h.previewTitle}</p>
          <span className="text-sm font-semibold tabular-nums text-primary">58%</span>
        </div>
        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-surface-2"><div className="h-full w-[58%] rounded-full bg-primary" /></div>
        <p className="mt-2 text-xs text-muted">{h.previewTasks}</p>
        <ul className="mt-4 divide-y divide-border border-t border-border">
          {[[h.previewItem1, true], [h.previewItem2, true], [h.previewItem3, false]].map(([label, done]) => (
            <li key={String(label)} className="flex items-center gap-3 py-2.5 text-sm">
              {done ? <CheckCircle2 className="h-5 w-5 text-success" /> : <Circle className="h-5 w-5 text-muted" />}
              <span className={done ? "text-muted line-through" : ""}>{label}</span>
            </li>
          ))}
        </ul>
      </Card>
      <figcaption className="mt-2 text-xs text-muted">{h.previewCaption}</figcaption>
    </figure>
  );
}
