import Link from "next/link";
import type { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
          <Link href="/admin" className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-full bg-gold font-serif text-sm font-medium text-bg">
              F
            </span>
            <span className="text-[11px] tracking-[0.18em] text-gold uppercase">
              Fama · Admin
            </span>
          </Link>
          <nav className="flex items-center gap-1 text-sm">
            <Link
              href="/admin"
              className="rounded-full px-3 py-1.5 text-muted hover:text-ink"
            >
              Eventos
            </Link>
            <Link
              href="/admin/registrados"
              className="rounded-full px-3 py-1.5 text-muted hover:text-ink"
            >
              Registrados
            </Link>
            <Link
              href="/"
              className="ml-1 rounded-full border border-line px-3 py-1.5 text-muted hover:text-ink"
            >
              Salir
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-4 py-8">{children}</main>
    </div>
  );
}
