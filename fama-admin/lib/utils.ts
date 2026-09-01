import type { Event, Attendee } from "./types";

export function cop(n: number) {
  return (
    "$" +
    Math.round(n).toLocaleString("es-CO", { maximumFractionDigits: 0 })
  );
}

export function makeQRdata(event: Event, attendee: Attendee) {
  return JSON.stringify({
    e: event.id,
    a: attendee.id,
    n: attendee.name,
    t: attendee.ticketType,
    d: event.date,
  });
}

export function inOutLabel(movements: { type: string }[]) {
  const ins = movements.filter((m) => m.type === "in").length;
  const outs = movements.filter((m) => m.type === "out").length;
  return `${ins} entrada${ins === 1 ? "" : "s"} · ${outs} salida${outs === 1 ? "" : "s"}`;
}
