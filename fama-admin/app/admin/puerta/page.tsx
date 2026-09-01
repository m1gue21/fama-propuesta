"use client";

import { useMemo, useState } from "react";
import { Search, LogIn, LogOut, ShieldOff, ShieldCheck } from "lucide-react";
import { QRCodeCanvas } from "qrcode.react";
import { useStore } from "@/lib/store";
import { cop, makeQRdata, inOutLabel } from "@/lib/utils";
import type { Attendee, Event as FamaEvent } from "@/lib/types";
import { LevelHint } from "@/components/chrome";

export default function PuertaPage() {
  const { events, attendees, checkIn, checkOut, toggleBan } = useStore();
  const [query, setQuery] = useState("");
  const [sel, setSel] = useState<string | null>(null);
  const eventOf = (id: string) => events.find((e) => e.id === id);

  const scannable = attendees.filter((a) => a.status === "pagado");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return scannable;
    return scannable.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.email.toLowerCase().includes(q) ||
        a.id.toLowerCase().includes(q),
    );
  }, [query, scannable]);

  const selected = sel ? attendees.find((a) => a.id === sel) : null;

  return (
    <div>
      <p className="text-[11px] tracking-[0.18em] text-gold uppercase">
        La boleta
      </p>
      <h1 className="mt-1 font-serif text-2xl sm:text-3xl">Puerta</h1>
      <p className="mt-2 text-sm text-muted">
        Cada QR cuenta entradas y salidas. Se gestiona desde el admin.
      </p>
      <div className="mt-4">
        <LevelHint />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div>
          <div className="flex items-center gap-2 rounded-2xl border border-line bg-card px-3">
            <Search className="size-4 shrink-0 text-muted" />
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSel(null);
              }}
              placeholder="Nombre o boleta…"
              className="w-full min-w-0 bg-transparent px-2 py-3 outline-none"
            />
          </div>
          <div className="mt-4 space-y-2">
            {results.map((a) => {
              const event = eventOf(a.eventId);
              const active = sel === a.id;
              return (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => setSel(active ? null : a.id)}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-3 text-left ${
                    active ? "border-gold bg-gold/10" : "border-line bg-card"
                  }`}
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium">{a.name}</p>
                    <p className="truncate text-xs text-muted">
                      {event?.name} · {a.ticketType} · {inOutLabel(a.movements)}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-line px-2 py-0.5 text-[11px] text-muted">
                    {a.banned ? "Anulada" : a.inside ? "Adentro" : "Fuera"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        <TicketPanel
          attendee={selected ?? undefined}
          event={eventOf(selected?.eventId ?? "")}
          checkIn={checkIn}
          checkOut={checkOut}
          toggleBan={toggleBan}
        />
      </div>
    </div>
  );
}

function TicketPanel({
  attendee,
  event,
  checkIn,
  checkOut,
  toggleBan,
}: {
  attendee?: Attendee;
  event?: FamaEvent;
  checkIn: (id: string) => void;
  checkOut: (id: string) => void;
  toggleBan: (id: string) => void;
}) {
  return (
    <aside className="h-fit rounded-2xl border border-line bg-card p-5 lg:sticky lg:top-6">
      {!attendee || !event ? (
        <p className="py-8 text-center text-sm text-muted">
          Elige a alguien para ver el QR y marcar entrada.
        </p>
      ) : (
        <>
          <QRCodeCanvas
            value={makeQRdata(event, attendee)}
            size={150}
            fgColor="#f4efe6"
            bgColor="#16120e"
            level="M"
            className="mx-auto"
          />
          <div className="mt-4 text-center">
            <p className="font-medium">{attendee.name}</p>
            <p className="text-sm text-muted">
              {event.name} · {attendee.ticketType}
            </p>
            <p className="mt-1 text-gold-2">{cop(attendee.amount)}</p>
            <p className="mt-1 text-xs text-muted">
              {inOutLabel(attendee.movements)}
            </p>
          </div>
          <div className="mt-5 flex flex-col gap-2">
            {!attendee.banned &&
              (attendee.inside ? (
                <button
                  type="button"
                  onClick={() => checkOut(attendee.id)}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line text-sm"
                >
                  <LogOut className="size-4" /> Salida
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => checkIn(attendee.id)}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-gold text-sm font-medium text-bg"
                >
                  <LogIn className="size-4" /> Entrada
                </button>
              ))}
            <button
              type="button"
              onClick={() => toggleBan(attendee.id)}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-err/15 text-sm font-medium text-err"
            >
              {attendee.banned ? (
                <>
                  <ShieldCheck className="size-4" /> Reactivar
                </>
              ) : (
                <>
                  <ShieldOff className="size-4" /> Anular
                </>
              )}
            </button>
          </div>
        </>
      )}
    </aside>
  );
}
