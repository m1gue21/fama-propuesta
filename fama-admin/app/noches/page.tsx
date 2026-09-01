"use client";

import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { cop } from "@/lib/utils";
import { LevelHint } from "@/components/chrome";
import { useDemo } from "@/lib/demo";

export default function NochesPage() {
  const { events } = useStore();
  const { level } = useDemo();
  const published = events.filter((e) => e.status === "published");

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-6 sm:py-8">
      <p className="text-[11px] tracking-[0.18em] text-gold uppercase">
        Comprador
      </p>
      <h1 className="mt-1 font-serif text-2xl sm:text-3xl">Noches de Fama</h1>
      <p className="mt-2 text-sm text-muted">
        {level === "pagina"
          ? "Elige la fecha, arma el pedido y WhatsApp se abre con el texto listo."
          : level === "boleteria"
            ? "Pagas el cover por etapas. Te llega un QR. En puerta se cuentan entradas y salidas."
            : "Pagas, apartas mesa si quieres, y el QR ya cuenta quién entra y sale."}
      </p>
      <div className="mt-4">
        <LevelHint />
      </div>
      <div className="mt-6 space-y-4">
        {published.map((e) => {
          const open = e.stages.find((s) => !s.soldOut) ?? e.stages[0];
          return (
            <Link
              key={e.id}
              href={`/eventos/${e.id}`}
              className="flex gap-4 rounded-2xl border border-line bg-card p-3 sm:p-4"
            >
              {e.flyer ? (
                <Image
                  src={e.flyer}
                  alt=""
                  width={88}
                  height={88}
                  className="size-20 shrink-0 rounded-xl object-cover object-top sm:size-24"
                />
              ) : null}
              <div className="min-w-0 flex-1">
                <p className="text-[11px] tracking-wide text-gold uppercase">
                  {e.series}
                </p>
                <p className="font-serif text-xl leading-tight">{e.name}</p>
                <p className="mt-1 truncate text-sm text-muted">{e.subtitle}</p>
                <p className="mt-2 text-sm text-gold-2">
                  {open ? `${open.label} ${cop(open.price)}` : cop(e.cover)}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
