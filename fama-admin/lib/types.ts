export type DemoLevel = "pagina" | "boleteria" | "puerta";
export type Role = "admin" | "comprador";
export type EventStatus = "draft" | "published" | "hidden";
export type OrderStatus = "pedido" | "comprobante" | "pagado";

export interface Stage {
  id: string;
  label: string;
  price: number;
  soldOut?: boolean;
}

export interface Event {
  id: string;
  name: string;
  series: string;
  subtitle: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  cover: number;
  capacity: number;
  description: string;
  flyer?: string;
  colors: { from: string; to: string };
  status: EventStatus;
  stages: Stage[];
}

export interface Movement {
  id: string;
  type: "in" | "out";
  at: string;
}

export interface Attendee {
  id: string;
  eventId: string;
  name: string;
  email: string;
  ticketType: string;
  qty: number;
  amount: number;
  paidAt: string;
  method: string;
  channel: "whatsapp" | "pasarela";
  status: OrderStatus;
  receipt?: boolean;
  inside: boolean;
  movements: Movement[];
  banned?: boolean;
  mine?: boolean;
  tableId?: string;
  bottle?: string;
}

export interface Table {
  id: string;
  eventId: string;
  number: number;
  seats: number;
  reservedBy?: string;
  bottle?: string;
}

export interface Client {
  id: string;
  name: string;
  nights: string[];
  lastNote: string;
  visits: number;
}
