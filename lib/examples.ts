import type { LevelId } from "./offer";

export type FamaEventExample = {
  id: string;
  series: string;
  name: string;
  tagline: string;
  date: string;
  flyer: string;
  stages: { label: string; price: string; soldOut?: boolean }[];
  lineup: string;
  promo?: string;
  today: string;
};

export const EVENTS: Record<"link" | "boleta" | "puerta", FamaEventExample> = {
  link: {
    id: "precupido",
    series: "Fama",
    name: "Precupido",
    tagline: "Pa’ que se consiga el amor antes de que le coja la tarde",
    date: "Viernes 15 de agosto · DJ Giraff",
    flyer: "/eventos/precupido.png",
    stages: [
      { label: "Preventa", price: "$15.000" },
      { label: "Puerta", price: "$20.000" },
    ],
    lineup: "Bluyineo vs dancehall",
    today: "Hoy el flyer pone dos celulares. Daniel publica la fecha; el cliente pide por WhatsApp con comprobante.",
  },
  boleta: {
    id: "love-house",
    series: "Fama Electrónico",
    name: "Love House Session",
    tagline: "Amor y amistad · The Rhythm Bros",
    date: "Sábado 19 de septiembre · en Fama",
    flyer: "/eventos/love-house.png",
    stages: [
      { label: "1.ª etapa", price: "$40.000", soldOut: true },
      { label: "2.ª etapa", price: "$50.000" },
      { label: "3.ª etapa", price: "$60.000" },
    ],
    lineup: "Mathias Gutiérrez · Angelo RM · Annie PL",
    promo: "All drinks hasta las 8:00 PM",
    today: "Hoy las boletas van por REM. Aquí Fama cobra, manda el QR y cuenta entradas y salidas.",
  },
  puerta: {
    id: "girls-power",
    series: "Fama Live",
    name: "Girls Power",
    tagline: "Clásicos del rock en inglés y en español, mano a mano",
    date: "Jueves 6 de agosto · Angie Osorno y María José Rincón",
    flyer: "/eventos/girls-power.png",
    stages: [
      { label: "Preventa", price: "$15.000" },
      { label: "Sitio", price: "$20.000" },
    ],
    lineup: "Estereoband rock retro",
    today: "Hoy las mesas van por chat y no queda quién vino. Aquí hay mesas y una lista para la próxima.",
  },
};

export function eventForLevel(level: LevelId): FamaEventExample {
  if (level === "boleteria") return EVENTS.boleta;
  if (level === "puerta") return EVENTS.puerta;
  return EVENTS.link;
}
