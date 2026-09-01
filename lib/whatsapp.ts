import {
  CHECKOUT,
  LEVELS,
  TODAY_OPTIONS,
  WANTS,
  cop,
  quote,
  retainerFor,
  type ProposalState,
} from "@/lib/offer";

export const FA_WHATSAPP =
  process.env.NEXT_PUBLIC_FA_WHATSAPP ?? "573004940576";

export function buildWhatsAppText(state: ProposalState) {
  const q = quote(state);
  const level = LEVELS.find((l) => l.id === state.level)?.title;
  const today = state.today
    .map((id) => TODAY_OPTIONS.find((o) => o.id === id)?.title)
    .filter(Boolean)
    .join(", ");
  const wants = state.wants
    .map((id) => WANTS.find((o) => o.id === id)?.title)
    .filter(Boolean)
    .join(", ");
  const checkout = state.checkout
    .map((id) => CHECKOUT.find((m) => m.id === id)?.title)
    .filter(Boolean)
    .join(", ");

  return [
    "Hola FreeAgents — armé Aparta tu noche para Fama MZL.",
    "",
    `Tamaño: ${level}`,
    `Armado (una vez): ${cop(q.setup)}`,
    `Mensual (a los 60 días): ${cop(retainerFor(state.level))}`,
    "Quien entra paga el cover, sin cargo nuestro.",
    "",
    `Hoy: ${today || "—"}`,
    `Quiere: ${wants || "—"}`,
    ...(state.level !== "pagina"
      ? [`Pasarela: ${checkout || "por definir (PSE, Nequi, tarjeta…)"}`]
      : []),
    "",
    "Quiero hablar de un piloto para una fecha.",
  ].join("\n");
}

export function whatsappHref(state: ProposalState) {
  const text = encodeURIComponent(buildWhatsAppText(state));
  return `https://wa.me/${FA_WHATSAPP}?text=${text}`;
}
