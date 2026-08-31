"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const NAV = [
  { href: "/admin", label: "Eventos" },
  { href: "/admin/registrados", label: "Boletas y QR" },
  { href: "/admin/puerta", label: "Puerta" },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="min-h-dvh">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
          <Link href="/admin" className="flex items-center gap-2.5">
            <Image
              src="/logo.png"
              alt="Fama MZL"
              width={32}
              height={32}
              className="size-8 rounded-full object-cover ring-1 ring-gold/40"
            />
            <span className="text-[11px] tracking-[0.18em] text-gold uppercase">
              Fama · Admin
            </span>
          </Link>
          <nav className="flex items-center gap-1 text-sm">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3 py-1.5",
                  pathname === item.href
                    ? "bg-gold/15 text-gold"
                    : "text-muted hover:text-ink",
                )}
              >
                {item.label}
              </Link>
            ))}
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
