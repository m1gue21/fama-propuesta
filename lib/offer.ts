export function cop(n: number) {
  return (
    "$" +
    Math.round(n).toLocaleString("es-CO", { maximumFractionDigits: 0 })
  );
}

export function wompiOn(amount: number) {
  return Math.round((amount * 0.0265 + 700) * 1.19);
}

export function eventbriteOn(cover: number) {
  const service = cover * 0.037 + 7160;
  return Math.round(service + (cover + service) * 0.029);
}

export const STEPS = [
  { id: "hoy", label: "Hoy" },
  { id: "canal", label: "La noche" },
  { id: "inversion", label: "Tu propuesta" },
] as const;

export type StepId = (typeof STEPS)[number]["id"];

export const TODAY_OPTIONS = [
  {
    id: "ig_dm",
    title: "Instagram y WhatsApp",
    description: "La gente escribe al DM para pedir cover o mesa.",
  },
  {
    id: "nequi_mano",
    title: "Nequi o transferencia a mano",
    description: "Pagan y mandan pantallazo. A veces se pierde el hilo.",
  },
  {
    id: "etapas_flyer",
    title: "Etapas en el flyer",
    description: "Preventa, segunda tanda y taquilla se cambian a mano en IG.",
  },
  {
    id: "mesas_chat",
    title: "Mesas por chat",
    description: "Se aparta botella hablando con alguien de Fama.",
  },
  {
    id: "lista_cel",
    title: "Lista en el celular",
    description: "En puerta hay un Excel, notas, o no hay lista.",
  },
  {
    id: "carta_uqr",
    title: "Carta en QR (UQR)",
    description: "Ya tienen menú digital. Buchanan’s, Sello Rojo, 1800.",
  },
] as const;

export const WANTS = [
  {
    id: "confirmacion",
    title: "Carrito que abre WhatsApp",
    description:
      "Elige boletas, cómo paga, y WhatsApp se abre con el pedido. Adjunta el pantallazo. Sin API.",
    implies: "El link de la noche",
  },
  {
    id: "boleta",
    title: "Vender la entrada en el celular",
    description:
      "Pasarela integrada: paga en Fama (PSE, Nequi, tarjeta, Bre-B…) y le llega el QR. El recaudo va a la cuenta de ustedes. Abajo marcas cuáles habilitamos.",
    implies: "La boleta",
  },
  {
    id: "etapas",
    title: "Etapas que suben solas",
    description: "$20k, $40k, $50k, $60k. Por fecha o por cupo, no por flyer.",
    implies: "La boleta",
  },
  {
    id: "lista",
    title: "Quedarme con quién compró",
    description: "Quién pagó, quién no. Para la próxima noche.",
    implies: "La boleta",
  },
  {
    id: "puerta",
    title: "QR con entradas y salidas",
    description:
      "En puerta se marca cada entrada y cada salida. Se ve y se gestiona desde el admin.",
    implies: "La boleta",
  },
  {
    id: "mesa_botella",
    title: "Sistema de mesas",
    description: "Apartar mesa y botella. Sello Rojo, Buchanan’s, 1800.",
    implies: "Mesas y clientes",
  },
  {
    id: "clientes",
    title: "Base de quienes ya vinieron",
    description: "Nombre, noches, mesa. Para invitar a la siguiente.",
    implies: "Mesas y clientes",
  },
] as const;

export type WantId = (typeof WANTS)[number]["id"];
export type TodayId = (typeof TODAY_OPTIONS)[number]["id"];

export const LEVELS = [
  {
    id: "pagina",
    title: "El link de la noche",
    time: "1 semana",
    piece: 1_500_000,
    setup: 1_500_000,
    description:
      "Daniel arma y cambia las fechas solo: publicar Precupido, bajar Girls Power, subir Love House. Carrito que abre WhatsApp con el pedido y el comprobante. Sin API de Meta. Todavía no es boleta con QR.",
    includes: [
      "Admin: crear, editar, ocultar y borrar fechas (lo hace Fama, no nosotros)",
      "Página de la fecha, con cara de Fama",
      "Carrito: etapa, cantidad, cómo paga",
      "WhatsApp se abre con el pedido escrito (link wa.me)",
      "El cliente adjunta el pantallazo de Nequi o transferencia",
      "Lista simple de pedidos",
    ],
    notIncludes: [
      "API ni plantillas de WhatsApp",
      "Cobro automático / pasarela",
      "QR de un solo uso",
    ],
    feeNow:
      "A los 60 días: $150.000 al mes. Quien entra paga el cover, sin cargo nuestro.",
    totalHint: "el armado del link",
    benefit:
      "Fama publica y baja las noches sin pedirnos un cambio. El pedido llega a WhatsApp escrito y el cliente pega el comprobante. Sirve para vender ya, sin esperar la boleta.",
  },
  {
    id: "boleteria",
    title: "La boleta",
    time: "2–3 semanas",
    piece: 1_000_000,
    setup: 2_500_000,
    recommended: true,
    description:
      "Encaja el link. La gente paga el cover por etapas, con pasarela integrada, y le llega un QR. En puerta se marcan entradas y salidas. Eso se ve y se gestiona desde el admin. La mesa sigue por chat.",
    includes: [
      "Todo lo del link de la noche",
      "Cover por etapas (preventa / segunda / taquilla)",
      "Pago en el celular con pasarela integrada. Recaudo a Fama. Tú eliges PSE, Nequi, tarjeta, Bre-B…",
      "QR por WhatsApp, con conteo de entradas y salidas",
      "Admin de puerta: marcar entrada/salida, quién está adentro, anular",
      "Cortesías / lista de quién compró",
    ],
    notIncludes: [
      "Sistema de mesas y base de quienes ya vinieron (la pieza de abajo)",
    ],
    feeNow:
      "A los 60 días: $250.000 al mes. Quien entra paga el cover. La mesa sigue por chat.",
    totalHint: "incluye el link",
    benefit:
      "El cover se cobra en el celular, con pasarela (PSE, Nequi, tarjeta…). Cada persona recibe un QR. En puerta se cuenta quién entra y quién sale, desde el admin. El dinero llega a la cuenta de Fama.",
  },
  {
    id: "puerta",
    title: "Mesas y clientes",
    time: "4–5 semanas",
    piece: 1_500_000,
    setup: 4_000_000,
    description:
      "Encaja la boleta. Mesas, quién ya vino, y la barra ve qué está pagado. Fama opera la noche con su gente, no con un Excel.",
    includes: [
      "Todo lo de la boleta",
      "Sistema de mesas (apartar mesa y botella)",
      "Base de clientes: quién vino, a qué noche, a qué mesa",
      "La barra ve mesa + botella pagada",
    ],
    notIncludes: [],
    feeNow:
      "A los 60 días: $350.000 al mes. Quien entra paga el cover.",
    totalHint: "incluye el link y la boleta",
    benefit:
      "Apartas mesa y botella en el mismo sistema. Sabes quién ya vino. La barra ve qué mesa está pagada. La noche no se opera desde un Excel.",
  },
] as const;

export type LevelId = (typeof LEVELS)[number]["id"];

export type CheckoutId =
  | "pse"
  | "nequi"
  | "tarjeta"
  | "breb"
  | "bancolombia";

export const CHECKOUT: Array<{
  id: CheckoutId;
  title: string;
  hint: string;
}> = [
  { id: "pse", title: "PSE", hint: "Los 23 bancos" },
  { id: "nequi", title: "Nequi", hint: "En el checkout, no al número" },
  { id: "tarjeta", title: "Tarjeta", hint: "Visa, Mastercard" },
  { id: "breb", title: "Bre-B", hint: "QR o llave. $0 típico" },
  {
    id: "bancolombia",
    title: "Botón Bancolombia",
    hint: "Si Fama tiene cuenta",
  },
];

export type PayId =
  | "breb"
  | "transfer"
  | "nequi"
  | "wompi"
  | "bold"
  | "mercadopago";

export const PAYMENTS: Array<{
  id: PayId;
  title: string;
  description: string;
  feeLabel: string;
  extraOn: (amount: number) => number;
  goodFor: string;
  needsAccount?: string;
}> = [
  {
    id: "breb",
    title: "Bre-B / QR Bancolombia",
    description:
      "La gente paga con el QR o la llave. Casi no hay comisión para quien recibe.",
    feeLabel: "$0 típico",
    extraOn: () => 0,
    goodFor: "Cover de $20k. No encarece la preventa.",
  },
  {
    id: "transfer",
    title: "Transferencia Bancolombia",
    description:
      "Consignan a la cuenta de Fama. Se puede pedir comprobante o confirmar a mano.",
    feeLabel: "$0",
    extraOn: () => 0,
    goodFor: "Quien ya te paga así hoy.",
  },
  {
    id: "nequi",
    title: "Nequi (número o llave)",
    description:
      "Pagan al Nequi de Fama. Cero pasarela. Hay que amarrarlo a la lista.",
    feeLabel: "$0",
    extraOn: () => 0,
    goodFor: "Manizales de noche. El camino más natural.",
  },
  {
    id: "wompi",
    title: "Wompi (Bancolombia)",
    description:
      "Tarjeta, PSE de los 23 bancos, Nequi y botón Bancolombia en un solo checkout.",
    feeLabel: "2,65% + $700 + IVA",
    extraOn: wompiOn,
    goodFor: "Botella y quien quiere tarjeta o PSE.",
    needsAccount: "Cuenta Bancolombia de Fama",
  },
  {
    id: "bold",
    title: "Bold",
    description:
      "Nequi 1,50% · PSE 1,30% · tarjeta ~2,99%. No exige cuenta Bancolombia.",
    feeLabel: "Desde 1,30% (PSE)",
    extraOn: (amount) => Math.round(amount * 0.015),
    goodFor: "Si el público paga más por Nequi y no hay cuenta Bancolombia.",
  },
  {
    id: "mercadopago",
    title: "Mercado Pago",
    description:
      "Tarjeta ~3,29% + $800. Útil si ya tienen MP; no es el más barato aquí.",
    feeLabel: "3,29% + $800",
    extraOn: (amount) => Math.round(amount * 0.0329 + 800),
    goodFor: "Respaldo. No lo pondríamos de primero.",
  },
];

export const STAGES = [
  { value: 20000, label: "Preventa", hint: "Noche de casa" },
  { value: 40000, label: "$40.000", hint: "Fecha media" },
  { value: 50000, label: "$50.000", hint: "Evento" },
  { value: 60000, label: "Taquilla", hint: "Última etapa" },
] as const;

export const BOTTLES = [
  { value: 90000, label: "Media Sello Rojo" },
  { value: 160000, label: "Sello Rojo" },
  { value: 180000, label: "Promedio mesa" },
  { value: 310000, label: "Buchanan’s 12" },
  { value: 325000, label: "Old Parr 12" },
  { value: 410000, label: "1800" },
] as const;

export type ModelId = "mensualidad";

export const MODELS: Array<{
  id: ModelId;
  title: string;
  subtitle: string;
}> = [
  {
    id: "mensualidad",
    title: "Armado + mensual",
    subtitle:
      "El armado se paga una vez. A los 60 días, una cuota fija al mes según la pieza: $150.000 el link, $250.000 la boleta, $350.000 mesas. Quien entra paga el cover, sin cargo nuestro.",
  },
];

export type ProposalState = {
  today: TodayId[];
  wants: WantId[];
  level: LevelId;
  payments: PayId[];
  checkout: CheckoutId[];
  cover: number;
  covers: number;
  bottles: number;
  bottlePrice: number;
  nights: number;
  model: ModelId;
};

export const DEFAULT_STATE: ProposalState = {
  today: ["ig_dm", "nequi_mano", "etapas_flyer"],
  wants: ["boleta", "etapas"],
  level: "boleteria",
  payments: ["breb", "nequi", "wompi"],
  checkout: ["pse", "nequi", "tarjeta"],
  cover: 20000,
  covers: 100,
  bottles: 8,
  bottlePrice: 180000,
  nights: 2,
  model: "mensualidad",
};

export function setupFor(level: LevelId) {
  const found = LEVELS.find((l) => l.id === level);
  return found?.setup ?? 2_500_000;
}

export function monthlyFor(level: LevelId) {
  if (level === "pagina") return 150_000;
  if (level === "boleteria") return 250_000;
  return 350_000;
}

export function retainerFor(level: LevelId) {
  return monthlyFor(level);
}

export function quote(state: ProposalState) {
  const doorNight = state.covers * state.cover;
  const barNight = state.bottles * state.bottlePrice;
  const doorMonth = doorNight * state.nights;
  const barMonth = barNight * state.nights;
  const isLink = state.level === "pagina";

  const faCover = 0;
  const faBar = 0;
  const faNight = faCover + faBar;
  const monthly = monthlyFor(state.level);
  const faMonth = faNight * state.nights + monthly;
  const setup = setupFor(state.level);
  const buyerPays = state.cover;

  const cheapestPay = state.payments
    .map((id) => PAYMENTS.find((p) => p.id === id))
    .filter(Boolean)
    .reduce(
      (min, p) => Math.min(min, p!.extraOn(state.cover)),
      Number.POSITIVE_INFINITY,
    );
  const payExtra = Number.isFinite(cheapestPay) ? cheapestPay : 0;

  return {
    doorNight,
    barNight,
    doorMonth,
    barMonth,
    faCover,
    faBar,
    faNight,
    faMonth,
    setup,
    monthly,
    buyerPays,
    buyerFee: buyerPays - state.cover,
    payExtra,
    tuboleta: Math.round(state.cover * 0.125),
    eventbrite: eventbriteOn(state.cover),
    wompi: wompiOn(state.cover),
    isLink,
  };
}

export function levelFromWants(wants: WantId[]): LevelId {
  if (wants.some((w) => ["mesa_botella", "clientes"].includes(w))) {
    return "puerta";
  }
  if (wants.some((w) => ["boleta", "etapas", "lista", "puerta"].includes(w))) {
    return "boleteria";
  }
  return "pagina";
}
