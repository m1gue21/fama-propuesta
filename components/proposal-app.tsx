"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BOTTLES,
  CHECKOUT,
  DEFAULT_STATE,
  LEVELS,
  PAYMENTS,
  STEPS,
  STAGES,
  TODAY_OPTIONS,
  WANTS,
  cop,
  levelFromWants,
  quote,
  retainerFor,
  type CheckoutId,
  type LevelId,
  type PayId,
  type ProposalState,
  type StepId,
  type TodayId,
  type WantId,
} from "@/lib/offer";
import { whatsappHref } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";
import { LevelExample, LevelFlyerThumb } from "@/components/level-example";

const STORAGE_KEY = "fama-propuesta-v9";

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
          step?: string;
        };
        setState((s) => ({
          ...s,
          ...parsed,
          model: "mensualidad",
          checkout:
            parsed.checkout && parsed.checkout.length
              ? parsed.checkout
              : s.checkout,
        }));
        if (parsed.step === "hoy" || parsed.step === "canal" || parsed.step === "inversion") {
          setStep(parsed.step);
        } else if (parsed.step) {
          setStep("inversion");
        }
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
    <div className="min-h-dvh overflow-x-hidden pb-28 lg:pb-12">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:py-5">
        <p className="min-w-0 truncate text-[10px] font-medium tracking-[0.18em] text-gold uppercase sm:text-[11px]">
          FreeAgents · Fama MZL
        </p>
        <p className="shrink-0 text-[11px] text-muted sm:text-xs">
          Daniel Ríos
        </p>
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
          className="mx-auto w-full min-w-0 max-w-6xl scroll-mt-6 px-4"
        >
          <StepNav step={step} onGo={go} />

          <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-10">
            <div className="min-w-0 space-y-8 pb-10">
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
              {step === "inversion" ? (
                <InversionStep state={state} onBack={back} />
              ) : null}
            </div>

            <aside className="sticky top-6 hidden max-h-[calc(100dvh-3rem)] overflow-y-auto lg:block">
              <Recap state={state} compact />
            </aside>
          </div>
        </main>
      ) : null}

      {started ? (
        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-bg/95 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] tracking-wide text-muted uppercase">
                Para iniciar
              </p>
              <p className="truncate font-serif text-lg text-gold-2">
                {cop(q.setup)}
                <span className="ml-1 font-sans text-[11px] text-muted">
                  una vez
                </span>
              </p>
            </div>
            {step !== "inversion" ? (
              <button
                type="button"
                onClick={next}
                className="shrink-0 rounded-full bg-gold px-4 py-2 text-sm font-medium text-bg"
              >
                Seguir
              </button>
            ) : (
              <a
                href={whatsappHref(state)}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 rounded-full bg-gold px-4 py-2 text-sm font-medium text-bg"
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
      <h1 className="font-serif text-3xl leading-[1.15] text-balance sm:text-5xl">
        Aparta tu noche.
      </h1>
      <p className="mx-auto mt-5 max-w-xl text-base text-pretty text-muted sm:text-lg">
        No es TuBoleta. Es Fama cobrando la entrada —y si quieres, la mesa y
        la botella— antes de que abra la puerta. Sin que un cargo se coma la
        preventa de veinte mil.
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
    <nav aria-label="Progreso" className="mb-6 sm:mb-8">
      <div className="sm:hidden">
        <div className="flex gap-1">
          {STEPS.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-label={item.label}
              onClick={() => onGo(item.id)}
              className={cn(
                "h-1.5 flex-1 rounded-full",
                i <= current ? "bg-gold" : "bg-line",
              )}
            />
          ))}
        </div>
        <p className="mt-2 text-sm text-muted">
          {current + 1} de {STEPS.length} ·{" "}
          <span className="text-ink">{STEPS[current]?.label}</span>
        </p>
      </div>
      <ol className="hidden items-center gap-1 sm:flex">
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
      <h2 className="mt-2 font-serif text-2xl text-balance sm:text-3xl">{title}</h2>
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
    <>
    <Section
      eyebrow="Aparta tu noche"
      title="¿Qué necesita esta noche?"
      description="Tres piezas que se encajan: cada una incluye la anterior. Puedes parar en cualquiera. El armado se paga una vez; el mensual, a los 60 días. Recomendamos la boleta."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {WANTS.map((w) => (
          <SelectCard
            key={w.id}
            selected={state.wants.includes(w.id)}
            title={w.title}
            description={w.description}
            badge={w.implies}
            onSelect={() => setWants(w.id as WantId)}
          />
        ))}
      </div>

      {state.wants.includes("boleta") || state.level !== "pagina" ? (
        <div className="mt-4 rounded-2xl border border-gold/40 bg-gold/10 p-4">
          <p className="font-medium">Pasarela integrada</p>
          <p className="mt-1 text-sm text-muted">
            Wompi o Bold, según la cuenta de Fama. El recaudo llega a ustedes.
            Marca qué medios habilitamos en el checkout.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {CHECKOUT.map((m) => {
              const on = state.checkout.includes(m.id);
              return (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() =>
                    patch({
                      checkout: toggle(state.checkout, m.id as CheckoutId),
                    })
                  }
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-left text-sm",
                    on
                      ? "border-gold bg-gold text-bg"
                      : "border-line bg-card text-ink",
                  )}
                >
                  {m.title}
                  <span
                    className={cn(
                      "ml-1.5 text-[11px]",
                      on ? "text-bg/70" : "text-muted",
                    )}
                  >
                    {m.hint}
                  </span>
                </button>
              );
            })}
          </div>
          {state.checkout.length === 0 ? (
            <p className="mt-3 text-xs text-gold-2">
              Elige al menos uno. PSE y Nequi cubren casi todo Manizales.
            </p>
          ) : null}
        </div>
      ) : null}

      <h3 className="mt-10 font-serif text-2xl">Tres piezas encajables</h3>
      <p className="mt-2 text-sm text-muted">
        Cada pieza incluye la de arriba. El número grande es lo que llevas
        en total. “Esta pieza” es solo lo que suma esa.
      </p>
      <div className="mt-4 grid min-w-0 gap-3">
        {LEVELS.map((lvl) => (
          <div key={lvl.id} className="min-w-0 space-y-3">
            <button
              type="button"
              onClick={() => patch({ level: lvl.id as LevelId })}
              className={cn(
                "block w-full max-w-full min-w-0 rounded-2xl border p-4 text-left",
                state.level === lvl.id
                  ? "border-gold bg-gold/10"
                  : "border-line bg-card",
              )}
            >
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-medium">{lvl.title}</p>
                <span className="text-xs text-muted">{lvl.time}</span>
                {"recommended" in lvl && lvl.recommended ? (
                  <span className="rounded-full bg-gold/20 px-2 py-0.5 text-[11px] text-gold">
                    Lo que firmaríamos
                  </span>
                ) : null}
              </div>
              <p className="mt-2 font-serif text-2xl text-gold-2">
                {cop(lvl.setup)}
                <span className="ml-2 font-sans text-xs text-muted">
                  llevas
                </span>
              </p>
              {lvl.piece !== lvl.setup ? (
                <p className="mt-1 text-sm text-muted">
                  Esta pieza {cop(lvl.piece)} · incluye la anterior
                </p>
              ) : (
                <p className="mt-1 text-sm text-muted">Empieza aquí</p>
              )}
              <p className="mt-2 text-sm text-pretty text-muted">
                {lvl.description}
              </p>
              <p className="mt-3 text-[11px] tracking-wide text-gold uppercase">
                Entra
              </p>
              <ul className="mt-1 space-y-1 text-sm wrap-break-word text-muted">
                {lvl.includes.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
              {lvl.notIncludes.length ? (
                <>
                  <p className="mt-3 text-[11px] tracking-wide text-muted uppercase">
                    No entra
                  </p>
                  <ul className="mt-1 space-y-1 text-sm wrap-break-word text-muted">
                    {lvl.notIncludes.map((item) => (
                      <li key={item}>· {item}</li>
                    ))}
                  </ul>
                </>
              ) : null}
              <p className="mt-3 text-sm text-gold-2">{lvl.feeNow}</p>
              <LevelFlyerThumb level={lvl.id} />
            </button>
            {state.level === lvl.id ? (
              <LevelExample level={lvl.id} />
            ) : null}
          </div>
        ))}
      </div>
      <NavButtons onNext={onNext} onBack={onBack} />
    </Section>
    </>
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
        <Stat label="Paga el cover" value={cop(q.buyerPays)} />
        <Stat label="TuBoleta le sumaría" value={`+${cop(q.tuboleta)}`} />
      </div>
      <p className="mt-4 text-sm text-muted">
        El cover llega a Fama. Nosotros no le sumamos nada a quien entra.
        TuBoleta le pondría +{cop(q.tuboleta)}. Eventbrite, si aplica el fijo
        en dólares, se va a +{cop(q.eventbrite)}. Wompi en este cover: ~
        {cop(q.wompi)}. Bre-B o Nequi: $0.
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
  onBack,
}: {
  state: ProposalState;
  onBack: () => void;
}) {
  const q = quote(state);
  const lvl = LEVELS.find((l) => l.id === state.level);
  const monthly = retainerFor(state.level);
  return (
    <Section
      eyebrow="Tu propuesta"
      title="Así se ve tu propuesta"
      description="Dos cobros distintos. El armado es para construirla, una vez. El mensual entra a los 60 días. Quien entra paga el cover, sin cargo nuestro."
    >
      <div className="rounded-2xl border border-gold/40 bg-gold/10 p-5 text-sm">
        <p className="font-medium text-gold-2">Cómo se lee el precio</p>
        <p className="mt-2 text-muted">
          <strong className="text-ink">Armado</strong> ({cop(q.setup)}): se
          paga una vez, para armar {lvl?.title}.
        </p>
        <p className="mt-2 text-muted">
          <strong className="text-ink">Mensual</strong> ({cop(monthly)}):
          cuota fija de esa pieza, a los 60 días. El link $150.000, la boleta
          $250.000, mesas $350.000.
        </p>
      </div>

      <Recap state={state} />

      <div className="mt-6 rounded-2xl border border-line bg-card p-5">
        <p className="text-sm text-muted">
          Daniel publica y baja fechas en el link, sin esperarnos. Mesas y
          clientes se encajan después, si hace falta.
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a
          href={whatsappHref(state)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-12 w-full items-center justify-center rounded-full bg-gold px-6 text-sm font-medium text-bg sm:w-auto"
        >
          Enviar este armado por WhatsApp
        </a>
        <button
          type="button"
          onClick={onBack}
          className="hidden h-12 rounded-full border border-line px-6 text-sm lg:inline-flex lg:items-center"
        >
          Ajustar la pieza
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
  const lvl = LEVELS.find((l) => l.id === state.level);
  const retainer = retainerFor(state.level);
  const checkout = state.checkout
    .map((id) => CHECKOUT.find((m) => m.id === id)?.title)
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
      <p className="mt-2 font-serif text-2xl">{lvl?.title}</p>
      <p className="mt-1 text-sm text-muted">
        Armado + mensual
      </p>

      <div className="mt-5 space-y-4">
        <PriceLine
          label="Para iniciar"
          value={cop(q.setup)}
          hint="una vez"
        />
        <PriceLine
          label="En total"
          value={cop(q.setup)}
          hint={lvl?.totalHint}
        />
        <PriceLine
          label="Mensual"
          value={cop(retainer)}
          hint="a los 60 días"
        />
      </div>

      {lvl ? (
        <div className="mt-5 border-t border-line pt-4">
          <p className="text-[11px] tracking-[0.18em] text-gold uppercase">
            Qué te trae
          </p>
          <p className="mt-2 text-sm text-pretty text-muted">{lvl.benefit}</p>
          {!compact ? (
            <ul className="mt-3 space-y-1.5 text-sm">
              {lvl.includes.map((item) => (
                <li key={item} className="text-ink">
                  <span className="mr-2 text-gold">·</span>
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}

      {state.level !== "pagina" && checkout.length ? (
        <p className="mt-4 text-xs text-muted">
          Checkout: {checkout.join(" · ")}
        </p>
      ) : null}
    </div>
  );
}

function PriceLine({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div>
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-0.5 font-serif text-xl text-gold-2 sm:text-2xl">{value}</p>
      {hint ? <p className="mt-0.5 text-xs text-muted">{hint}</p> : null}
    </div>
  );
}
