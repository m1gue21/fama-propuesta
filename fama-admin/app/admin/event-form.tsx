"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import type { Event } from "@/lib/types";

const PALETTES = [
  { from: "#f0d59a", to: "#b8592a" },
  { from: "#e0b567", to: "#5a2a6b" },
  { from: "#f5e6c8", to: "#2e6b5a" },
  { from: "#e8c0a0", to: "#8b2a3a" },
  { from: "#d8b06b", to: "#3a4a8b" },
];

const inputCls =
  "mt-1 w-full rounded-xl border border-line bg-bg px-3 py-2.5 text-ink outline-none focus:border-gold";

export function EventForm({
  initial,
  onCancel,
}: {
  initial?: Event;
  onCancel: () => void;
}) {
  const { addEvent, updateEvent } = useStore();
  const [form, setForm] = useState<Event>(
    initial ?? {
      id: "ev-" + Date.now(),
      name: "",
      series: "Fama",
      subtitle: "Tragos con alma, noches con historia",
      date: new Date().toISOString().slice(0, 10),
      time: "10:00 PM",
      venue: "Fama MZL",
      city: "Manizales",
      cover: 20000,
      capacity: 120,
      description: "",
      colors: PALETTES[0],
      status: "published",
      stages: [
        { id: "preventa", label: "Preventa", price: 20000 },
        { id: "puerta", label: "Puerta", price: 40000 },
      ],
    },
  );

  function set<K extends keyof Event>(k: K, v: Event[K]) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  function save() {
    if (!form.name.trim()) return;
    const cover = form.stages[0]?.price ?? form.cover;
    if (initial) updateEvent({ ...form, cover });
    else addEvent({ ...form, cover });
    onCancel();
  }

  return (
    <div className="mt-6 rounded-2xl border border-gold/40 bg-card p-4 sm:p-5">
      <p className="font-serif text-xl">
        {initial ? "Editar fecha" : "Nueva fecha"}
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block sm:col-span-2">
          <span className="text-sm text-muted">Nombre</span>
          <input
            className={inputCls}
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            placeholder="Precupido"
          />
        </label>
        <label className="block">
          <span className="text-sm text-muted">Serie</span>
          <input
            className={inputCls}
            value={form.series}
            onChange={(e) => set("series", e.target.value)}
          />
        </label>
        <label className="block">
          <span className="text-sm text-muted">Fecha</span>
          <input
            type="date"
            className={inputCls}
            value={form.date}
            onChange={(e) => set("date", e.target.value)}
          />
        </label>
        <label className="block">
          <span className="text-sm text-muted">Hora</span>
          <input
            className={inputCls}
            value={form.time}
            onChange={(e) => set("time", e.target.value)}
          />
        </label>
        <label className="block">
          <span className="text-sm text-muted">Lugar</span>
          <input
            className={inputCls}
            value={form.venue}
            onChange={(e) => set("venue", e.target.value)}
          />
        </label>
        <label className="block">
          <span className="text-sm text-muted">Preventa ($)</span>
          <input
            type="number"
            className={inputCls}
            value={form.stages[0]?.price ?? form.cover}
            onChange={(e) => {
              const price = Number(e.target.value);
              const stages = form.stages.length
                ? form.stages.map((s, i) => (i === 0 ? { ...s, price } : s))
                : [{ id: "preventa", label: "Preventa", price }];
              set("stages", stages);
              set("cover", price);
            }}
          />
        </label>
        <label className="block">
          <span className="text-sm text-muted">Aforo</span>
          <input
            type="number"
            className={inputCls}
            value={form.capacity}
            onChange={(e) => set("capacity", Number(e.target.value))}
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="text-sm text-muted">Qué dice esta noche</span>
          <textarea
            className={inputCls}
            rows={3}
            value={form.description}
            onChange={(e) => set("description", e.target.value)}
          />
        </label>
        <div className="sm:col-span-2">
          <span className="text-sm text-muted">Color</span>
          <div className="mt-2 flex flex-wrap gap-2">
            {PALETTES.map((p) => (
              <button
                key={p.from + p.to}
                type="button"
                onClick={() => set("colors", p)}
                className="h-10 w-10 rounded-xl"
                style={{
                  background: `linear-gradient(135deg, ${p.from}, ${p.to})`,
                  outline:
                    form.colors.from === p.from ? "2px solid #e0b567" : "none",
                }}
              />
            ))}
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            className="accent-gold"
            checked={form.status === "published"}
            onChange={(e) =>
              set("status", e.target.checked ? "published" : "draft")
            }
          />
          Publicada (la ve el comprador)
        </label>
      </div>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={save}
          className="h-11 rounded-full bg-gold px-5 text-sm font-medium text-bg"
        >
          {initial ? "Guardar" : "Publicar fecha"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="h-11 rounded-full border border-line px-5 text-sm"
        >
          Cancelar
        </button>
      </div>
    </div>
  );
}
