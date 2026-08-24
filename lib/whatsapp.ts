import {
  BOTTLES,
  LEVELS,
  MODELS,
  PAYMENTS,
  TODAY_OPTIONS,
  WANTS,
  cop,
  quote,
  type ProposalState,
} from "@/lib/offer";

export const FA_WHATSAPP =
  process.env.NEXT_PUBLIC_FA_WHATSAPP ?? "573004940576";

export function buildWhatsAppText(state: ProposalState) {
  const q = quote(state);
  const level = LEVELS.find((l) => l.id === state.level)?.title;
  const model = MODELS.find((m) => m.id === state.model)?.title;
  const bottle = BOTTLES.find((b) => b.value === state.bottlePrice)?.label;
  const today = state.today
    .map((id) => TODAY_OPTIONS.find((o) => o.id === id)?.title)
    .filter(Boolean)
    .join(", ");
  const wants = state.wants
    .map((id) => WANTS.find((o) => o.id === id)?.title)
    .filter(Boolean)
    .join(", ");
  const pays = state.payments
    .map((id) => PAYMENTS.find((p) => p.id === id)?.title)
    .filter(Boolean)
    .join(", ");

  return [
    "Hola FreeAgents — armé la propuesta de Fama MZL.",
    "",
    `Canal: ${level}`,
    `Cómo nos pagan: ${model}`,
    `Setup estimado: ${cop(q.setup)}`,
    q.monthly ? `Mensual: ${cop(q.monthly)}` : "Mensual: $0 los primeros 60 días",
    "",
    `Hoy: ${today || "—"}`,
    `Quiere: ${wants || "—"}`,
    `Cobros: ${pays || "—"}`,
    "",
    `Noche de ejemplo: ${state.covers} covers × ${cop(state.cover)}`,
    `Mesas: ${state.bottles} × ${bottle ?? cop(state.bottlePrice)}`,
    `Noches/mes: ${state.nights}`,
    `Puerta esa noche: ${cop(q.doorNight)} · barra: ${cop(q.barNight)}`,
    `Fee FreeAgents esa noche: ${cop(q.faNight)}`,
    `Quien entra paga: ${cop(q.buyerPays)} (vs TuBoleta +${cop(q.tuboleta)})`,
    "",
    "Quiero hablar de un piloto para una fecha.",
  ].join("\n");
}

export function whatsappHref(state: ProposalState) {
  const text = encodeURIComponent(buildWhatsAppText(state));
  return `https://wa.me/${FA_WHATSAPP}?text=${text}`;
}
