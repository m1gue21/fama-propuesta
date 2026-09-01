"use client";

import { useStore } from "@/lib/store";
import { LevelHint } from "@/components/chrome";

export default function ClientesPage() {
  const { clients } = useStore();

  return (
    <div>
      <p className="text-[11px] tracking-[0.18em] text-gold uppercase">
        Mesas y clientes
      </p>
      <h1 className="mt-1 font-serif text-2xl sm:text-3xl">
        Quienes ya vinieron
      </h1>
      <p className="mt-2 text-sm text-muted">
        Nombre, noches, mesa. Para invitar a la siguiente Girls Power o
        Precupido. No es un CRM enorme: es la lista que hoy vive en el chat.
      </p>
      <div className="mt-4">
        <LevelHint />
      </div>

      <div className="mt-5 space-y-3">
        {clients.map((c) => (
          <div
            key={c.id}
            className="rounded-2xl border border-line bg-card p-4"
          >
            <p className="font-medium">{c.name}</p>
            <p className="mt-1 text-sm text-muted">{c.lastNote}</p>
            <p className="mt-2 text-xs text-gold">
              {c.visits} {c.visits === 1 ? "noche" : "noches"} ·{" "}
              {c.nights.join(" · ")}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
