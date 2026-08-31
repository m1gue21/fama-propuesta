"use client";

import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { Check, ArrowLeft, CreditCard, Smartphone } from "lucide-react";
import { useStore } from "@/lib/store";
import { cop, makeQRdata } from "@/lib/utils";
import type { Attendee, Event as FamaEvent } from "@/lib/types";

type Step = "buy" | "pay" | "done";

const METHODS = [
  { id: "breb", label: "Bre-B / QR bancos" },
  { id: "nequi", label: "Nequi" },
  { id: "tarjeta", label: "Tarjeta crédito/débito" },
  { id: "pse", label: "PSE" },
] as const;

export default function EventPage() {
  const params = useParams<{ id: string }>();
  const { events, addAttendee } = useStore();
  const event = events.find((e) => e.id === params.id);

  const [step, setStep] = useState<Step>("buy");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [method, setMethod] = useState<(typeof METHODS)[number]["id"]>("breb");
  const [card, setCard] = useState({ number: "", exp: "", cvc: "" });
  const [processing, setProcessing] = useState(false);
  const [ticket, setTicket] = useState<Attendee | null>(null);

  if (!event) {
    return (
      <div className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center px-4 text-center">
        <p className="font-serif text-2xl">Evento no encontrado.</p>
        <Link href="/" className="mt-4 text-sm text-gold">
          Volver al inicio
        </Link>
      </div>
    );
  }

  const evt: FamaEvent["id"] = event.id;
  const cover = event.cover;

  function pay() {
    setProcessing(true);
    setTimeout(() => {
      const attendee: Attendee = {
        id: "a" + Date.now(),
        eventId: evt,
        name: name.trim() || "Invitado",
        email: email.trim() || "invitado@mail.co",
        ticketType: "Preventa",
        amount: cover,
        paidAt: new Date().toISOString(),
        method: METHODS.find((m) => m.id === method)?.label ?? method,
        inside: false,
        movements: [],
      };
      addAttendee(attendee);
      setTicket(attendee);
      setProcessing(false);
      setStep("done");
    }, 1500);
  }

  return (
    <main className="min-h-dvh pb-16">
      <div
        className="relative h-44 w-full sm:h-56"
        style={{
          background: `linear-gradient(135deg, ${event.colors.from}, ${event.colors.to})`,
        }}
      >
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute left-1/2 top-4 -translate-x-1/2 sm:top-6">
          <Image
            src="/logo.png"
            alt="Fama MZL"
            width={40}
            height={40}
            className="size-10 rounded-full object-cover ring-2 ring-white/60"
          />
        </div>
      </div>
      <div className="mx-auto w-full max-w-3xl px-4">
        <Link
          href="/"
          className="mt-5 inline-flex items-center gap-1 text-sm text-muted hover:text-ink"
        >
          <ArrowLeft className="size-4" /> Volver al inicio
        </Link>

        <div className="-mt-14 relative flex flex-col gap-6 rounded-2xl border border-line bg-card p-6 sm:flex-row sm:items-start">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] tracking-[0.18em] text-gold uppercase">
              {event.venue} · {event.city}
            </p>
            <h1 className="mt-1 font-serif text-3xl leading-tight">
              {event.name}
            </h1>
            <p className="mt-1 text-sm text-muted">{event.subtitle}</p>
            <p className="mt-3 text-sm text-ink">
              {new Date(event.date).toLocaleDateString("es-CO", {
                weekday: "long",
                day: "numeric",
                month: "long",
              })}{" "}
              · {event.time}
            </p>
            <p className="mt-4 text-sm text-pretty text-muted">
              {event.description}
            </p>
          </div>
          <div className="shrink-0 rounded-2xl border border-gold/40 bg-gold/10 p-5 text-center">
            <p className="text-xs text-muted">Cover</p>
            <p className="font-serif text-3xl text-gold-2">{cop(event.cover)}</p>
            <p className="mt-1 text-xs text-muted">
              Recibo instantáneo + QR en puerta
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-line bg-card p-6">
          {step === "buy" && (
            <>
              <h2 className="font-serif text-2xl">Tu entrada</h2>
              <label className="mt-4 block">
                <span className="text-sm text-muted">Nombre</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-line bg-card px-3 py-2.5 outline-none focus:border-gold"
                  placeholder="Tu nombre"
                />
              </label>
              <label className="mt-3 block">
                <span className="text-sm text-muted">Correo</span>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-line bg-card px-3 py-2.5 outline-none focus:border-gold"
                  placeholder="tucorreo@mail.co"
                />
              </label>
              <button
                type="button"
                onClick={() => setStep("pay")}
                className="mt-5 h-12 w-full rounded-full bg-gold text-sm font-medium text-bg"
              >
                Ir a pagar {cop(event.cover)}
              </button>
            </>
          )}

          {step === "pay" && (
            <>
              <h2 className="font-serif text-2xl">Pagar {cop(event.cover)}</h2>
              <p className="mt-1 text-sm text-muted">
                Demo con pasarela mockeada. Ningún cobro real.
              </p>
              <div className="mt-4 space-y-2">
                {METHODS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMethod(m.id)}
                    className={
                      method === m.id
                        ? "flex w-full items-center gap-3 rounded-xl border border-gold bg-gold/10 p-3 text-left"
                        : "flex w-full items-center gap-3 rounded-xl border border-line bg-card p-3 text-left"
                    }
                  >
                    {m.id === "tarjeta" || m.id === "pse" ? (
                      <CreditCard className="size-5 text-gold" />
                    ) : (
                      <Smartphone className="size-5 text-gold" />
                    )}
                    <span>{m.label}</span>
                  </button>
                ))}
              </div>

              {method === "tarjeta" && (
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <input
                    value={card.number}
                    onChange={(e) => setCard({ ...card, number: e.target.value })}
                    className="rounded-xl border border-line bg-card px-3 py-2.5 outline-none focus:border-gold sm:col-span-3"
                    placeholder="Número de tarjeta"
                    inputMode="numeric"
                  />
                  <input
                    value={card.exp}
                    onChange={(e) => setCard({ ...card, exp: e.target.value })}
                    className="rounded-xl border border-line bg-card px-3 py-2.5 outline-none focus:border-gold"
                    placeholder="MM/AA"
                  />
                  <input
                    value={card.cvc}
                    onChange={(e) => setCard({ ...card, cvc: e.target.value })}
                    className="rounded-xl border border-line bg-card px-3 py-2.5 outline-none focus:border-gold"
                    placeholder="CVC"
                  />
                </div>
              )}
              {method === "nequi" && (
                <p className="mt-4 rounded-xl border border-line bg-card p-3 text-sm text-muted">
                  Se genera una llave de pago Nequi de <b className="text-ink">{cop(event.cover)}</b>.
                  En la demo, el pago se aprueba al instante.
                </p>
              )}
              {method === "breb" && (
                <p className="mt-4 rounded-xl border border-line bg-card p-3 text-sm text-muted">
                  Se abre el QR de Bre-B por {cop(event.cover)}. En la demo se
                  aprueba al instante.
                </p>
              )}
              {method === "pse" && (
                <p className="mt-4 rounded-xl border border-line bg-card p-3 text-sm text-muted">
                  Se redirige al banco. En la demo se aprueba al instante.
                </p>
              )}

              <button
                type="button"
                disabled={processing}
                onClick={pay}
                className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gold text-sm font-medium text-bg disabled:opacity-60"
              >
                {processing
                  ? "Procesando pago…"
                  : `Pagar ${cop(event.cover)} · ${METHODS.find((m) => m.id === method)?.label}`}
              </button>
              <button
                type="button"
                onClick={() => setStep("buy")}
                className="mt-3 w-full text-sm text-muted hover:text-ink"
              >
                Atrás
              </button>
            </>
          )}

          {step === "done" && ticket && (
            <div className="text-center">
              <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-ok/20">
                <Check className="size-6 text-ok" />
              </div>
              <h2 className="mt-3 font-serif text-2xl">¡Entrada lista!</h2>
              <p className="mt-1 text-sm text-muted">
                El pago entró ({ticket.method}). Ya estás en la lista de{" "}
                {event.name}.
              </p>
              <div className="mx-auto mt-5 flex w-fit flex-col items-center rounded-2xl border border-gold/40 bg-bg p-5">
                <QRCodeCanvas
                  value={makeQRdata(event, ticket)}
                  size={180}
                  fgColor="#f4efe6"
                  bgColor="#0b0907"
                  level="M"
                />
                <p className="mt-3 font-medium">{ticket.name}</p>
                <p className="text-xs text-muted">{ticket.ticketType}</p>
                <p className="mt-1 rounded-full bg-gold/15 px-3 py-1 text-xs text-gold">
                  {event.name} · {event.date}
                </p>
              </div>
              <p className="mt-4 text-xs text-muted">
                Muéstralo en puerta. Ya apareció en el panel del administrador.
              </p>
              <Link
                href="/admin/registrados"
                className="mt-4 inline-block text-sm text-gold"
              >
                Verlo en el panel de admin →
              </Link>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
