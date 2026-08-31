export type EventStatus = "draft" | "published";

export interface Event {
  id: string;
  name: string;
  subtitle: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  cover: number;
  capacity: number;
  description: string;
  colors: { from: string; to: string };
  status: EventStatus;
}

export interface Attendee {
  id: string;
  eventId: string;
  name: string;
  email: string;
  ticketType: string;
  amount: number;
  paidAt: string;
  method: string;
  used: boolean;
}

export type { Event as EventType };
