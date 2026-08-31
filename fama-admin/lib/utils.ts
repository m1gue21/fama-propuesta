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

export function eventSlug(event: Event) {
  return `${event.id}`;
}
