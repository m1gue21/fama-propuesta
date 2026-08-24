# Plan técnico — Canal Fama (interno FreeAgents)

No se le entrega a Daniel tal cual. La propuesta comercial está en [`PROPUESTA-DANIEL.md`](PROPUESTA-DANIEL.md). El canvas de reunión replica fees y simulador.

**Estado:** oferta, no build. El workspace no tiene producto todavía.

---

## Hipótesis (marcarlas en la reunión)

| # | Supuesto | Estado |
| --- | --- | --- |
| 1 | Cover **$20k / $40k / $50k / $60k** según evento y etapa | Hecho de Instagram (ago 2026). Mix de noches vs eventos = preguntar. Cómo cortan etapas (fecha vs cupo) = preguntar. |
| 2 | Venta actual = Instagram + DM + Nequi | Hipótesis. Preguntar. |
| 3 | Aforo noche típica 100–150 | Hipótesis. No tenemos conteo. |
| 4 | 8–15 mesas pueden apartar botella | Hipótesis. Precios de botella sí son de carta. |
| 5 | WhatsApp > email para entregar QR | Hipótesis local (Manizales / nightlife). |
| 6 | Cuenta Bancolombia disponible para Wompi | Sin confirmar. Bold entra si no hay cuenta o el público paga más por Nequi. |
| 7 | El cover de discoteca no es espectáculo PULEP | Validar si hay show con boleta distinta (Vilma Palma ≠ cover). |
| 8 | Local cerrado o a media marcha post 10 ago 2026 | Hecho periodístico; estado operativo de hoy = preguntar. |

Precios de carta (hecho): Buchanan’s 12 $310.000 / media $205.000 · Old Parr $325.000 / $180.000 · 1800 $410.000 · Sello Rojo $160.000 / $90.000 · cócteles $25.000–$40.000. Fuente: [PDF UQR](https://uqrmecdn.s3.us-east-2.amazonaws.com/u/260812/1142776-338451592d56f34b6cd2575d394c7ee45f079b8.pdf).

---

## Hasta dónde llega cada canal

### Página de la noche (puente, 1–2 semanas, 1 persona)

- Una página: próxima noche o “Fama se levanta”.
- CTA WhatsApp y/o Nequi / Bre-B / link de pago.
- Formulario corto → lista (Airtable / Sheet / admin mínimo).
- Mobile-first, pixel Meta, link para Instagram.
- **No** QR de acceso, **no** cupo real, **no** anti-reuso.

### Boleta virtual (firmar esto, 3–5 semanas si la página ya existe)

Entra:

- Evento con **etapas de precio** (preventa / 2ª tanda / taquilla): cada una con precio, cupo y/o fecha de corte. El admin avanza la etapa; el flyer de IG deja de ser la fuente de verdad.
- Tipos en paralelo: general, VIP, mesa. Una persona compra la etapa vigente + el tipo.
- Checkout con add-on de **1–3 SKU de botella** + flag “reserva mesa”. No mapa de mesas.
- Pasarela Wompi o Bold. Recaudo a cuenta de Fama. FreeAgents no es intermediario de dinero.
- QR firmado, un uso, estados `emitida | usada | anulada`.
- Entrega WhatsApp (plantilla) + email respaldo.
- PWA de puerta (scan, beep, no-wifi degradado con 4G).
- Vista barra: mesa + botella pagada (lista, no POS).
- Cortesías / guest list.
- Admin: crear evento, etapas (precio + cupo o fecha), tipos, corte de venta, export CSV.

No entra (decirlo en la propuesta; no negociarlo callado):

- App nativa.
- Marketplace de reventa.
- Mapa interactivo de mesas.
- Comandas de cocina / POS / inventario de barra.
- Facturación electrónica DIAN.
- Trámite PULEP.
- Multi-marca (MiniTK, MotoFest).
- Carta digital completa (eso es toda la casa).

### Toda la casa (+3–4 semanas después de la boleta virtual estable)

Calendario, CRM asistentes, códigos promotor, early bird, WhatsApp pre/post, dashboard (ocupación, no-show, mix cover vs barra), carta digital que reemplace UQR, combo “botella incluye cover”.

### El resto de las marcas (MiniTK, MotoFest)

Fuera de estimación. Multi-marca. No cotizar horas.

---

## Por qué el fee es mixto (y por qué $1.500 no escala con la etapa)

Wompi `2,65% + $700 + IVA` y Eventbrite (fijo en USD) duelen distinto en cada peldaño:

| Cover (etapa) | Wompi | Por entrada (+$1.500) | Ese $1.500 en % | TuBoleta 12,5% | Eventbrite est. |
| --- | --- | --- | --- | --- | --- |
| $20.000 preventa | ~$1.460 (7,3%) | $21.500 | 7,5% | +$2.500 | ~+$8.000 |
| $40.000 | ~$1.900 (4,8%) | $41.500 | 3,8% | +$5.000 | ~+$9.000 |
| $50.000 | ~$2.160 (4,3%) | $51.500 | 3,0% | +$6.250 | ~+$9.500 |
| $60.000 última | ~$2.410 (4,0%) | $61.500 | 2,5% | +$7.500 | ~+$10.000 |

Implicaciones:

- $2.500 fijos en preventa = 12,5%. Sigue descartado.
- **$1.500** es el techo que no mata la etapa de $20k. En $50–60k es barato para el comprador y **nosotros dejamos plata** (3% de $60k = $1.800). Por eso **dos tiempos** empuja a **mensualidad** cuando hay fechas caras.
- **Por entrada** no crece con la etapa: 200 covers = $300k/mes igual si fueron preventas o taquilla. Las fechas de $60k le suben la puerta a Daniel, no el fee nuestro.
- Botella $310k: Wompi ≈ $9.900 (3,2%). Fee **4%** por entrada, **3% / 2%** con mensualidad.
- Nequi / Bre-B en cover: **$0 pasarela**. Siempre. Tarjeta para quien la pida y para botella.

Si Daniel rechaza botella en la boleta virtual y el mes es casi todo $20k, no aceptar **solo por entrada**. Si el mes tiene 1–2 fechas de $50–60k, por entrada sigue flaco (el $1.500 no escala) — el volumen o la mensualidad son los que cubren.

---

## Stack sugerido

Un solo repo en este workspace.

| Capa | Elección | Por qué |
| --- | --- | --- |
| Web | Next.js (App Router) | Landing + admin + PWA puerta en un deploy |
| DB | Postgres | Pedidos, QR, eventos; barato de hospedar |
| Pagos | Wompi (cuenta Fama) | Bancolombia, PSE, Nequi. Bold si no hay cuenta o el mix es Nequi |
| QR | Token firmado (HMAC o JWT corto) + id en DB | No adivinable; estado en servidor gana |
| WhatsApp | Meta Cloud o Evolution + plantilla aprobada | Entrega real en CO; email es fallback |
| Hosting | Vercel + Postgres gestionado (Neon / Supabase) | Tiempo de setup |
| Dominio | el que tenga Fama; si no, `famamzl.com` | Confirmar |

```mermaid
flowchart LR
  ig[Instagram]
  web[Pagina evento]
  pay[Wompi o Bold]
  db[(Postgres)]
  wa[WhatsApp QR]
  door[PWA puerta]
  bar[Lista barra]
  ig --> web --> pay --> db
  db --> wa
  db --> door
  db --> bar
```

Reglas de cobro:

- Webhook de pasarela es la fuente de “pagó”. No emitir QR en el redirect del browser.
- Idempotencia por `transaction_id`.
- Cover puede liquidarse por transferencia (página de la noche / a mano) o pasarela.
- Botella: preferir pasarela (monto alto).

---

## Legal / operación (no implementar a ciegas)

- **18+** en checkout y en puerta. Fama es discoteca.
- Política de cancelación / reembolso visible. SIC: si el evento no ocurre, devolver lo pagado (incluye cargos).
- Habeas data: aviso corto, fin (acceso al evento), no vender la lista.
- **PULEP** solo si el producto es espectáculo público de artes escénicas, no el cover de una noche. Un show tipo Vilma Palma se trata aparte.
- Términos: una entrada = una persona; QR personal; no reembolso por no-show salvo que Fama lo defina.
- FreeAgents no recauda. El comercio es Fama. Contrato: obra + fee, no sociedad de taquilla.
- IVA de la comisión Wompi lo asume el comercio según su plan; no mezclarlo con el fee nuestro.

---

## Esfuerzo (1 dev, calendario, no “horas mágicas”)

| Bloque | Semanas | Notas |
| --- | --- | --- |
| Página de la noche + lista | 1–2 | Incluye copy con voz de carta |
| Boleta: pagos + QR + webhook | 1,5–2 | El riesgo está en Wompi + WhatsApp templates |
| Boleta: admin + puerta | 1–1,5 | Scan en 4G, no offline-first perfecto |
| Boleta: etapas de precio | 0,5 | Corte por fecha o cupo; no solo “tipos” |
| Boleta: mesa/botella | 0,5 | SKUs fijos, no carta completa |
| Buffer QA con fecha real | 0,5 | Piloto = una noche |
| **Boleta virtual, total** | **3–5** | Si la página ya está, hacia 3 |
| Toda la casa | +3–4 | Después de 2–3 noches vendidas |

Riesgos que retrasan: cuenta Wompi no verificada, plantilla WhatsApp rechazada, Daniel sin fotos/lineup, puerta sin un celular dedicado.

---

## Precios internos (no leer en voz alta)

Alineados a `productos.md` FreeAgents (landing desde $280k, software desde $5M, retainer $160k–$650k) pero re-empaquetados.

**Dos tiempos (recomendación):**

1. Ahora: página de la noche $0–$280k + boleta virtual **por entrada** ($800k–$1.5M + $1.500/cover + 4% botella).
2. Día 60–90 o tercer evento: **mensualidad** ($450k/mes + 3%).
3. MiniTK / MotoFest no se cotiza.

Si Daniel rechaza botella en la boleta virtual y el mes es casi todo preventa de $20k con <200 covers, **no aceptar solo por entrada**. O mensualidad o no build. Fechas de $50–60k no salvan el cobro por entrada: el $1.500 es plano.

Costo nuestro de infra de la boleta virtual: decenas de dólares/mes (Vercel + DB + WhatsApp). El costo es tiempo de build y soporte de noches.

---

## Guion de reunión (operativo)

1. Empatía, no pitch.
2. Preguntas de [`PROPUESTA-DANIEL.md`](PROPUESTA-DANIEL.md) — rango $20–60k y etapas ya vistos en IG; falta cómo cortan etapas, mix del mes y fecha.
3. Canvas: qué canal se arma → fees en $20k **y** $60k → simulador con etapa (presets 20/40/50/60).
4. Ofrecer dos tiempos. Cerrar **una fecha**.
5. No cerrar MiniTK / MotoFest.

Archivos de oferta:

- Comercial: [`docs/PROPUESTA-DANIEL.md`](PROPUESTA-DANIEL.md)
- Este doc
- Canvas de reunión junto al chat
