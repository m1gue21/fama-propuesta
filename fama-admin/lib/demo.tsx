"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { DemoLevel, Role } from "./types";

const KEY = "fama-demo-v1";

export function persistDemo(level: DemoLevel, role: Role) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ level, role }));
  } catch {
    /* ignore */
  }
}

export const LEVELS: Array<{
  id: DemoLevel;
  title: string;
  short: string;
  buyer: string;
  admin: string;
}> = [
  {
    id: "pagina",
    title: "El link de la noche",
    short: "Link",
    buyer: "Carrito → WhatsApp + comprobante. Sin pasarela ni QR.",
    admin: "Daniel publica fechas y ve pedidos que llegan por chat.",
  },
  {
    id: "boleteria",
    title: "La boleta",
    short: "Boleta",
    buyer: "Paga en el celular, por etapas, y le llega un QR. En puerta se cuentan entradas y salidas.",
    admin: "Etapas, recaudo y puerta: entradas y salidas desde el admin.",
  },
  {
    id: "puerta",
    title: "Mesas y clientes",
    short: "Mesas",
    buyer: "Aparta mesa y botella. El QR ya cuenta entradas y salidas.",
    admin: "Mesas y quién ya vino.",
  },
];

interface Demo {
  level: DemoLevel;
  role: Role;
  setLevel: (l: DemoLevel) => void;
  setRole: (r: Role) => void;
}

const DemoContext = createContext<Demo | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [level, setLevelState] = useState<DemoLevel>("boleteria");
  const [role, setRoleState] = useState<Role>("admin");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { level?: DemoLevel; role?: Role };
        if (parsed.level) setLevelState(parsed.level);
        if (parsed.role) setRoleState(parsed.role);
      }
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(KEY, JSON.stringify({ level, role }));
  }, [level, role, ready]);

  return (
    <DemoContext.Provider
      value={{
        level,
        role,
        setLevel: setLevelState,
        setRole: setRoleState,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used within DemoProvider");
  return ctx;
}

export function levelMeta(level: DemoLevel) {
  return LEVELS.find((l) => l.id === level) ?? LEVELS[1];
}
