"use client";

import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { ArrowLeft, Check } from "lucide-react";
import { useStore } from "@/lib/store";
import { cop, makeQRdata } from "@/lib/utils";
import { useDemo } from "@/lib/demo";
import { cn } from "@/lib/cn";
import type { Attendee } from "@/lib/types";

type Step = "pick" | "pay" | "wa" | "mesa" | "done";

const PAY_LINK = ["Nequi", "Transferencia Bancolombia", "Pago en puerta"] as const;
const PAY_BOLETA = ["Nequi", "Bre-B", "Tarjeta / PSE"] as const;
const BOTTLES = ["Sello Rojo", "Old Parr 12", "Buchanan’s 12", "1800"];

export default function EventPage() {
  const params = useParams<{ id: string }>();
  const { events, tables, addAttendee, attachReceipt, reserveTable } = useStore();
  const { level } = useDemo();
  const event = events.find((e) => e.id === params.id);

  const [step, setStep] = useState<Step>("pick");
  const [stageId, setStageId] = useState(
    event?.stages.find((s) => !s.soldOut)?.id ?? event?.stages[0]?.id ?? "",
  );
  const [qty, setQty] = useState(1);
  const [name, setName] = useState("");
  const [method, setMethod] = useState("Nequi");
  const [ticket, setTicket] = useState<Attendee | null>(null);
  const [processing, setProcessing] = useState(false);
  const [tableId, setTableId] = useState("");
  const [bottle, setBottle] = useState(BOTTLES[0]);

  if (!event) {
    return (
      <div className="mx-auto flex min-h-[50dvh] max-w-md flex-col items-center justify-center px-4 text-center">
        <p className="font-serif text-2xl">Esa noche no está.</p>
        <Link href="/noches" className="mt-4 text-sm text-gold">
          Ver noches
        </Link>
      </div>
    );
  }

  const stage = event.stages.find((s) => s.id === stageId) ?? event.stages[0];
  const unit = stage?.price ?? event.cover;
  const total = unit * qty;
  const nightTables = tables.filter((t) => t.eventId === event.id);
  const waText = `Hola, quiero ${qty} ${stage?.label.toLowerCase() ?? "boleta"}${qty > 1 ? "s" : ""} de ${event.name}. Total ${cop(unit * qty)}. Pago por ${method} — adjunto el pantallazo.`;

  function makeOrder(status: Attendee["status"], channel: Attendee["channel"]): Attendee {
    return {
      id: "a" + Date.now(),
      eventId: event!.id,
      name: name.trim() || "Camila Restrepo",
      email: "camila@mail.co",
      ticketType: stage?.label ?? "Cover",
      qty,
      amount: channel === "whatsapp" ? unit * qty : total,
      paidAt: new Date().toISOString(),
      method,
      channel,
      status,
      receipt: status !== "pedido",
      inside: false,
      movements: [],
      mine: true,
    };
  }

  function sendWhatsApp() {
    const order = makeOrder("pedido", "whatsapp");
    addAttendee(order);
    setTicket(order);
    setStep("wa");
  }

  function payCard() {
    setProcessing(true);
    setTimeout(() => {
      const order = makeOrder("pagado", "pasarela");
      addAttendee(order);
      setTicket(order);
      setProcessing(false);
      if (level === "puerta" && nightTables.length) setStep("mesa");
      else setStep("done");
    }, 900);
  }

  function attach() {
    if (!ticket) return;
    attachReceipt(ticket.id);
    setTicket({ ...ticket, receipt: true, status: "comprobante" });
  }

  function saveMesa() {
    if (ticket && tableId) {
      reserveTable(tableId, ticket.name, bottle, ticket.id);
      setTicket({ ...ticket, tableId, bottle });
    }
    setStep("done");
  }

  return (
    <main className="min-h-dvh pb-28">
      <div className="relative h-40 w-full sm:h-52">
        {event.flyer ? (
          <Image
            src={event.flyer}
            alt=""
            fill
            className="object-cover object-top"
            sizes="100vw"
          />
        ) : (
          <div
            className="h-full w-full"
            style={{
              background: `linear-gradient(135deg, ${event.colors.from}, ${event.colors.to})`,
            }}
          />
        )}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="mx-auto w-full max-w-lg px-4">
        <Link
          href="/noches"
          className="mt-4 inline-flex items-center gap-1 text-sm text-muted"
        >
          <ArrowLeft className="size-4" /> Noches
        </Link>

        <div className="-mt-10 relative rounded-2xl border border-line bg-card p-5">
          <p className="text-[11px] tracking-[0.18em] text-gold uppercase">
            {event.series} · {event.venue}
          </p>
          <h1 className="mt-1 font-serif text-3xl leading-tight">{event.name}</h1>
          <p className="mt-1 text-sm text-muted">{event.subtitle}</p>
          <p className="mt-3 text-sm">
            {event.date} · {event.time}
          </p>
          <p className="mt-3 text-sm text-pretty text-muted">{event.description}</p>
        </div>

        <div className="mt-4 rounded-2xl border border-line bg-card p-5">
          {step === "pick" ? (
            <>
              <h2 className="font-serif text-2xl">Tu pedido</h2>
              <div className="mt-4 space-y-2">
                {event.stages.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    disabled={s.soldOut}
                    onClick={() => setStageId(s.id)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-xl border px-3 py-3 text-left text-sm",
                      s.soldOut
                        ? "border-line text-muted"
                        : stageId === s.id
                          ? "border-gold bg-gold/10"
                          : "border-line",
                    )}
                  >
                    <span>{s.label}</span>
                    <span>{s.soldOut ? "Agotada" : cop(s.price)}</span>
                  </button>
                ))}
              </div>
              <label className="mt-4 flex items-center justify-between text-sm">
                <span className="text-muted">Cantidad</span>
                <input
                  type="number"
                  min={1}
                  max={6}
                  value={qty}
                  onChange={(e) => setQty(Number(e.target.value))}
                  className="w-20 rounded-xl border border-line bg-bg px-3 py-2 text-right"
                />
              </label>
              <label className="mt-3 block">
                <span className="text-sm text-muted">Tu nombre</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Camila Restrepo"
                  className="mt-1 w-full rounded-xl border border-line bg-bg px-3 py-2.5 outline-none focus:border-gold"
                />
              </label>
              <p className="mt-4 text-right font-serif text-2xl text-gold-2">
                {cop(total)}
              </p>
              <button
                type="button"
                onClick={() => setStep("pay")}
                className="mt-4 h-12 w-full rounded-full bg-gold text-sm font-medium text-bg"
              >
                {level === "pagina" ? "Cómo pago" : "Ir a pagar"}
              </button>
            </>
          ) : null}

          {step === "pay" ? (
            <>
              <h2 className="font-serif text-2xl">
                {level === "pagina" ? "Cómo pagas" : `Pagar ${cop(total)}`}
              </h2>
              <p className="mt-1 text-sm text-muted">
                {level === "pagina"
                  ? "Nequi, transferencia o en puerta. WhatsApp se abre con el pedido."
                  : "Demo. El dinero llegaría a la cuenta de Fama."}
              </p>
              <div className="mt-4 space-y-2">
                {(level === "pagina" ? PAY_LINK : PAY_BOLETA).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMethod(m)}
                    className={cn(
                      "w-full rounded-xl border px-3 py-3 text-left text-sm",
                      method === m
                        ? "border-gold bg-gold/10"
                        : "border-line",
                    )}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <button
                type="button"
                disabled={processing}
                onClick={level === "pagina" ? sendWhatsApp : payCard}
                className="mt-5 h-12 w-full rounded-full bg-gold text-sm font-medium text-bg disabled:opacity-60"
              >
                {processing
                  ? "Procesando…"
                  : level === "pagina"
                    ? "Abrir WhatsApp"
                    : `Pagar ${cop(total)}`}
              </button>
              <button
                type="button"
                onClick={() => setStep("pick")}
                className="mt-3 w-full text-sm text-muted"
              >
                Atrás
              </button>
            </>
          ) : null}

          {step === "wa" && ticket ? (
            <div>
              <p className="text-center text-[10px] text-muted">WhatsApp · Fama</p>
              <div className="mt-3 ml-auto max-w-[92%] rounded-2xl rounded-tr-sm bg-[#1c4a3a] p-3 text-sm leading-relaxed">
                {waText}
              </div>
              {ticket.receipt ? (
                <div className="mt-2 ml-auto max-w-[70%] rounded-xl border border-gold/40 px-3 py-2 text-xs text-gold-2">
                  comprobante.jpg
                </div>
              ) : (
                <button
                  type="button"
                  onClick={attach}
                  className="mt-2 ml-auto block rounded-xl border border-dashed border-gold/50 px-3 py-2 text-xs text-gold-2"
                >
                  + Adjuntar comprobante
                </button>
              )}
              <p className="mt-4 text-center text-xs text-muted">
                Link wa.me. Sin API ni plantillas. El pedido ya está en el
                admin de Daniel.
              </p>
              <Link
                href="/mis-entradas"
                className="mt-5 flex h-12 items-center justify-center rounded-full bg-gold text-sm font-medium text-bg"
              >
                Ver mi pedido
              </Link>
            </div>
          ) : null}

          {step === "mesa" && ticket ? (
            <>
              <h2 className="font-serif text-2xl">¿Mesa y botella?</h2>
              <p className="mt-1 text-sm text-muted">
                Opcional. Si no, sigues solo con la entrada.
              </p>
              {nightTables.length === 0 ? (
                <p className="mt-4 text-sm text-muted">
                  Esta noche no tiene mesas cargadas.
                </p>
              ) : (
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {nightTables.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      disabled={Boolean(t.reservedBy)}
                      onClick={() => setTableId(t.id)}
                      className={cn(
                        "rounded-xl border px-3 py-3 text-left text-sm",
                        t.reservedBy
                          ? "border-line text-muted"
                          : tableId === t.id
                            ? "border-gold bg-gold/10"
                            : "border-line",
                      )}
                    >
                      Mesa {t.number}
                      <span className="mt-1 block text-xs">
                        {t.reservedBy ?? "Libre"}
                      </span>
                    </button>
                  ))}
                </div>
              )}
              {tableId ? (
                <div className="mt-3 space-y-2">
                  {BOTTLES.map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setBottle(b)}
                      className={cn(
                        "w-full rounded-xl border px-3 py-2 text-left text-sm",
                        bottle === b
                          ? "border-gold bg-gold/10"
                          : "border-line",
                      )}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              ) : null}
              <button
                type="button"
                onClick={saveMesa}
                className="mt-5 h-12 w-full rounded-full bg-gold text-sm font-medium text-bg"
              >
                {tableId ? "Apartar mesa" : "Seguir sin mesa"}
              </button>
            </>
          ) : null}

          {step === "done" && ticket ? (
            <div className="text-center">
              <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-ok/20">
                <Check className="size-6 text-ok" />
              </div>
              <h2 className="mt-3 font-serif text-2xl">Listo</h2>
              <p className="mt-1 text-sm text-muted">
                {event.name} · {ticket.ticketType}
              </p>
              <div className="mx-auto mt-5 w-fit rounded-2xl border border-gold/40 bg-bg p-5">
                <QRCodeCanvas
                  value={makeQRdata(event, ticket)}
                  size={180}
                  fgColor="#f4efe6"
                  bgColor="#0b0907"
                  level="M"
                />
                <p className="mt-3 font-medium">{ticket.name}</p>
                {ticket.bottle ? (
                  <p className="text-xs text-gold">Mesa · {ticket.bottle}</p>
                ) : null}
              </div>
              <Link
                href="/mis-entradas"
                className="mt-5 inline-block text-sm text-gold"
              >
                Guardar en mis entradas →
              </Link>
            </div>
          ) : null}
        </div>
      </div>
    </main>
  );
}
