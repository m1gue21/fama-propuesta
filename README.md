# Propuesta interactiva — Aparta tu noche (Fama MZL)

Página para que Daniel arme **Aparta tu noche** (el link, la boleta o la puerta) y nos mande el resumen por WhatsApp.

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

WhatsApp abre el enlace en el celular: la página es mobile-first. El botón final arma un mensaje con el tamaño, el armado (una vez) y el mensual.

## Qué puede elegir él

- Cómo venden hoy
- Qué necesita (carrito → WhatsApp, boleta, etapas, QR, mesa/botella)
- Hasta dónde: el link de la noche · la boleta · mesas y clientes
- Cómo nos pagan: armado una vez + mensual a los 60 días ($150k / $250k / $350k). Quien entra paga el cover, sin cargo nuestro.

Textos y precios: `docs/PROPUESTA-DANIEL.md` y `lib/offer.ts`.
