"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BOTTLES,
  DEFAULT_STATE,
  LEVELS,
  MODELS,
  PAYMENTS,
  STEPS,
  STAGES,
  TODAY_OPTIONS,
  WANTS,
  cop,
  levelFromWants,
  quote,
  type LevelId,
  type ModelId,
  type PayId,
  type ProposalState,
  type StepId,
  type TodayId,
  type WantId,
} from "@/lib/offer";
import { whatsappHref } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";

const STORAGE_KEY = "fama-propuesta-v3";

function toggle<T extends string>(list: T[], id: T) {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
}

export function ProposalApp() {
  const [state, setState] = useState<ProposalState>(DEFAULT_STATE);
  const [step, setStep] = useState<StepId>("hoy");
  const [started, setStarted] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ProposalState> & {
          started?: boolean;
          step?: StepId;
        };
        setState((s) => ({ ...s, ...parsed }));
        if (parsed.step) setStep(parsed.step);
        if (parsed.started) setStarted(true);
      }
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...state, step, started }),
    );
  }, [state, step, started, hydrated]);

  const q = useMemo(() => quote(state), [state]);
  const stepIndex = STEPS.findIndex((s) => s.id === step);

  function patch(partial: Partial<ProposalState>) {
    setState((s) => ({ ...s, ...partial }));
  }

  function go(next: StepId) {
    setStep(next);
    document.getElementById("configurador")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function next() {
    const i = Math.min(stepIndex + 1, STEPS.length - 1);
    if (step === "hoy") {
      const nextLevel = levelFromWants(state.wants);
      if (state.wants.length) patch({ level: nextLevel });
    }
    go(STEPS[i].id);
  }

  function back() {
    const i = Math.max(stepIndex - 1, 0);
    go(STEPS[i].id);
  }

  return (
    <div className="min-h-dvh pb-28 lg:pb-12">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
        <p className="text-[11px] font-medium tracking-[0.18em] text-gold uppercase">
          FreeAgents · para Fama MZL
        </p>
        <p className="text-xs text-muted">Daniel Ríos · Milán</p>
      </header>

      <Hero
        started={started}
        onStart={() => {
          setStarted(true);
          setTimeout(() => {
            document.getElementById("configurador")?.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }, 50);
        }}
      />

      {started ? (
        <main
          id="configurador"
          className="mx-auto w-full max-w-6xl scroll-mt-6 px-4"
        >
          <StepNav step={step} onGo={go} />

          <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-10">
            <div className="space-y-8 pb-10">
              {step === "hoy" ? (
                <HoyStep state={state} patch={patch} onNext={next} />
              ) : null}
              {step === "canal" ? (
                <CanalStep
                  state={state}
                  patch={patch}
                  onNext={next}
                  onBack={back}
                />
              ) : null}
              {step === "cobros" ? (
                <CobrosStep
                  state={state}
                  patch={patch}
                  onNext={next}
                  onBack={back}
                />
              ) : null}
              {step === "noche" ? (
                <NocheStep
                  state={state}
                  patch={patch}
                  onNext={next}
                  onBack={back}
                />
              ) : null}
              {step === "inversion" ? (
                <InversionStep state={state} patch={patch} onBack={back} />
              ) : null}
            </div>

            <aside className="sticky top-6 hidden lg:block">
              <Recap state={state} compact />
            </aside>
          </div>
        </main>
      ) : null}

      {started ? (
        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-bg/95 px-4 py-3 backdrop-blur lg:hidden">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
            <div>
              <p className="text-[11px] tracking-wide text-muted uppercase">
                Armado
              </p>
              <p className="font-serif text-lg text-gold-2">
                {cop(q.setup)}
                <span className="ml-1 text-xs font-sans text-muted">
                  setup ·{" "}
                  {LEVELS.find((l) => l.id === state.level)?.title}
                </span>
              </p>
            </div>
            {step !== "inversion" ? (
              <button
                type="button"
                onClick={next}
                className="rounded-full bg-gold px-4 py-2 text-sm font-medium text-bg"
              >
                Seguir
              </button>
            ) : (
              <a
                href={whatsappHref(state)}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-gold px-4 py-2 text-sm font-medium text-bg"
              >
                Enviar
              </a>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Hero({
  started,
  onStart,
}: {
  started: boolean;
  onStart: () => void;
}) {
  return (
    <section className="mx-auto max-w-3xl px-4 pt-6 pb-10 text-center sm:pt-10 sm:pb-14">
      <p className="mb-4 text-xs tracking-[0.2em] text-gold uppercase">
        Tragos con alma, noches con historia
      </p>
      <h1 className="font-serif text-4xl leading-[1.15] text-balance sm:text-5xl">
        Arma el canal de tu noche.
      </h1>
      <p className="mx-auto mt-5 max-w-xl text-base text-pretty text-muted sm:text-lg">
        No es TuBoleta. Es Fama cobrando la entrada —y si quieres, la mesa y
        la botella— sin que un cargo se coma la preventa de veinte mil.
      </p>
      {!started ? (
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onStart}
            className="h-12 w-full rounded-full bg-gold px-6 text-sm font-medium text-bg sm:w-auto"
          >
            Armar mi propuesta
          </button>
          <a
            href="#entender"
            onClick={onStart}
            className="h-12 w-full rounded-full border border-line px-6 text-sm leading-[3rem] text-ink sm:w-auto"
          >
            Ver cómo funciona
          </a>
        </div>
      ) : null}
      <p className="mt-6 text-sm text-muted">
        Cover $20k–$60k según etapa · Recaudo a tu cuenta · Piloto de una fecha
      </p>
    </section>
  );
}

function StepNav({
  step,
  onGo,
}: {
  step: StepId;
  onGo: (id: StepId) => void;
}) {
  const current = STEPS.findIndex((s) => s.id === step);
  return (
    <nav aria-label="Progreso" className="mb-8">
      <ol className="flex items-center gap-1">
        {STEPS.map((item, i) => {
          const active = item.id === step;
          const done = i < current;
          return (
            <li key={item.id} className="flex min-w-0 flex-1 items-center">
              <button
                type="button"
                onClick={() => onGo(item.id)}
                className={cn(
                  "flex w-full items-center gap-2 rounded-xl px-2 py-2 text-left",
                  active && "bg-card",
                )}
              >
                <span
                  className={cn(
                    "flex size-2 shrink-0 rounded-full",
                    active && "bg-gold",
                    done && "bg-gold/50",
                    !active && !done && "bg-line",
                  )}
                />
                <span
                  className={cn(
                    "truncate text-sm",
                    active ? "text-ink" : "text-muted",
                  )}
                >
                  {item.label}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function Section({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <p className="text-[11px] tracking-[0.18em] text-gold uppercase">
        {eyebrow}
      </p>
      <h2 className="mt-2 font-serif text-3xl text-balance">{title}</h2>
      <p className="mt-3 max-w-xl text-muted">{description}</p>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function SelectCard({
  selected,
  title,
  description,
  badge,
  onSelect,
}: {
  selected: boolean;
  title: string;
  description: string;
  badge?: string;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={cn(
        "flex h-full w-full flex-col items-start gap-2 rounded-2xl border p-4 text-left transition-colors",
        selected
          ? "border-gold bg-gold/10"
          : "border-line bg-card hover:border-gold/40",
      )}
    >
      <div className="flex w-full items-start justify-between gap-3">
        <p className="font-medium">{title}</p>
        <span
          className={cn(
            "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border",
            selected ? "border-gold bg-gold text-bg" : "border-line",
          )}
        >
          {selected ? (
            <svg viewBox="0 0 16 16" className="size-3" fill="none">
              <path
                d="M3.5 8.5 6.5 11.5 12.5 4.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          ) : null}
        </span>
      </div>
      <p className="text-sm leading-relaxed text-muted">{description}</p>
      {badge ? (
        <p className="text-[11px] tracking-wide text-gold uppercase">{badge}</p>
      ) : null}
    </button>
  );
}

function NavButtons({
  onNext,
  onBack,
  nextLabel = "Continuar",
}: {
  onNext?: () => void;
  onBack?: () => void;
  nextLabel?: string;
}) {
  return (
    <div className="mt-8 hidden gap-3 lg:flex">
      {onBack ? (
        <button
          type="button"
          onClick={onBack}
          className="rounded-full border border-line px-5 py-2.5 text-sm"
        >
          Atrás
        </button>
      ) : null}
      {onNext ? (
        <button
          type="button"
          onClick={onNext}
          className="rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-bg"
        >
          {nextLabel}
        </button>
      ) : null}
    </div>
  );
}

function HoyStep({
  state,
  patch,
  onNext,
}: {
  state: ProposalState;
  patch: (p: Partial<ProposalState>) => void;
  onNext: () => void;
}) {
  return (
    <Section
      eyebrow="Fama hoy"
      title="¿Cómo está funcionando Fama hoy?"
      description="Marca lo que ya te suena. No hay respuesta incorrecta: esto es para no adivinar."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {TODAY_OPTIONS.map((opt) => (
          <SelectCard
            key={opt.id}
            selected={state.today.includes(opt.id)}
            title={opt.title}
            description={opt.description}
            onSelect={() =>
              patch({ today: toggle(state.today, opt.id as TodayId) })
            }
          />
        ))}
      </div>
      <p className="mt-6 text-sm text-muted">
        Vimos el cover en Instagram: $20.000, $40.000, $50.000 o $60.000
        según el evento y la etapa.
      </p>
      <NavButtons onNext={onNext} />
    </Section>
  );
}

function CanalStep({
  state,
  patch,
  onNext,
  onBack,
}: {
  state: ProposalState;
  patch: (p: Partial<ProposalState>) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  function setWants(id: WantId) {
    const next = toggle(state.wants, id);
    patch({ wants: next, level: levelFromWants(next) });
  }

  return (
    <Section
      eyebrow="El canal"
      title="¿Qué quieres que haga el canal?"
      description="Esto es qué se arma — página, boleta o toda la casa — no cómo nos pagan. Elige necesidades reales. Se puede parar en cualquiera."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {WANTS.map((w) => (
          <SelectCard
            key={w.id}
            selected={state.wants.includes(w.id)}
            title={w.title}
            description={w.description}
            badge={w.implies === "Después" ? "Después, no se cotiza" : w.implies}
            onSelect={() => setWants(w.id as WantId)}
          />
        ))}
      </div>

      <h3 className="mt-10 font-serif text-2xl">El canal que te proponemos</h3>
      <p className="mt-2 text-sm text-muted">
        Tres tamaños con nombre. Puedes quedarte en uno. Recomendamos la
        boleta virtual: es lo que pediste. La página de la noche es el
        puente si hay una fecha encima. Toda la casa, cuando Fama ya opera.
      </p>
      <div className="mt-4 grid gap-3">
        {LEVELS.map((lvl) => (
          <button
            key={lvl.id}
            type="button"
            onClick={() => patch({ level: lvl.id as LevelId })}
            className={cn(
              "rounded-2xl border p-4 text-left",
              state.level === lvl.id
                ? "border-gold bg-gold/10"
                : "border-line bg-card",
            )}
          >
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-medium">
                {lvl.title}
              </p>
              <span className="text-xs text-muted">{lvl.time}</span>
              {"recommended" in lvl && lvl.recommended ? (
                <span className="rounded-full bg-gold/20 px-2 py-0.5 text-[11px] text-gold">
                  Recomendado
                </span>
              ) : null}
            </div>
            <p className="mt-2 text-sm text-muted">{lvl.description}</p>
          </button>
        ))}
      </div>
      <NavButtons onNext={onNext} onBack={onBack} />
    </Section>
  );
}

function CobrosStep({
  state,
  patch,
  onNext,
  onBack,
}: {
  state: ProposalState;
  patch: (p: Partial<ProposalState>) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  return (
    <Section
      eyebrow="Cómo pagan"
      title="¿Cómo quieres que pague la gente?"
      description="Puedes mezclar. Lo barato (Bre-B, Nequi, transferencia) protege la preventa de $20.000. Wompi o Bold sirven para tarjeta, PSE y botellas."
    >
      <div className="grid gap-3">
        {PAYMENTS.map((p) => {
          const extra = p.extraOn(state.cover);
          const selected = state.payments.includes(p.id);
          return (
            <button
              key={p.id}
              type="button"
              aria-pressed={selected}
              onClick={() =>
                patch({ payments: toggle(state.payments, p.id as PayId) })
              }
              className={cn(
                "rounded-2xl border p-4 text-left",
                selected ? "border-gold bg-gold/10" : "border-line bg-card",
              )}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-medium">{p.title}</p>
                <p className="text-sm text-gold">
                  {p.feeLabel}
                  {extra > 0 ? ` · ~${cop(extra)} en este cover` : ""}
                </p>
              </div>
              <p className="mt-2 text-sm text-muted">{p.description}</p>
              <p className="mt-2 text-xs text-muted">{p.goodFor}</p>
              {p.needsAccount ? (
                <p className="mt-1 text-xs text-gold-2">{p.needsAccount}</p>
              ) : null}
            </button>
          );
        })}
      </div>
      <p className="mt-4 text-sm text-muted">
        El recaudo entra a la cuenta de Fama. FreeAgents no se queda la
        plata. TuBoleta le sumaría {cop(Math.round(state.cover * 0.125))} a
        un cover de {cop(state.cover)}.
      </p>
      <NavButtons onNext={onNext} onBack={onBack} />
    </Section>
  );
}

function NocheStep({
  state,
  patch,
  onNext,
  onBack,
}: {
  state: ProposalState;
  patch: (p: Partial<ProposalState>) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const q = quote(state);
  return (
    <Section
      eyebrow="Tu noche"
      title="Arma una noche de ejemplo"
      description="Usa números de una fecha tuya. El aforo es estimado; el cover sale de lo que ya publican."
    >
      <p className="mb-3 text-sm text-muted">Etapa de compra</p>
      <div className="flex flex-wrap gap-2">
        {STAGES.map((s) => (
          <button
            key={s.value}
            type="button"
            onClick={() => patch({ cover: s.value })}
            className={cn(
              "rounded-full border px-3 py-1.5 text-sm",
              state.cover === s.value
                ? "border-gold bg-gold text-bg"
                : "border-line text-ink",
            )}
          >
            {s.label} · {cop(s.value)}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Field
          label="Covers en esta etapa"
          value={state.covers}
          min={20}
          max={400}
          onChange={(covers) => patch({ covers })}
        />
        <Field
          label="Noches así al mes"
          value={state.nights}
          min={1}
          max={8}
          onChange={(nights) => patch({ nights })}
        />
        <Field
          label="Mesas / botellas"
          value={state.bottles}
          min={0}
          max={40}
          onChange={(bottles) => patch({ bottles })}
        />
        <label className="block">
          <span className="text-sm text-muted">Botella de la carta</span>
          <select
            value={state.bottlePrice}
            onChange={(e) => patch({ bottlePrice: Number(e.target.value) })}
            className="mt-2 w-full rounded-xl border border-line bg-card px-3 py-2.5 text-ink"
          >
            {BOTTLES.map((b) => (
              <option key={b.value} value={b.value}>
                {b.label} · {cop(b.value)}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <Stat label="Puerta esa noche" value={cop(q.doorNight)} />
        <Stat label="Barra apartada" value={cop(q.barNight)} />
        <Stat
          label="Quien entra paga (por entrada)"
          value={cop(state.cover + 1500)}
        />
        <Stat label="TuBoleta le sumaría" value={`+${cop(q.tuboleta)}`} />
      </div>
      <p className="mt-4 text-sm text-muted">
        Eventbrite, si aplica el fijo en dólares, se va a +{cop(q.eventbrite)}.
        Wompi en este cover: ~{cop(q.wompi)}. Bre-B o Nequi: $0.
      </p>
      <NavButtons onNext={onNext} onBack={onBack} nextLabel="Ver mi propuesta" />
    </Section>
  );
}

function Field({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
}) {
  return (
    <label className="block">
      <span className="flex justify-between text-sm text-muted">
        {label}
        <span className="text-ink">{value}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 w-full accent-gold"
      />
    </label>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-line bg-card p-4">
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-1 font-serif text-2xl text-gold-2">{value}</p>
    </div>
  );
}

function InversionStep({
  state,
  patch,
  onBack,
}: {
  state: ProposalState;
  patch: (p: Partial<ProposalState>) => void;
  onBack: () => void;
}) {
  const q = quote(state);
  return (
    <Section
      eyebrow="Tu propuesta"
      title="Así se ve tu propuesta"
      description="Esto es cómo nos pagan, no el tamaño del canal. Dos tiempos es lo que te recomendamos ahora: por entrada mientras reabre, mensualidad cuando ya hay ritmo."
    >
      <div className="grid gap-3">
        {MODELS.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => patch({ model: m.id as ModelId })}
            className={cn(
              "rounded-2xl border p-4 text-left",
              state.model === m.id
                ? "border-gold bg-gold/10"
                : "border-line bg-card",
            )}
          >
            <div className="flex items-center gap-2">
              <p className="font-medium">{m.title}</p>
              {m.recommended ? (
                <span className="rounded-full bg-gold/20 px-2 py-0.5 text-[11px] text-gold">
                  Recomendado ahora
                </span>
              ) : null}
            </div>
            <p className="mt-1 text-sm text-muted">{m.subtitle}</p>
          </button>
        ))}
      </div>

      <Recap state={state} />

      <div className="mt-6 rounded-2xl border border-line bg-card p-5">
        <p className="text-sm text-muted">
          Lo que no entra en el piloto: app nativa, mapa de mesas, POS de
          cocina, factura DIAN. MiniTK y MotoFest se hablan después.
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a
          href={whatsappHref(state)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-12 items-center justify-center rounded-full bg-gold px-6 text-sm font-medium text-bg"
        >
          Enviar este armado por WhatsApp
        </a>
        <button
          type="button"
          onClick={onBack}
          className="hidden h-12 rounded-full border border-line px-6 text-sm lg:inline-flex lg:items-center"
        >
          Ajustar la noche
        </button>
      </div>
      <p className="mt-3 text-xs text-muted">
        Se abre WhatsApp con el resumen listo para FreeAgents. Puedes
        editarlo antes de mandarlo.
      </p>
    </Section>
  );
}

function Recap({
  state,
  compact,
}: {
  state: ProposalState;
  compact?: boolean;
}) {
  const q = quote(state);
  const pays = state.payments
    .map((id) => PAYMENTS.find((p) => p.id === id)?.title)
    .filter(Boolean);

  return (
    <div
      className={cn(
        "rounded-2xl border border-line bg-card p-5",
        compact && "mt-0",
        !compact && "mt-8",
      )}
    >
      <p className="text-[11px] tracking-[0.18em] text-gold uppercase">
        Tu armado
      </p>
      <p className="mt-2 font-serif text-2xl">
        {LEVELS.find((l) => l.id === state.level)?.title} ·{" "}
        {MODELS.find((m) => m.id === state.model)?.title}
      </p>
      <dl className="mt-4 space-y-2 text-sm">
        <Row k="Implementación" v={cop(q.setup)} />
        <Row
          k="Mensual"
          v={q.monthly ? cop(q.monthly) : "$0 × 60 días"}
        />
        <Row k="Fee esa noche" v={cop(q.faNight)} />
        <Row k="Quien entra paga" v={cop(q.buyerPays)} />
        <Row k="Puerta + barra" v={cop(q.doorNight + q.barNight)} />
      </dl>
      {pays.length ? (
        <p className="mt-4 text-xs text-muted">Cobros: {pays.join(" · ")}</p>
      ) : (
        <p className="mt-4 text-xs text-muted">Elige al menos un cobro.</p>
      )}
      <p className="mt-2 text-xs text-muted">
        vs TuBoleta +{cop(q.tuboleta)} · vs Eventbrite +{cop(q.eventbrite)}
      </p>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-muted">{k}</dt>
      <dd>{v}</dd>
    </div>
  );
}
