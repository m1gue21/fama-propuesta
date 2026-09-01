"use client";

import { QRCodeCanvas } from "qrcode.react";
import { useStore } from "@/lib/store";
import { cop, makeQRdata } from "@/lib/utils";
import { LevelHint } from "@/components/chrome";
import { useDemo } from "@/lib/demo";

export default function MisEntradasPage() {
  const { events, attendees } = useStore();
  const { level } = useDemo();
  const mine = attendees.filter((a) => a.mine);
  const eventOf = (id: string) => events.find((e) => e.id === id);

  return (
    <main className="mx-auto w-full max-w-lg px-4 py-6 sm:py-8">
      <p className="text-[11px] tracking-[0.18em] text-gold uppercase">
        Comprador
      </p>
      <h1 className="mt-1 font-serif text-2xl sm:text-3xl">Mis entradas</h1>
      <p className="mt-2 text-sm text-muted">
        {level === "pagina"
          ? "Tus pedidos por WhatsApp. El QR llega cuando Fama cobra con la boleta."
          : "El QR cuenta entradas y salidas. En puerta lo muestras."}
      </p>
      <div className="mt-4">
        <LevelHint />
      </div>

      <div className="mt-6 space-y-4">
        {mine.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-line p-8 text-center text-sm text-muted">
            Todavía no has apartido una noche. Entra a Noches y prueba el
            flujo.
          </p>
        ) : (
          mine.map((a) => {
            const event = eventOf(a.eventId);
            if (!event) return null;
            const showQr = level !== "pagina" && a.status === "pagado";
            return (
              <div
                key={a.id}
                className="rounded-2xl border border-line bg-card p-5 text-center"
              >
                {showQr ? (
                  <QRCodeCanvas
                    value={makeQRdata(event, a)}
                    size={180}
                    fgColor="#f4efe6"
                    bgColor="#16120e"
                    level="M"
                    className="mx-auto"
                  />
                ) : (
                  <div className="rounded-xl border border-dashed border-gold/40 bg-gold/5 px-4 py-8 text-sm text-muted">
                    Pedido enviado por WhatsApp.
                    {a.receipt
                      ? " Comprobante adjunto."
                      : " Adjunta el pantallazo en el chat."}
                  </div>
                )}
                <p className="mt-4 font-medium">{a.name}</p>
                <p className="text-sm text-muted">
                  {event.name} · {a.qty} × {a.ticketType}
                </p>
                {a.bottle ? (
                  <p className="mt-1 text-sm text-gold">
                    Mesa · {a.bottle}
                  </p>
                ) : null}
                <p className="mt-1 text-gold-2">{cop(a.amount)}</p>
              </div>
            );
          })
        )}
      </div>
    </main>
  );
}
