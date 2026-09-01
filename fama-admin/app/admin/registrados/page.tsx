"use client";

import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import {
  LogIn,
  LogOut,
  QrCode,
  X,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { cop, makeQRdata, inOutLabel } from "@/lib/utils";
import type { Attendee, Event as FamaEvent } from "@/lib/types";
import { LevelHint } from "@/components/chrome";
import { useDemo } from "@/lib/demo";

export default function RegistradosPage() {
  const { events, attendees, checkIn, checkOut, toggleBan } = useStore();
  const { level } = useDemo();
  const [filter, setFilter] = useState("all");
  const [focus, setFocus] = useState<string | null>(null);
  const eventOf = (id: string) => events.find((e) => e.id === id);

  const paid = attendees.filter((a) => a.channel === "pasarela" || a.status === "pagado");
  const filtered =
    filter === "all" ? paid : paid.filter((a) => a.eventId === filter);
  const sorted = [...filtered].sort((a, b) => b.paidAt.localeCompare(a.paidAt));
  const canScan = level !== "pagina";

  return (
    <div>
      <p className="text-[11px] tracking-[0.18em] text-gold uppercase">
        La boleta
      </p>
      <h1 className="mt-1 font-serif text-2xl sm:text-3xl">Boletas y QR</h1>
      <p className="mt-2 text-sm text-muted">
        Quien pagó en el celular. Cada QR cuenta entradas y salidas
        {canScan
          ? ", y se gestiona desde aquí o en Puerta."
          : ". Entra a la boleta para marcarlo."}
      </p>
      <div className="mt-4">
        <LevelHint />
      </div>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
        <FilterChip active={filter === "all"} onClick={() => setFilter("all")}>
          Todos
        </FilterChip>
        {events.map((e) => (
          <FilterChip
            key={e.id}
            active={filter === e.id}
            onClick={() => setFilter(e.id)}
          >
            {e.name}
          </FilterChip>
        ))}
      </div>

      <div className="mt-4 space-y-3 md:hidden">
        {sorted.map((a) => {
          const event = eventOf(a.eventId);
          return (
            <div key={a.id} className="rounded-2xl border border-line bg-card p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-medium">{a.name}</p>
                  <p className="text-sm text-muted">
                    {event?.name} · {a.ticketType}
                  </p>
                  <p className="mt-1 text-gold-2">{cop(a.amount)}</p>
                  <p className="mt-1 text-xs text-muted">
                    {inOutLabel(a.movements)}
                  </p>
                </div>
                <Status a={a} />
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setFocus(a.id)}
                  className="inline-flex h-9 items-center gap-1 rounded-full border border-line px-3 text-xs"
                >
                  <QrCode className="size-3.5" /> Ver QR
                </button>
                {canScan && !a.banned ? (
                  a.inside ? (
                    <button
                      type="button"
                      onClick={() => checkOut(a.id)}
                      className="inline-flex h-9 items-center gap-1 rounded-full border border-line px-3 text-xs"
                    >
                      <LogOut className="size-3.5" /> Salida
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => checkIn(a.id)}
                      className="inline-flex h-9 items-center gap-1 rounded-full bg-gold/15 px-3 text-xs text-gold"
                    >
                      <LogIn className="size-3.5" /> Entrada
                    </button>
                  )
                ) : null}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 hidden overflow-hidden rounded-2xl border border-line md:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs text-muted">
                <th className="px-4 py-3 font-medium">Persona</th>
                <th className="px-4 py-3 font-medium">Noche</th>
                <th className="px-4 py-3 font-medium">Pagó</th>
                <th className="px-4 py-3 font-medium">Estado</th>
                <th className="px-4 py-3 font-medium">In / out</th>
                <th className="px-4 py-3 text-right font-medium">QR</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {sorted.map((a) => {
                const event = eventOf(a.eventId);
                return (
                  <tr key={a.id}>
                    <td className="px-4 py-3">
                      <p className="font-medium">{a.name}</p>
                      <p className="text-xs text-muted">{a.email}</p>
                    </td>
                    <td className="px-4 py-3">
                      {event?.name} · {a.ticketType}
                    </td>
                    <td className="px-4 py-3 text-gold-2">{cop(a.amount)}</td>
                    <td className="px-4 py-3">
                      <Status a={a} />
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-xs text-muted">
                        {inOutLabel(a.movements)}
                      </p>
                      {canScan && !a.banned ? (
                        a.inside ? (
                          <button
                            type="button"
                            onClick={() => checkOut(a.id)}
                            className="mt-1 inline-flex items-center gap-1 text-xs text-gold"
                          >
                            <LogOut className="size-3" /> Salida
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => checkIn(a.id)}
                            className="mt-1 inline-flex items-center gap-1 text-xs text-gold"
                          >
                            <LogIn className="size-3" /> Entrada
                          </button>
                        )
                      ) : null}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => setFocus(a.id)}
                        className="inline-flex size-8 items-center justify-center rounded-full border border-line text-muted"
                      >
                        <QrCode className="size-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {sorted.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-dashed border-line p-8 text-center text-sm text-muted">
          Nadie ha pagado todavía. Entra como comprador a Love House.
        </p>
      ) : null}

      {focus ? (
        <QrModal
          attendee={sorted.find((x) => x.id === focus)}
          event={eventOf(sorted.find((x) => x.id === focus)?.eventId ?? "")}
          onClose={() => setFocus(null)}
        />
      ) : null}
    </div>
  );
}

function Status({ a }: { a: Attendee }) {
  if (a.banned) {
    return (
      <span className="rounded-full bg-err/15 px-2 py-0.5 text-[11px] text-err">
        Anulada
      </span>
    );
  }
  if (a.inside) {
    return (
      <span className="rounded-full bg-ok/15 px-2 py-0.5 text-[11px] text-ok">
        Adentro
      </span>
    );
  }
  return (
    <span className="rounded-full bg-line px-2 py-0.5 text-[11px] text-muted">
      Pagó
    </span>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        active
          ? "shrink-0 rounded-full bg-gold px-3 py-1.5 text-sm font-medium text-bg"
          : "shrink-0 rounded-full border border-line px-3 py-1.5 text-sm"
      }
    >
      {children}
    </button>
  );
}

function QrModal({
  attendee,
  event,
  onClose,
}: {
  attendee?: Attendee;
  event?: FamaEvent;
  onClose: () => void;
}) {
  if (!attendee || !event) return null;
  return (
    <div
      className="fixed inset-0 z-30 flex items-end justify-center bg-black/70 p-4 sm:items-center"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xs rounded-2xl border border-line bg-card p-6 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="mb-2 ml-auto flex size-7 items-center justify-center rounded-full border border-line text-muted"
        >
          <X className="size-4" />
        </button>
        <QRCodeCanvas
          value={makeQRdata(event, attendee)}
          size={190}
          fgColor="#f4efe6"
          bgColor="#16120e"
          level="M"
          className="mx-auto"
        />
        <p className="mt-4 font-medium">{attendee.name}</p>
        <p className="text-sm text-muted">{attendee.ticketType}</p>
        <p className="mt-1 text-xs text-gold">
          {event.name} · {inOutLabel(attendee.movements)}
        </p>
      </div>
    </div>
  );
}
