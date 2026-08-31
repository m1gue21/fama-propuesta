import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col items-center justify-center px-4 text-center">
      <Image
        src="/logo.png"
        alt="Fama MZL"
        width={64}
        height={64}
        className="size-16 rounded-2xl object-cover ring-1 ring-gold/40"
      />
      <p className="mt-4 mb-3 text-xs tracking-[0.2em] text-gold uppercase">
        FreeAgents · MVP Fama MZL
      </p>
      <h1 className="font-serif text-4xl leading-[1.15] text-balance sm:text-5xl">
        Así se vería tu administrador de eventos.
      </h1>
      <p className="mx-auto mt-5 max-w-xl text-pretty text-muted sm:text-lg">
        Una demo navegable: Daniel sube, edita y elimina eventos, ve el QR de
        cada persona que se registró, y la gente compra con una pasarela
        mockeada que entrega su entrada.
      </p>

      <div className="mt-10 grid w-full gap-4 sm:grid-cols-2">
        <Link
          href="/admin"
          className="flex h-full flex-col items-start gap-3 rounded-2xl border border-gold/40 bg-gold/10 p-6 text-left transition-colors hover:bg-gold/15"
        >
          <span className="text-[11px] tracking-[0.18em] text-gold uppercase">
            Vista administrador
          </span>
          <span className="font-serif text-2xl leading-tight">
            Panel de control
          </span>
          <span className="text-sm text-muted">
            CRUD de eventos · lista de registrados · escaneo/validación de QR
          </span>
          <span className="mt-2 rounded-full bg-gold px-4 py-2 text-sm font-medium text-bg">
            Entrar al panel →
          </span>
        </Link>

        <Link
          href="/eventos/fama-sabado"
          className="flex h-full flex-col items-start gap-3 rounded-2xl border border-line bg-card p-6 text-left transition-colors hover:border-gold/40"
        >
          <span className="text-[11px] tracking-[0.18em] text-gold uppercase">
            Vista cliente
          </span>
          <span className="font-serif text-2xl leading-tight">
            Comprar una entrada
          </span>
          <span className="text-sm text-muted">
            Página del evento · pasarela mockeada · entrada con QR
          </span>
          <span className="mt-2 rounded-full border border-line px-4 py-2 text-sm text-ink">
            Probar compra →
          </span>
        </Link>
      </div>

      <p className="mt-8 text-xs text-muted">
        Demo con datos semilla y persistencia en el navegador (localStorage).
      </p>
    </main>
  );
}
