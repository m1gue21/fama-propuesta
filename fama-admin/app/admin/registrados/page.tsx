"use client";

import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { useStore } from "@/lib/store";
import { cop, makeQRdata } from "@/lib/utils";

export default function RegistradosPage() {
  const { events, attendees, markUsed } = useStore();
  const [filter, setFilter] = useState<string>("all");
  const [focus, setFocus] = useState<string | null>(null);

  const eventOf = (id: string) => events.find((e) => e.id === id);

  const filtered =
    filter === "all"
      ? attendees
      : attendees.filter((a) => a.eventId === filter);

  return (
    <div>
      <p className="text-[11px] tracking-[0.18em] text-gold uppercase">
        Panel de control
      </p>
      <h1 className="mt-1 font-serif text-3xl text-balance">
        Personas registradas
      </h1>
      <p className="mt-2 text-sm text-muted">
        Cada entrada tiene su QR. Se toca para verlo en grande y validarlo en
        puerta.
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

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((a) => {
          const event = eventOf(a.eventId);
          const focused = focus === a.id;
          return (
            <div
              key={a.id}
              className="flex flex-col gap-3 rounded-2xl border border-line bg-card p-4"
            >
              <div
                className={`flex items-center justify-center rounded-xl border border-dashed p-4 ${
                  focused ? "border-gold" : "border-line"
                }`}
              >
                {event ? (
                  <QRCodeCanvas
                    value={makeQRdata(event, a)}
                    size={focused ? 172 : 96}
                    fgColor="#f4efe6"
                    bgColor="#16120e"
                    level="M"
                  />
                ) : (
                  <span className="text-xs text-muted">Evento eliminado</span>
                )}
              </div>
              <div>
                <p className="font-medium">{a.name}</p>
                <p className="text-sm text-muted">{a.email}</p>
                <p className="mt-1 text-xs text-muted">
                  {event?.name} · {a.ticketType} · {cop(a.amount)}
                </p>
                <p className="text-xs text-gold">{a.method}</p>
              </div>
              <div className="mt-auto flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setFocus(focused ? null : a.id)}
                  className="text-sm text-gold"
                >
                  {focused ? "Cerrar QR" : "Ver QR"}
                </button>
                <button
                  type="button"
                  onClick={() => markUsed(a.id, !a.used)}
                  className={
                    a.used
                      ? "rounded-full bg-ok/15 px-3 py-1 text-xs font-medium text-ok"
                      : "rounded-full border border-line px-3 py-1 text-xs text-muted"
                  }
                >
                  {a.used ? "Ya entró" : "Validar"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
      {filtered.length === 0 && (
        <div className="mt-6 rounded-2xl border border-dashed border-line p-10 text-center text-muted">
          Sin registrados todavía.
        </div>
      )}
    </div>
  );
}
