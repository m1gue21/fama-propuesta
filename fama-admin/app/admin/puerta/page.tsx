"use client";

import { useMemo, useState } from "react";
import { Search, LogIn, LogOut, ShieldOff, ShieldCheck, QrCode } from "lucide-react";
import { QRCodeCanvas } from "qrcode.react";
import { useStore } from "@/lib/store";
import { cop, makeQRdata } from "@/lib/utils";
import type { Attendee, Event as FamaEvent } from "@/lib/types";

export default function PuertaPage() {
  const { events, attendees, checkIn, checkOut, toggleBan } = useStore();
  const [query, setQuery] = useState("");
  const [sel, setSel] = useState<string | null>(null);

  const eventOf = (id: string) => events.find((e) => e.id === id);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return attendees;
    return attendees.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.email.toLowerCase().includes(q) ||
        a.id.toLowerCase().includes(q),
    );
  }, [query, attendees]);

  const selected = sel ? attendees.find((a) => a.id === sel) : null;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <div>
        <p className="text-[11px] tracking-[0.18em] text-gold uppercase">
          Panel de control
        </p>
        <h1 className="mt-1 font-serif text-3xl text-balance">Puerta</h1>
        <p className="mt-2 text-sm text-muted">
          Busca a la persona y marca su entrada o salida. Sirve para validar
          el QR en tiempo real mientras entra la gente.
        </p>

        <div className="mt-6 flex items-center gap-2 rounded-2xl border border-line bg-card px-3">
          <Search className="size-4 text-muted" />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSel(null);
            }}
            placeholder="Buscar por nombre, correo o boleta…"
            className="w-full bg-transparent px-2 py-3 outline-none"
            autoFocus
          />
        </div>

        <div className="mt-4 space-y-2">
          {results.length === 0 && (
            <p className="py-6 text-center text-sm text-muted">
              Sin resultados.
            </p>
          )}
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
                  <p className="text-xs text-muted">
                    {event?.name} · {a.ticketType}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {a.banned ? (
                    <span className="rounded-full bg-err/15 px-2 py-0.5 text-[11px] font-medium text-err">
                      Anulada
                    </span>
                  ) : a.inside ? (
                    <span className="rounded-full bg-ok/15 px-2 py-0.5 text-[11px] font-medium text-ok">
                      Adentro
                    </span>
                  ) : (
                    <span className="rounded-full bg-line/60 px-2 py-0.5 text-[11px] font-medium text-muted">
                      Fuera
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <TicketPanel
        attendee={selected ?? undefined}
        event={eventOf(selected?.eventId ?? "")}
      />
    </div>
  );
}

function TicketPanel({
  attendee,
  event,
}: {
  attendee?: Attendee;
  event?: FamaEvent;
}) {
  const { checkIn, checkOut, toggleBan } = useStore();

  return (
    <aside className="h-fit rounded-2xl border border-line bg-card p-5 lg:sticky lg:top-6">
      {!attendee || !event ? (
        <div className="py-10 text-center text-sm text-muted">
          Selecciona una boleta para ver su QR, validar entrada/salida o
          anularla.
        </div>
      ) : (
        <>
          <QRCodeCanvas
            value={makeQRdata(event, attendee)}
            size={150}
            fgColor="#f4efe6"
            bgColor="#16120e"
            level="M"
            className="mx-auto rounded-xl"
          />
          <div className="mt-4 text-center">
            <p className="font-medium">{attendee.name}</p>
            <p className="text-sm text-muted">
              {event.name} · {attendee.ticketType}
            </p>
            <p className="mt-1 text-gold-2">{cop(attendee.amount)}</p>
          </div>

          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted">
            <QrCode className="size-3.5" />
            <span>
              {attendee.movements.filter((x) => x.type === "in").length}{" "}
              entradas ·{" "}
              {attendee.movements.filter((x) => x.type === "out").length}{" "}
              salidas
            </span>
          </div>

          <div className="mt-5 flex flex-col gap-2">
            {!attendee.banned &&
              (attendee.inside ? (
                <button
                  type="button"
                  onClick={() => checkOut(attendee.id)}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line text-sm"
                >
                  <LogOut className="size-4" /> Registrar salida
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => checkIn(attendee.id)}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-gold text-sm font-medium text-bg"
                >
                  <LogIn className="size-4" /> Registrar entrada
                </button>
              ))}
            <button
              type="button"
              onClick={() => toggleBan(attendee.id)}
              className={
                attendee.banned
                  ? "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ok/15 text-sm font-medium text-ok"
                  : "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-err/15 text-sm font-medium text-err"
              }
            >
              {attendee.banned ? (
                <>
                  <ShieldCheck className="size-4" /> Reactivar boleta
                </>
              ) : (
                <>
                  <ShieldOff className="size-4" /> Anular boleta
                </>
              )}
            </button>
          </div>

          <div className="mt-5 border-t border-line pt-4">
            <p className="text-[11px] tracking-wide text-muted uppercase">
              Historial
            </p>
            <ul className="mt-2 space-y-1.5">
              {attendee.movements.length === 0 && (
                <li className="text-sm text-muted">Sin movimientos aún.</li>
              )}
              {[...attendee.movements]
                .reverse()
                .map((mvr) => (
                  <li key={mvr.id} className="flex justify-between text-sm">
                    <span className={mvr.type === "in" ? "text-ok" : "text-muted"}>
                      {mvr.type === "in" ? "Entrada" : "Salida"}
                    </span>
                    <span className="text-muted">
                      {new Date(mvr.at).toLocaleTimeString("es-CO", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}{" "}
                      · {new Date(mvr.at).toLocaleDateString("es-CO")}
                    </span>
                  </li>
                ))}
            </ul>
          </div>
        </>
      )}
    </aside>
  );
}
