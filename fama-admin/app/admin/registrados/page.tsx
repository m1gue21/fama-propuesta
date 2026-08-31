"use client";

import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import {
  LogIn,
  LogOut,
  Ban,
  ShieldOff,
  QrCode,
  X,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { cop, makeQRdata } from "@/lib/utils";
import type { Attendee, Event as FamaEvent } from "@/lib/types";

export default function RegistradosPage() {
  const { events, attendees, checkIn, checkOut, toggleBan } = useStore();
  const [filter, setFilter] = useState<string>("all");
  const [focus, setFocus] = useState<string | null>(null);

  const eventOf = (id: string) => events.find((e) => e.id === id);

  const filtered =
    filter === "all"
      ? attendees
      : attendees.filter((a) => a.eventId === filter);

  const sorted = [...filtered].sort((a, b) => b.paidAt.localeCompare(a.paidAt));

  const counts = (a: (typeof attendees)[number]) => ({
    entries: a.movements.filter((x) => x.type === "in").length,
    exits: a.movements.filter((x) => x.type === "out").length,
  });

  return (
    <div>
      <p className="text-[11px] tracking-[0.18em] text-gold uppercase">
        Panel de control
      </p>
      <h1 className="mt-1 font-serif text-3xl text-balance">
        Boletas y registros
      </h1>
      <p className="mt-2 text-sm text-muted">
        Cada persona tiene su QR y su historial: cuántas veces entró y salió,
        si está adentro ahora y si su boleta sigue vigente.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={
            filter === "all"
              ? "rounded-full bg-gold px-3 py-1.5 text-sm font-medium text-bg"
              : "rounded-full border border-line px-3 py-1.5 text-sm"
          }
        >
          Todos
        </button>
        {events.map((e) => (
          <button
            key={e.id}
            type="button"
            onClick={() => setFilter(e.id)}
            className={
              filter === e.id
                ? "rounded-full bg-gold px-3 py-1.5 text-sm font-medium text-bg"
                : "rounded-full border border-line px-3 py-1.5 text-sm"
            }
          >
            {e.name}
          </button>
        ))}
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-line">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs text-muted">
                <th className="px-4 py-3 font-medium">Persona</th>
                <th className="px-4 py-3 font-medium">Evento / boleta</th>
                <th className="px-4 py-3 font-medium">Pagado</th>
                <th className="px-4 py-3 font-medium">Estado</th>
                <th className="px-4 py-3 font-medium">Entradas</th>
                <th className="px-4 py-3 font-medium">Salidas</th>
                <th className="px-4 py-3 text-right font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {sorted.map((a) => {
                const event = eventOf(a.eventId);
                const { entries, exits } = counts(a);
                const focusQr = focus === a.id;
                return (
                  <tr key={a.id} className="align-middle">
                    <td className="px-4 py-3">
                      <p className="font-medium">{a.name}</p>
                      <p className="text-xs text-muted">{a.email}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-ink">{event?.name ?? "—"}</p>
                      <p className="text-xs text-muted">
                        {a.ticketType} · {a.method}
                      </p>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <p className="text-gold-2">{cop(a.amount)}</p>
                      <p className="text-xs text-muted">
                        {new Date(a.paidAt).toLocaleDateString("es-CO")}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      {a.banned ? (
                        <Badge tone="err">Anulada</Badge>
                      ) : a.inside ? (
                        <Badge tone="ok">Adentro</Badge>
                      ) : (
                        <Badge tone="muted">Fuera</Badge>
                      )}
                    </td>
                    <td className="px-4 py-3 text-ink">{entries}</td>
                    <td className="px-4 py-3 text-ink">{exits}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          title="Ver QR"
                          onClick={() => setFocus(focusQr ? null : a.id)}
                          className="inline-flex size-7 items-center justify-center rounded-full border border-line text-muted hover:text-ink"
                        >
                          <QrCode className="size-3.5" />
                        </button>
                        {!a.banned &&
                          (a.inside ? (
                            <button
                              type="button"
                              title="Registrar salida"
                              onClick={() => checkOut(a.id)}
                              className="inline-flex h-7 items-center gap-1 rounded-full border border-line px-2 text-xs text-muted hover:text-ink"
                            >
                              <LogOut className="size-3" /> Salida
                            </button>
                          ) : (
                            <button
                              type="button"
                              title="Registrar entrada"
                              onClick={() => checkIn(a.id)}
                              className="inline-flex h-7 items-center gap-1 rounded-full bg-gold/15 px-2 text-xs font-medium text-gold hover:bg-gold/25"
                            >
                              <LogIn className="size-3" /> Entrada
                            </button>
                          ))}
                        <button
                          type="button"
                          title={a.banned ? "Reactivar boleta" : "Anular boleta"}
                          onClick={() => toggleBan(a.id)}
                          className={
                            a.banned
                              ? "inline-flex size-7 items-center justify-center rounded-full border border-line text-ok hover:text-ok"
                              : "inline-flex size-7 items-center justify-center rounded-full border border-line text-muted hover:text-err"
                          }
                        >
                          {a.banned ? (
                            <ShieldOff className="size-3.5" />
                          ) : (
                            <Ban className="size-3.5" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {focus && (
        <QrModal
          attendee={sorted.find((x) => x.id === focus)}
          event={eventOf(sorted.find((x) => x.id === focus)?.eventId ?? "")}
          onClose={() => setFocus(null)}
        />
      )}

      {sorted.length === 0 && (
        <div className="mt-6 rounded-2xl border border-dashed border-line p-10 text-center text-muted">
          Sin registrados todavía.
        </div>
      )}
    </div>
  );
}

function Badge({
  tone,
  children,
}: {
  tone: "ok" | "err" | "muted";
  children: React.ReactNode;
}) {
  const cls =
    tone === "ok"
      ? "bg-ok/15 text-ok"
      : tone === "err"
        ? "bg-err/15 text-err"
        : "bg-line/60 text-muted";
  return (
    <span className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-medium ${cls}`}>
      {children}
    </span>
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
      className="fixed inset-0 z-30 flex items-center justify-center bg-black/70 p-4"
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
        />
        <p className="mt-4 font-medium">{attendee.name}</p>
        <p className="text-sm text-muted">{attendee.ticketType}</p>
        <p className="mt-1 text-xs text-gold">
          {event.name} · {event.date}
        </p>
      </div>
    </div>
  );
}
