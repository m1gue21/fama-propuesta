"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarDays,
  DoorOpen,
  LayoutGrid,
  MessageSquare,
  QrCode,
  Ticket,
  Users,
  Wine,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { LEVELS, levelMeta, persistDemo, useDemo } from "@/lib/demo";
import type { DemoLevel, Role } from "@/lib/types";

const ADMIN_NAV: Array<{
  href: string;
  label: string;
  icon: typeof CalendarDays;
  from: DemoLevel;
}> = [
  { href: "/admin", label: "Fechas", icon: CalendarDays, from: "pagina" },
  { href: "/admin/pedidos", label: "Pedidos", icon: MessageSquare, from: "pagina" },
  { href: "/admin/registrados", label: "Boletas", icon: Ticket, from: "boleteria" },
  { href: "/admin/mesas", label: "Mesas", icon: Wine, from: "puerta" },
  { href: "/admin/clientes", label: "Clientes", icon: Users, from: "puerta" },
  { href: "/admin/puerta", label: "Puerta", icon: DoorOpen, from: "boleteria" },
];

const BUYER_NAV = [
  { href: "/noches", label: "Noches", icon: LayoutGrid },
  { href: "/mis-entradas", label: "Mis entradas", icon: QrCode },
];

function unlocked(from: DemoLevel, current: DemoLevel) {
  if (from === "pagina") return true;
  if (from === "boleteria") return current !== "pagina";
  return current === "puerta";
}

export function DemoBar() {
  const { level, role, setLevel, setRole } = useDemo();
  const meta = levelMeta(level);

  function pickLevel(id: DemoLevel) {
    persistDemo(id, role);
    setLevel(id);
  }
  function pickRole(r: Role) {
    persistDemo(level, r);
    setRole(r);
  }

  return (
    <div className="border-b border-line bg-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-2">
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <Image
              src="/logo.png"
              alt="Fama MZL"
              width={28}
              height={28}
              className="size-7 rounded-full object-cover ring-1 ring-gold/40"
            />
            <span className="hidden text-[11px] tracking-[0.16em] text-gold uppercase sm:inline">
              Demo · Aparta tu noche
            </span>
          </Link>
        </div>

        <div className="flex min-w-0 flex-1 justify-center">
          <div className="flex w-full max-w-md rounded-full border border-line bg-card p-0.5">
            {LEVELS.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => pickLevel(l.id)}
                className={cn(
                  "min-w-0 flex-1 truncate rounded-full px-2 py-1.5 text-[11px] sm:text-xs",
                  level === l.id
                    ? "bg-gold font-medium text-bg"
                    : "text-muted",
                )}
              >
                {l.short}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 sm:justify-end">
          <p className="min-w-0 truncate text-[11px] text-muted sm:hidden">
            {meta.title}
          </p>
          <div className="flex shrink-0 rounded-full border border-line bg-card p-0.5">
            <button
              type="button"
              onClick={() => pickRole("admin")}
              className={cn(
                "rounded-full px-3 py-1.5 text-[11px] sm:text-xs",
                role === "admin" ? "bg-gold font-medium text-bg" : "text-muted",
              )}
            >
              Admin
            </button>
            <button
              type="button"
              onClick={() => pickRole("comprador")}
              className={cn(
                "rounded-full px-3 py-1.5 text-[11px] sm:text-xs",
                role === "comprador"
                  ? "bg-gold font-medium text-bg"
                  : "text-muted",
              )}
            >
              Comprador
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function RoleNav() {
  const { level } = useDemo();
  const pathname = usePathname();
  const onAdmin = pathname.startsWith("/admin");
  const items = onAdmin
    ? ADMIN_NAV.filter((n) => unlocked(n.from, level))
    : BUYER_NAV;

  return (
    <>
      <nav className="hidden border-b border-line md:block">
        <div className="mx-auto flex max-w-6xl items-center gap-1 overflow-x-auto px-4 py-2">
          {items.map((item) => {
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : item.href === "/noches"
                  ? pathname.startsWith("/noches") ||
                    pathname.startsWith("/eventos")
                  : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "shrink-0 rounded-full px-3 py-1.5 text-sm",
                  active ? "bg-gold/15 text-gold" : "text-muted hover:text-ink",
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/"
            className="ml-auto shrink-0 rounded-full border border-line px-3 py-1.5 text-sm text-muted hover:text-ink"
          >
            Salir
          </Link>
        </div>
      </nav>

      <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-bg/95 px-2 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden">
        <div className="mx-auto flex max-w-6xl items-stretch justify-around gap-1">
          {items.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : item.href === "/noches"
                  ? pathname.startsWith("/noches") ||
                    pathname.startsWith("/eventos")
                  : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-xl px-1 py-1 text-[10px]",
                  active ? "text-gold" : "text-muted",
                )}
              >
                <Icon className="size-4" />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}

export function LevelHint() {
  const { level } = useDemo();
  const pathname = usePathname();
  const meta = levelMeta(level);
  const asAdmin = pathname.startsWith("/admin");
  return (
    <p className="rounded-2xl border border-line bg-card px-4 py-3 text-sm text-muted">
      <span className="text-gold">{meta.title}.</span>{" "}
      {asAdmin ? meta.admin : meta.buyer}
    </p>
  );
}
