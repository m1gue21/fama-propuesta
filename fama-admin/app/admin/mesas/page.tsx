"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import { LevelHint } from "@/components/chrome";
import { cn } from "@/lib/cn";

const BOTTLES = ["Sello Rojo", "Old Parr 12", "Buchanan’s 12", "1800"];

export default function MesasPage() {
  const { events, tables, reserveTable, freeTable } = useStore();
  const [eventId, setEventId] = useState("love-house");
  const night = tables.filter((t) => t.eventId === eventId);

  return (
    <div>
      <p className="text-[11px] tracking-[0.18em] text-gold uppercase">
        Mesas y clientes
      </p>
      <h1 className="mt-1 font-serif text-2xl sm:text-3xl">Mesas de la noche</h1>
      <p className="mt-2 text-sm text-muted">
        Apartar mesa y botella. Lista, no un mapa. La barra ve cuáles ya están
        pagadas.
      </p>
      <div className="mt-4">
        <LevelHint />
      </div>

      <div className="mt-4 flex gap-2 overflow-x-auto">
        {events
          .filter((e) => e.id !== "precupido")
          .map((e) => (
            <button
              key={e.id}
              type="button"
              onClick={() => setEventId(e.id)}
              className={
                eventId === e.id
                  ? "shrink-0 rounded-full bg-gold px-3 py-1.5 text-sm font-medium text-bg"
                  : "shrink-0 rounded-full border border-line px-3 py-1.5 text-sm"
              }
            >
              {e.name}
            </button>
          ))}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {night.map((t) => {
          const taken = Boolean(t.reservedBy);
          return (
            <div
              key={t.id}
              className={cn(
                "rounded-2xl border p-4",
                taken ? "border-gold bg-gold/10" : "border-line bg-card",
              )}
            >
              <p className="text-xs text-muted">Mesa {t.number}</p>
              <p className="mt-1 font-serif text-xl">
                {taken ? t.bottle : "Libre"}
              </p>
              <p className="mt-1 truncate text-sm text-muted">
                {taken ? t.reservedBy : `${t.seats} puestos`}
              </p>
              {taken ? (
                <button
                  type="button"
                  onClick={() => freeTable(t.id)}
                  className="mt-3 text-xs text-muted"
                >
                  Liberar
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    reserveTable(t.id, "Reserva demo", BOTTLES[t.number % BOTTLES.length])
                  }
                  className="mt-3 text-xs text-gold"
                >
                  Apartar demo
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
