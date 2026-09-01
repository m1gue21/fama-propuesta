"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LEVELS, persistDemo, useDemo } from "@/lib/demo";
import type { DemoLevel, Role } from "@/lib/types";

export default function Home() {
  const { setLevel, setRole } = useDemo();
  const router = useRouter();

  function go(role: Role, level: DemoLevel, href: string) {
    persistDemo(level, role);
    setRole(role);
    setLevel(level);
    router.push(href);
  }

  return (
    <main className="mx-auto flex min-h-[calc(100dvh-4rem)] w-full max-w-3xl flex-col items-center px-4 py-10 text-center sm:py-16">
      <Image
        src="/logo.png"
        alt="Fama MZL"
        width={64}
        height={64}
        className="size-16 rounded-2xl object-cover ring-1 ring-gold/40"
      />
      <p className="mt-4 mb-3 text-xs tracking-[0.2em] text-gold uppercase">
        FreeAgents · demo Fama MZL
      </p>
      <h1 className="font-serif text-3xl leading-[1.15] text-balance sm:text-5xl">
        Aparta tu noche, como se vería.
      </h1>
      <p className="mx-auto mt-5 max-w-xl text-pretty text-muted sm:text-lg">
        Tres piezas encajables. Entra como Daniel (admin) o como quien compra.
        Cambia de pieza arriba cuando quieras.
      </p>

      <div className="mt-10 grid w-full gap-4 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => go("admin", "boleteria", "/admin")}
          className="flex h-full flex-col items-start gap-3 rounded-2xl border border-gold/40 bg-gold/10 p-6 text-left"
        >
          <span className="text-[11px] tracking-[0.18em] text-gold uppercase">
            Daniel · admin
          </span>
          <span className="font-serif text-2xl leading-tight">
            Publicar y operar
          </span>
          <span className="text-sm text-muted">
            Sube fechas, ve pedidos o boletas, mesas y la puerta. Según la pieza
            que escojas.
          </span>
          <span className="mt-2 rounded-full bg-gold px-4 py-2 text-sm font-medium text-bg">
            Entrar como admin →
          </span>
        </button>

        <button
          type="button"
          onClick={() => go("comprador", "boleteria", "/noches")}
          className="flex h-full flex-col items-start gap-3 rounded-2xl border border-line bg-card p-6 text-left"
        >
          <span className="text-[11px] tracking-[0.18em] text-gold uppercase">
            Cliente · comprador
          </span>
          <span className="font-serif text-2xl leading-tight">
            Apartar una noche
          </span>
          <span className="text-sm text-muted">
            En el link se pide por WhatsApp. En la boleta se paga, llega un QR
            y en puerta se cuentan entradas y salidas. En mesas se aparta
            botella.
          </span>
          <span className="mt-2 rounded-full border border-line px-4 py-2 text-sm text-ink">
            Entrar como comprador →
          </span>
        </button>
      </div>

      <div className="mt-8 grid w-full gap-3 text-left">
        {LEVELS.map((l) => (
          <Link
            key={l.id}
            href={l.id === "pagina" ? "/noches" : "/admin"}
            onClick={() => {
              setLevel(l.id);
              setRole(l.id === "pagina" ? "comprador" : "admin");
            }}
            className="rounded-2xl border border-line bg-card p-4"
          >
            <p className="font-medium">{l.title}</p>
            <p className="mt-1 text-sm text-muted">{l.buyer}</p>
          </Link>
        ))}
      </div>

      <p className="mt-8 text-xs text-muted">
        Demo en el navegador. Precupido, Love House y Girls Power son fechas
        reales de Fama.
      </p>
    </main>
  );
}
