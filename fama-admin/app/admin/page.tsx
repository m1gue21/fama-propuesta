"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Plus, Trash2, Pencil, Eye } from "lucide-react";
import { useStore } from "@/lib/store";
import { cop } from "@/lib/utils";
import { EventForm } from "./event-form";
import { LevelHint } from "@/components/chrome";
import { useDemo } from "@/lib/demo";

export default function AdminPage() {
  const { events, attendees, deleteEvent } = useStore();
  const { level } = useDemo();
  const [editing, setEditing] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const regsFor = (id: string) => attendees.filter((a) => a.eventId === id);
  const pedidos = attendees.filter((a) => a.channel === "whatsapp");

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] tracking-[0.18em] text-gold uppercase">
            Daniel · admin
          </p>
          <h1 className="mt-1 font-serif text-2xl text-balance sm:text-3xl">
            Tus fechas
          </h1>
        </div>
        <button
          type="button"
          onClick={() => {
            setCreating(true);
            setEditing(null);
          }}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-gold px-5 text-sm font-medium text-bg"
        >
          <Plus className="size-4" /> Nueva fecha
        </button>
      </div>

      <div className="mt-4">
        <LevelHint />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <Stat label="Fechas" value={String(events.length)} />
        <Stat
          label={level === "pagina" ? "Pedidos" : "Boletas"}
          value={String(
            level === "pagina" ? pedidos.length : attendees.length,
          )}
        />
        <Stat
          label="Recaudo"
          value={cop(
            attendees
              .filter((a) => a.status === "pagado" || a.status === "comprobante")
              .reduce((s, a) => s + a.amount, 0),
          )}
        />
      </div>

      {(creating || editing) && (
        <EventForm
          key={editing ?? "new"}
          initial={editing ? events.find((e) => e.id === editing) : undefined}
          onCancel={() => {
            setCreating(false);
            setEditing(null);
          }}
        />
      )}

      <div className="mt-8 space-y-3">
        {events.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line p-10 text-center text-muted">
            No hay fechas. Publica la primera.
          </div>
        ) : (
          events.map((e) => {
            const regs = regsFor(e.id);
            return (
              <div
                key={e.id}
                className="rounded-2xl border border-line bg-card p-4"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 items-center gap-3">
                    {e.flyer ? (
                      <Image
                        src={e.flyer}
                        alt=""
                        width={64}
                        height={64}
                        className="size-16 shrink-0 rounded-xl object-cover object-top"
                      />
                    ) : (
                      <div
                        className="size-16 shrink-0 rounded-xl"
                        style={{
                          background: `linear-gradient(135deg, ${e.colors.from}, ${e.colors.to})`,
                        }}
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="truncate font-medium">{e.name}</h3>
                        <span className="rounded-full bg-gold/15 px-2 py-0.5 text-[11px] text-gold">
                          {e.status === "published" ? "Publicada" : "Borrador"}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-muted">
                        {e.series} · {e.date} · {cop(e.cover)}
                      </p>
                      <p className="text-xs text-muted">
                        {regs.length} {level === "pagina" ? "pedidos" : "boletas"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/eventos/${e.id}`}
                      className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3 text-sm text-muted hover:text-ink"
                    >
                      <Eye className="size-4" />
                      <span className="sm:inline">Ver como cliente</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setEditing(e.id);
                        setCreating(false);
                      }}
                      className="inline-flex size-9 items-center justify-center rounded-full border border-line text-muted hover:text-ink"
                    >
                      <Pencil className="size-4" />
                    </button>
                    {confirmDelete === e.id ? (
                      <button
                        type="button"
                        onClick={() => {
                          deleteEvent(e.id);
                          setConfirmDelete(null);
                        }}
                        className="inline-flex h-9 items-center rounded-full bg-err/20 px-3 text-sm font-medium text-err"
                      >
                        ¿Borrar?
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(e.id)}
                        className="inline-flex size-9 items-center justify-center rounded-full border border-line text-muted hover:text-err"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-line bg-card p-3">
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-0.5 truncate font-serif text-lg text-gold-2">{value}</p>
    </div>
  );
}
