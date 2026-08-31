"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Attendee, Event } from "./types";
import { SEED_EVENTS, SEED_ATTENDEES } from "./seed";

const KEY = "fama-admin-v1";

interface Store {
  events: Event[];
  attendees: Attendee[];
  addEvent: (e: Event) => void;
  updateEvent: (e: Event) => void;
  deleteEvent: (id: string) => void;
  addAttendee: (a: Attendee) => void;
  markUsed: (attendeeId: string, used: boolean) => void;
  reset: () => void;
}

const StoreContext = createContext<Store | null>(null);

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
  function markUsed(attendeeId: string, used: boolean) {
    setAttendees((prev) =>
      prev.map((x) => (x.id === attendeeId ? { ...x, used } : x)),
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
        markUsed,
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
