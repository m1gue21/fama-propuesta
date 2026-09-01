"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Attendee, Client, Event, Movement, Table } from "./types";
import {
  SEED_ATTENDEES,
  SEED_CLIENTS,
  SEED_EVENTS,
  SEED_TABLES,
} from "./seed";

const KEY = "fama-admin-v4";

interface Store {
  events: Event[];
  attendees: Attendee[];
  tables: Table[];
  clients: Client[];
  addEvent: (e: Event) => void;
  updateEvent: (e: Event) => void;
  deleteEvent: (id: string) => void;
  addAttendee: (a: Attendee) => void;
  confirmOrder: (id: string) => void;
  attachReceipt: (id: string) => void;
  reserveTable: (
    tableId: string,
    name: string,
    bottle: string,
    attendeeId?: string,
  ) => void;
  freeTable: (tableId: string) => void;
  checkIn: (attendeeId: string, at?: string) => void;
  checkOut: (attendeeId: string, at?: string) => void;
  toggleBan: (attendeeId: string) => void;
  reset: () => void;
}

const StoreContext = createContext<Store | null>(null);

function makeMovement(type: "in" | "out", at?: string): Movement {
  return {
    id: "m" + Date.now() + Math.random().toString(16).slice(2, 6),
    type,
    at: at ?? new Date().toISOString(),
  };
}

const empty = {
  events: SEED_EVENTS,
  attendees: SEED_ATTENDEES,
  tables: SEED_TABLES,
  clients: SEED_CLIENTS,
};

export function StoreProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<Event[]>(SEED_EVENTS);
  const [attendees, setAttendees] = useState<Attendee[]>(SEED_ATTENDEES);
  const [tables, setTables] = useState<Table[]>(SEED_TABLES);
  const [clients, setClients] = useState<Client[]>(SEED_CLIENTS);
  const hydrated = useRef(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.events)) setEvents(parsed.events);
        if (Array.isArray(parsed.attendees)) setAttendees(parsed.attendees);
        if (Array.isArray(parsed.tables)) setTables(parsed.tables);
        if (Array.isArray(parsed.clients)) setClients(parsed.clients);
      }
    } catch {
      /* ignore */
    }
    hydrated.current = true;
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    localStorage.setItem(
      KEY,
      JSON.stringify({ events, attendees, tables, clients }),
    );
  }, [events, attendees, tables, clients]);

  function addEvent(e: Event) {
    setEvents((prev) => [e, ...prev]);
  }
  function updateEvent(e: Event) {
    setEvents((prev) => prev.map((x) => (x.id === e.id ? e : x)));
  }
  function deleteEvent(id: string) {
    setEvents((prev) => prev.filter((x) => x.id !== id));
    setAttendees((prev) => prev.filter((x) => x.eventId !== id));
    setTables((prev) => prev.filter((x) => x.eventId !== id));
  }
  function addAttendee(a: Attendee) {
    setAttendees((prev) => [a, ...prev]);
  }
  function confirmOrder(id: string) {
    setAttendees((prev) =>
      prev.map((x) =>
        x.id === id ? { ...x, status: "pagado", channel: x.channel } : x,
      ),
    );
  }
  function attachReceipt(id: string) {
    setAttendees((prev) =>
      prev.map((x) =>
        x.id === id ? { ...x, receipt: true, status: "comprobante" } : x,
      ),
    );
  }
  function reserveTable(
    tableId: string,
    name: string,
    bottle: string,
    attendeeId?: string,
  ) {
    setTables((prev) =>
      prev.map((t) =>
        t.id === tableId ? { ...t, reservedBy: name, bottle } : t,
      ),
    );
    if (attendeeId) {
      setAttendees((prev) =>
        prev.map((a) =>
          a.id === attendeeId ? { ...a, tableId, bottle } : a,
        ),
      );
    }
  }
  function freeTable(tableId: string) {
    setTables((prev) =>
      prev.map((t) =>
        t.id === tableId
          ? { ...t, reservedBy: undefined, bottle: undefined }
          : t,
      ),
    );
  }
  function checkIn(attendeeId: string, at?: string) {
    setAttendees((prev) =>
      prev.map((x) =>
        x.id === attendeeId
          ? {
              ...x,
              inside: true,
              movements: [...x.movements, makeMovement("in", at)],
            }
          : x,
      ),
    );
  }
  function checkOut(attendeeId: string, at?: string) {
    setAttendees((prev) =>
      prev.map((x) =>
        x.id === attendeeId
          ? {
              ...x,
              inside: false,
              movements: [...x.movements, makeMovement("out", at)],
            }
          : x,
      ),
    );
  }
  function toggleBan(attendeeId: string) {
    setAttendees((prev) =>
      prev.map((x) =>
        x.id === attendeeId ? { ...x, banned: !x.banned } : x,
      ),
    );
  }
  function reset() {
    setEvents(empty.events);
    setAttendees(empty.attendees);
    setTables(empty.tables);
    setClients(empty.clients);
  }

  return (
    <StoreContext.Provider
      value={{
        events,
        attendees,
        tables,
        clients,
        addEvent,
        updateEvent,
        deleteEvent,
        addAttendee,
        confirmOrder,
        attachReceipt,
        reserveTable,
        freeTable,
        checkIn,
        checkOut,
        toggleBan,
        reset,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
