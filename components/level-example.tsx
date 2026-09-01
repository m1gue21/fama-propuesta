"use client";

import { useRef } from "react";
import { LEVELS, cop, type LevelId } from "@/lib/offer";
import { EVENTS, eventForLevel } from "@/lib/examples";
import { cn } from "@/lib/cn";

function Phone({
  children,
  caption,
}: {
  children: React.ReactNode;
  caption: string;
}) {
  return (
    <figure className="w-[196px] shrink-0 snap-start">
      <div className="rounded-[1.7rem] border border-line bg-[#1a1612] p-1.5">
        <div className="overflow-hidden rounded-[1.25rem] bg-card">
          <div className="flex justify-center bg-bg py-1.5">
            <span className="h-1.5 w-10 rounded-full bg-line" />
          </div>
          {children}
        </div>
      </div>
      <figcaption className="mt-2 text-center text-[11px] leading-snug text-muted">
        {caption}
      </figcaption>
    </figure>
  );
}

function FakeQr() {
  const cells = [
    1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 0, 1, 1, 1, 0, 1, 0, 1,
    0, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1,
  ];
  return (
    <div className="grid size-24 grid-cols-7 gap-px rounded-md bg-gold-2 p-1">
      {cells.map((on, i) => (
        <span
          key={i}
          className={on ? "bg-bg" : "bg-gold-2"}
        />
      ))}
    </div>
  );
}

function Flyer({ src, alt }: { src: string; alt: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} className="h-40 w-full object-cover object-top" />
  );
}

function LinkScreens() {
  const e = EVENTS.link;
  return (
    <>
      <Phone caption="Carrito en la página: etapa y cuántas boletas">
        <Flyer src={e.flyer} alt={e.name} />
        <div className="space-y-2 p-3">
          <p className="text-[9px] tracking-[0.16em] text-gold uppercase">
            {e.series}
          </p>
          <p className="font-serif text-lg leading-tight">{e.name}</p>
          <div className="flex items-center justify-between rounded-lg border border-gold bg-gold/10 px-2 py-1.5 text-[11px]">
            <span>Preventa $15.000</span>
            <span>2 ×</span>
          </div>
          <p className="text-right font-serif text-base text-gold-2">$30.000</p>
          <div className="rounded-full bg-gold py-2 text-center text-[11px] font-medium text-bg">
            Pedir por WhatsApp
          </div>
        </div>
      </Phone>
      <Phone caption="Elige cómo paga. Nequi, transferencia o en puerta">
        <div className="p-3">
          <p className="text-[9px] tracking-[0.16em] text-gold uppercase">
            Cómo pagas
          </p>
          <p className="mt-1 font-serif text-lg">2 preventas · $30.000</p>
          <div className="mt-3 space-y-1.5">
            {["Nequi · adjunto pantallazo", "Transferencia Bancolombia", "Pago en puerta"].map(
              (m, i) => (
                <div
                  key={m}
                  className={cn(
                    "rounded-lg border px-3 py-2 text-[11px]",
                    i === 0 ? "border-gold bg-gold/10" : "border-line",
                  )}
                >
                  {m}
                </div>
              ),
            )}
          </div>
          <div className="mt-3 rounded-full bg-gold py-2 text-center text-[11px] font-medium text-bg">
            Abrir WhatsApp
          </div>
        </div>
      </Phone>
      <Phone caption="Se abre el chat de Fama con el pedido. El cliente pega el comprobante">
        <div className="flex h-[280px] flex-col bg-[#0e0c0a] p-3">
          <p className="text-center text-[10px] text-muted">WhatsApp · Fama</p>
          <div className="mt-3 ml-auto max-w-[92%] rounded-2xl rounded-tr-sm bg-[#1c4a3a] p-3 text-[11px] leading-relaxed">
            Hola, quiero 2 preventas de Precupido · 15 ago. Total $30.000. Pago
            por Nequi — adjunto el pantallazo.
          </div>
          <div className="mt-2 ml-auto rounded-xl border border-dashed border-gold/50 px-3 py-2 text-[10px] text-gold-2">
            + Adjuntar comprobante.jpg
          </div>
          <div className="mt-auto rounded-xl border border-line p-2 text-center text-[10px] text-muted">
            Link wa.me. Sin API ni plantillas de Meta.
          </div>
        </div>
      </Phone>
      <Phone caption="Daniel sube, edita o baja la fecha. No nos escribe para cambiar el flyer">
        <div className="p-3">
          <p className="text-[9px] tracking-[0.16em] text-gold uppercase">
            Admin · Fama
          </p>
          <p className="mt-1 font-serif text-lg">Tus fechas</p>
          <div className="mt-3 space-y-1.5 text-[11px]">
            <div className="flex items-center justify-between rounded-lg border border-gold/40 bg-gold/10 px-2 py-1.5">
              <span>Precupido · 15 ago</span>
              <span className="text-gold">Publicada</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-line px-2 py-1.5">
              <span>Girls Power · 6 ago</span>
              <span className="text-muted">Pasada</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-line px-2 py-1.5">
              <span>Love House · 19 sep</span>
              <span className="text-muted">Borrador</span>
            </div>
          </div>
          <div className="mt-3 rounded-full border border-gold py-2 text-center text-[11px] text-gold">
            + Nueva fecha
          </div>
        </div>
      </Phone>
    </>
  );
}

function BoletaScreens() {
  const e = EVENTS.boleta;
  return (
    <>
      <Phone caption="Etapas como en el flyer. La 1.ª ya está sold out">
        <Flyer src={e.flyer} alt={e.name} />
        <div className="space-y-2 p-3">
          <p className="text-[9px] tracking-[0.16em] text-gold uppercase">
            {e.series}
          </p>
          <p className="font-serif text-base leading-tight">{e.name}</p>
          <p className="text-[10px] text-muted">{e.promo}</p>
          <div className="space-y-1">
            {e.stages.map((s) => (
              <div
                key={s.label}
                className={cn(
                  "flex items-center justify-between rounded-lg border px-2 py-1.5 text-[11px]",
                  s.soldOut
                    ? "border-line text-muted"
                    : "border-gold bg-gold/10",
                )}
              >
                <span>{s.label}</span>
                <span>{s.soldOut ? "Agotada" : s.price}</span>
              </div>
            ))}
          </div>
        </div>
      </Phone>
      <Phone caption="Paga en Fama, no en REM. Recaudo a la cuenta de ustedes">
        <div className="p-3">
          <p className="text-[9px] tracking-[0.16em] text-gold uppercase">
            Checkout
          </p>
          <p className="mt-1 font-serif text-lg">2.ª etapa $50.000</p>
          <p className="text-[11px] text-muted">Cover {cop(50000)}</p>
          <div className="mt-3 space-y-1.5">
            {["Nequi", "Bre-B", "Tarjeta / PSE"].map((m, i) => (
              <div
                key={m}
                className={cn(
                  "rounded-lg border px-3 py-2 text-[11px]",
                  i === 0 ? "border-gold bg-gold/10" : "border-line",
                )}
              >
                {m}
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-full bg-gold py-2 text-center text-[11px] font-medium text-bg">
            Pagar {cop(50000)}
          </div>
        </div>
      </Phone>
      <Phone caption="QR con conteo. En el admin se marca cada entrada y cada salida">
        <div className="flex h-[280px] flex-col items-center justify-center gap-3 p-4 text-center">
          <FakeQr />
          <p className="font-serif text-lg leading-tight">Love House Session</p>
          <p className="text-[11px] text-muted">
            Camila Restrepo · 2.ª etapa
            <br />
            Sábado 19 sep
          </p>
          <p className="text-[10px] text-gold">1 entrada · 0 salidas</p>
        </div>
      </Phone>
      <Phone caption="Daniel marca entrada o salida. Quién está adentro se ve al instante">
        <div className="p-3">
          <p className="text-[9px] tracking-[0.16em] text-gold uppercase">
            Admin · Puerta
          </p>
          <p className="mt-1 font-serif text-lg">Love House</p>
          <div className="mt-3 space-y-1.5 text-[11px]">
            <div className="rounded-lg border border-gold bg-gold/10 px-2 py-1.5">
              <p>Camila Restrepo</p>
              <p className="text-[10px] text-gold">Adentro · 1 entrada</p>
            </div>
            <div className="rounded-lg border border-line px-2 py-1.5">
              <p>Carlos Herrera</p>
              <p className="text-[10px] text-muted">
                2 entradas · 1 salida
              </p>
            </div>
            <div className="mt-2 rounded-full bg-gold py-2 text-center text-[11px] font-medium text-bg">
              Marcar salida
            </div>
          </div>
        </div>
      </Phone>
    </>
  );
}

function PuertaScreens() {
  const e = EVENTS.puerta;
  return (
    <>
      <Phone caption="Mesas de Love House: cuál está apartada y con qué botella">
        <Flyer src={EVENTS.boleta.flyer} alt="Love House" />
        <div className="p-3">
          <p className="text-[9px] tracking-[0.16em] text-gold uppercase">
            Mesas · sábado 19
          </p>
          <div className="mt-2 grid grid-cols-2 gap-1.5 text-[10px]">
            {["1 libre", "2 · Old Parr", "3 libre", "4 · Buchanan’s"].map(
              (t) => (
                <div
                  key={t}
                  className={cn(
                    "rounded-lg border px-2 py-2",
                    t.includes("libre")
                      ? "border-line text-muted"
                      : "border-gold bg-gold/10 text-gold-2",
                  )}
                >
                  Mesa {t}
                </div>
              ),
            )}
          </div>
        </div>
      </Phone>
      <Phone caption="Quién ya vino: para la próxima Girls Power o Precupido">
        <div className="p-3">
          <p className="text-[9px] tracking-[0.16em] text-gold uppercase">
            Clientes
          </p>
          <p className="mt-1 font-serif text-lg">Quienes ya vinieron</p>
          <div className="mt-3 space-y-1.5 text-[11px]">
            <div className="rounded-lg border border-line px-2 py-1.5">
              <p>Valentina Osorio</p>
              <p className="text-[10px] text-muted">
                Precupido · Girls Power · 2 noches
              </p>
            </div>
            <div className="rounded-lg border border-line px-2 py-1.5">
              <p>Camila Restrepo</p>
              <p className="text-[10px] text-muted">
                Love House · mesa 4 · Buchanan’s
              </p>
            </div>
            <div className="rounded-lg border border-gold/40 bg-gold/10 px-2 py-1.5">
              <p>Mariana Giraldo</p>
              <p className="text-[10px] text-muted">
                {e.name} · preventa · 6 ago
              </p>
            </div>
          </div>
        </div>
      </Phone>
    </>
  );
}

export function LevelExample({ level }: { level: LevelId }) {
  const event = eventForLevel(level);
  const title = LEVELS.find((l) => l.id === level)?.title;
  const rail = useRef<HTMLDivElement>(null);
  const screens =
    level === "boleteria" ? (
      <BoletaScreens />
    ) : level === "puerta" ? (
      <PuertaScreens />
    ) : (
      <LinkScreens />
    );

  function slide(dir: -1 | 1) {
    rail.current?.scrollBy({ left: dir * 212, behavior: "smooth" });
  }

  return (
    <div className="min-w-0 overflow-hidden rounded-2xl border border-line bg-card p-4 sm:p-5">
      <div className="flex items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] tracking-[0.18em] text-gold uppercase">
            Así se vería
          </p>
          <h4 className="mt-2 font-serif text-xl text-balance sm:text-2xl">
            {title} · {event.name}
          </h4>
        </div>
        <div className="flex shrink-0 gap-1">
          <button
            type="button"
            aria-label="Pantallas anteriores"
            onClick={() => slide(-1)}
            className="flex size-8 items-center justify-center rounded-full border border-line text-sm text-gold"
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Más pantallas"
            onClick={() => slide(1)}
            className="flex size-8 items-center justify-center rounded-full border border-line text-sm text-gold"
          >
            →
          </button>
        </div>
      </div>
      <p className="mt-1 text-sm text-muted">{event.today}</p>
      <p className="mt-3 text-xs text-gold">Desliza a la derecha para ver más</p>
      <div className="relative mt-4 min-w-0">
        <div
          ref={rail}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-3 pr-12 [scrollbar-width:thin] touch-pan-x"
        >
          {screens}
        </div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-card to-transparent" />
      </div>
    </div>
  );
}

export function LevelFlyerThumb({ level }: { level: LevelId }) {
  const event = eventForLevel(level);
  return (
    <div className="mt-4 flex items-center gap-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={event.flyer}
        alt=""
        className="size-14 rounded-lg object-cover object-top ring-1 ring-line"
      />
      <div className="min-w-0 text-left">
        <p className="truncate text-sm">{event.name}</p>
        <p className="truncate text-[11px] text-muted">
          {event.series} · ejemplo real
        </p>
      </div>
    </div>
  );
}
