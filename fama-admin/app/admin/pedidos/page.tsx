"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import { cop } from "@/lib/utils";
import { LevelHint } from "@/components/chrome";

export default function PedidosPage() {
  const { events, attendees, confirmOrder } = useStore();
  const [filter, setFilter] = useState("all");
  const eventOf = (id: string) => events.find((e) => e.id === id);

  const pedidos = attendees.filter((a) => a.channel === "whatsapp");
  const list =
    filter === "all" ? pedidos : pedidos.filter((a) => a.eventId === filter);

  return (
    <div>
      <p className="text-[11px] tracking-[0.18em] text-gold uppercase">
        El link de la noche
      </p>
      <h1 className="mt-1 font-serif text-2xl sm:text-3xl">Pedidos por WhatsApp</h1>
      <p className="mt-2 text-sm text-muted">
        El carrito abre el chat con el pedido escrito. El cliente pega el
        pantallazo. Tú marcas si ya pagó. Sin API de Meta.
      </p>
      <div className="mt-4">
        <LevelHint />
      </div>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
        <Chip active={filter === "all"} onClick={() => setFilter("all")}>
          Todos
        </Chip>
        {events.map((e) => (
          <Chip
            key={e.id}
            active={filter === e.id}
            onClick={() => setFilter(e.id)}
          >
            {e.name}
          </Chip>
        ))}
      </div>

      <div className="mt-4 space-y-3">
        {list.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-line p-8 text-center text-sm text-muted">
            Aún no hay pedidos. Prueba el flujo de comprador en Precupido.
          </p>
        ) : (
          list.map((a) => {
            const event = eventOf(a.eventId);
            return (
              <div
                key={a.id}
                className="rounded-2xl border border-line bg-card p-4"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <p className="font-medium">{a.name}</p>
                    <p className="text-sm text-muted">
                      {event?.name} · {a.qty} × {a.ticketType} · {a.method}
                    </p>
                    <p className="mt-2 rounded-xl border border-line bg-bg p-3 text-sm">
                      Hola, quiero {a.qty} {a.ticketType.toLowerCase()}
                      {a.qty > 1 ? "s" : ""} de {event?.name}. Total{" "}
                      {cop(a.amount)}. Pago por {a.method}
                      {a.receipt ? " — adjunto el pantallazo." : "."}
                    </p>
                    {a.receipt ? (
                      <p className="mt-2 text-xs text-gold">
                        Comprobante adjunto (demo)
                      </p>
                    ) : (
                      <p className="mt-2 text-xs text-muted">
                        Esperando pantallazo
                      </p>
                    )}
                  </div>
                  <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
                    <p className="font-serif text-xl text-gold-2">
                      {cop(a.amount)}
                    </p>
                    <span className="rounded-full bg-line px-2 py-0.5 text-[11px] text-muted">
                      {a.status === "pagado"
                        ? "Confirmado"
                        : a.status === "comprobante"
                          ? "Con comprobante"
                          : "Pedido"}
                    </span>
                    {a.status !== "pagado" ? (
                      <button
                        type="button"
                        onClick={() => confirmOrder(a.id)}
                        className="rounded-full bg-gold px-3 py-1.5 text-xs font-medium text-bg"
                      >
                        Marcar pagado
                      </button>
                    ) : null}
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

function Chip({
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
