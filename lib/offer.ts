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
  { id: "canal", label: "El canal" },
  { id: "cobros", label: "Cómo pagan" },
  { id: "noche", label: "Tu noche" },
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
    id: "boleta",
    title: "Vender la entrada en el celular",
    description: "Link de Instagram → paga → QR. Sin perseguir el chat.",
    implies: "Boleta virtual",
  },
  {
    id: "etapas",
    title: "Etapas que suben solas",
    description: "$20k, $40k, $50k, $60k. Por fecha o por cupo, no por flyer.",
    implies: "Boleta virtual",
  },
  {
    id: "puerta",
    title: "QR en puerta",
    description: "Se escanea una vez. Se acabó la discusión de “yo pagué”.",
    implies: "Boleta virtual",
  },
  {
    id: "mesa_botella",
    title: "Apartar mesa y botella",
    description: "En la misma compra del cover. Sello Rojo, Buchanan’s, 1800.",
    implies: "Boleta virtual",
  },
  {
    id: "lista",
    title: "Quedarme con la lista",
    description: "Quién vino, quién no. Para la próxima noche.",
    implies: "Boleta virtual",
  },
  {
    id: "carta",
    title: "Carta digital propia",
    description: "Sale el PDF de UQR. Combos: botella = cover incluido.",
    implies: "Toda la casa",
  },
  {
    id: "marcas",
    title: "MiniTK / MotoFest más adelante",
    description: "La puerta queda abierta. Hoy no se cotiza.",
    implies: "Después",
  },
] as const;

export type WantId = (typeof WANTS)[number]["id"];
export type TodayId = (typeof TODAY_OPTIONS)[number]["id"];

export const LEVELS = [
  {
    id: "pagina",
    title: "Página de la noche",
    time: "1–2 semanas",
    description:
      "Landing para Fama se levanta o la próxima fecha. WhatsApp y Nequi. El link ya vende. Todavía no es boleta.",
  },
  {
    id: "boleteria",
    title: "Boleta virtual",
    time: "3–5 semanas",
    recommended: true,
    description:
      "Etapas, pago, QR, puerta, mesa y botella. El recaudo es de Fama. Esto es lo que pediste.",
  },
  {
    id: "casa_completa",
    title: "Toda la casa",
    time: "+3–4 semanas",
    description:
      "Calendario, quienes ya vinieron, carta digital, combos. Cuando Fama opera de nuevo.",
  },
] as const;

export type LevelId = (typeof LEVELS)[number]["id"];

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

export type ModelId = "dos_tiempos" | "por_entrada" | "mensualidad";

export const MODELS: Array<{
  id: ModelId;
  title: string;
  subtitle: string;
  recommended?: boolean;
}> = [
  {
    id: "dos_tiempos",
    title: "Dos tiempos",
    subtitle:
      "Empieza cobrando por entrada. Pasa a mensualidad a los 60–90 días o al tercer evento.",
    recommended: true,
  },
  {
    id: "por_entrada",
    title: "Por entrada",
    subtitle: "$1.500 por cover + 4% botella. Casi nada adelante.",
  },
  {
    id: "mensualidad",
    title: "Con mensualidad",
    subtitle:
      "Armado más completo, mensual y 3%. Crece en fechas de $50–60k.",
  },
];

export function chargesPerTicket(model: ModelId) {
  return model === "por_entrada" || model === "dos_tiempos";
}

export type ProposalState = {
  today: TodayId[];
  wants: WantId[];
  level: LevelId;
  payments: PayId[];
  cover: number;
  covers: number;
  bottles: number;
  bottlePrice: number;
  nights: number;
  model: ModelId;
};

export const DEFAULT_STATE: ProposalState = {
  today: ["ig_dm", "nequi_mano", "etapas_flyer"],
  wants: ["boleta", "etapas", "puerta", "mesa_botella"],
  level: "boleteria",
  payments: ["breb", "nequi", "wompi"],
  cover: 20000,
  covers: 100,
  bottles: 8,
  bottlePrice: 180000,
  nights: 2,
  model: "dos_tiempos",
};

export function setupFor(level: LevelId, model: ModelId) {
  const perTicket = chargesPerTicket(model);
  if (level === "pagina") return perTicket ? 280_000 : 1_200_000;
  if (level === "boleteria") return perTicket ? 1_200_000 : 4_500_000;
  return 8_000_000;
}

export function monthlyFor(level: LevelId, model: ModelId) {
  if (chargesPerTicket(model)) return 0;
  if (level === "pagina") return 150_000;
  if (level === "boleteria") return 450_000;
  return 800_000;
}

export function quote(state: ProposalState) {
  const doorNight = state.covers * state.cover;
  const barNight = state.bottles * state.bottlePrice;
  const doorMonth = doorNight * state.nights;
  const barMonth = barNight * state.nights;
  const perTicket = chargesPerTicket(state.model);
  const casaPct = state.level === "casa_completa" ? 0.02 : 0.03;

  const faCover = perTicket
    ? state.covers * 1500
    : Math.round(doorNight * casaPct);
  const faBar = perTicket
    ? Math.round(barNight * 0.04)
    : Math.round(barNight * casaPct);
  const faNight = faCover + faBar;
  const monthly = monthlyFor(state.level, state.model);
  const faMonth = faNight * state.nights + monthly;
  const setup = setupFor(state.level, state.model);

  const buyerPays = perTicket
    ? state.cover + 1500
    : state.cover + Math.round(state.cover * 0.03);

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
    perTicket,
  };
}

export function levelFromWants(wants: WantId[]): LevelId {
  if (wants.includes("carta")) return "casa_completa";
  if (
    wants.some((w) =>
      ["boleta", "etapas", "puerta", "mesa_botella", "lista"].includes(w),
    )
  ) {
    return "boleteria";
  }
  return "pagina";
}
