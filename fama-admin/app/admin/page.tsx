"use client";

import Link from "next/link";
import { useState } from "react";
import { Plus, Trash2, Pencil, Eye, CalendarDays, MapPin } from "lucide-react";
import { useStore } from "@/lib/store";
import { cop } from "@/lib/utils";
import { EventForm } from "./event-form";

export default function AdminPage() {
  const { events, attendees, deleteEvent } = useStore();
  const [editing, setEditing] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const countFor = (id: string) =>
    attendees.filter((a) => a.eventId === id).length;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] tracking-[0.18em] text-gold uppercase">
            Panel de control
          </p>
          <h1 className="mt-1 font-serif text-3xl text-balance">
            Tus eventos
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
          <Plus className="size-4" /> Nuevo evento
        </button>
      </div>

      <div className="mt-2 grid grid-cols-3 gap-3 sm:max-w-md">
        <MiniStat label="Eventos" value={String(events.length)} />
        <MiniStat label="Registrados" value={String(attendees.length)} />
        <MiniStat
          label="Recaudado"
          value={cop(
            attendees.reduce((acc, a) => acc + a.amount, 0),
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
            No hay eventos todavía. Crea el primero.
          </div>
        ) : (
          events.map((e) => {
            const n = countFor(e.id);
            return (
              <div
                key={e.id}
                className="flex flex-col gap-4 rounded-2xl border border-line bg-card p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div
                  className="h-16 w-16 shrink-0 rounded-xl"
                  style={{
                    background: `linear-gradient(135deg, ${e.colors.from}, ${e.colors.to})`,
                  }}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="truncate font-medium">{e.name}</h3>
                    {e.status === "published" ? (
                      <span className="rounded-full bg-gold/15 px-2 py-0.5 text-[11px] text-gold">
                        Publicado
                      </span>
                    ) : (
                      <span className="rounded-full bg-line px-2 py-0.5 text-[11px] text-muted">
                        Borrador
                      </span>
                    )}
                  </div>
                  <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
                    <span className="inline-flex items-center gap-1">
                      <CalendarDays className="size-3.5" /> {e.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="size-3.5" /> {e.venue}, {e.city}
                    </span>
                    <span>
                      Cover {cop(e.cover)} · {n}/{e.capacity} registrados
                    </span>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/eventos/${e.id}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted hover:text-ink"
                    title="Ver página pública"
                  >
                    <Eye className="size-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setEditing(e.id);
                      setCreating(false);
                    }}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted hover:text-ink"
                    title="Editar"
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
                      className="inline-flex h-9 items-center justify-center rounded-full bg-err/20 px-3 text-sm font-medium text-err"
                    >
                      ¿Borrar?
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(e.id)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted hover:text-err"
                      title="Eliminar"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-line bg-card p-3">
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-0.5 font-serif text-lg text-gold-2">{value}</p>
    </div>
  );
}
