"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Attendee, Event, Movement } from "./types";
import { SEED_EVENTS, SEED_ATTENDEES } from "./seed";

const KEY = "fama-admin-v2";

interface Store {
  events: Event[];
  attendees: Attendee[];
  addEvent: (e: Event) => void;
  updateEvent: (e: Event) => void;
  deleteEvent: (id: string) => void;
  addAttendee: (a: Attendee) => void;
  checkIn: (attendeeId: string, at?: string) => void;
  checkOut: (attendeeId: string, at?: string) => void;
  toggleBan: (attendeeId: string) => void;
  reset: () => void;
}

const StoreContext = createContext<Store | null>(null);

function makeMovement(type: "in" | "out", at?: string): Movement {
  return { id: "m" + Date.now() + Math.random().toString(16).slice(2, 6), type, at: at ?? new Date().toISOString() };
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<Event[]>(SEED_EVENTS);
  const [attendees, setAttendees] = useState<Attendee[]>(SEED_ATTENDEES);
  const hydrated = useRef(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.events)) setEvents(parsed.events);
        if (Array.isArray(parsed.attendees)) setAttendees(parsed.attendees);
      }
    } catch {
      /* ignore */
    }
    hydrated.current = true;
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    localStorage.setItem(KEY, JSON.stringify({ events, attendees }));
  }, [events, attendees]);

  function addEvent(e: Event) {
    setEvents((prev) => [e, ...prev]);
  }
  function updateEvent(e: Event) {
    setEvents((prev) => prev.map((x) => (x.id === e.id ? e : x)));
  }
  function deleteEvent(id: string) {
    setEvents((prev) => prev.filter((x) => x.id !== id));
    setAttendees((prev) => prev.filter((x) => x.eventId !== id));
  }
  function addAttendee(a: Attendee) {
    setAttendees((prev) => [a, ...prev]);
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
    setEvents(SEED_EVENTS);
    setAttendees(SEED_ATTENDEES);
  }

  return (
    <StoreContext.Provider
      value={{
        events,
        attendees,
        addEvent,
        updateEvent,
        deleteEvent,
        addAttendee,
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
