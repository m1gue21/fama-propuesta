# Propuesta interactiva — Fama MZL

Página para que Daniel arme el canal de Fama (entradas por etapas, mesa/botella, cobros) y nos mande el resumen por WhatsApp.

No es el catálogo genérico de FreeAgents. Está anclada a la oferta de Fama: cover $20k–$60k, carta real, TuBoleta vs Bre-B/Wompi/Bold.

## Local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Vercel (gratis)

1. Sube este repo (o la carpeta) a GitHub.
2. Importa el proyecto en [vercel.com](https://vercel.com) — framework Next.js, raíz del repo.
3. Variable opcional: `NEXT_PUBLIC_FA_WHATSAPP=573004940576` (número de FreeAgents, sin +).
4. Deploy. Copia la URL (`https://….vercel.app`).
5. Mándala por WhatsApp a Daniel.

WhatsApp abre el enlace en el celular: la página es mobile-first. El botón final arma un mensaje con el nivel, los cobros, la noche de ejemplo y el fee.

## Qué puede elegir él

- Cómo venden hoy
- Qué necesita (boleta, etapas, QR, mesa/botella, lista, carta, otras marcas)
- Hasta dónde: página de la noche · boleta virtual · toda la casa
- Cómo pagan: Bre-B, transferencia Bancolombia, Nequi, Wompi (PSE/tarjeta), Bold, Mercado Pago
- Números de una noche (etapa $20/40/50/60, covers, botellas de la carta)
- Cómo nos pagan: por entrada, con mensualidad, o dos tiempos (recomendado)

Textos y precios: `docs/PROPUESTA-DANIEL.md` y `lib/offer.ts`.
