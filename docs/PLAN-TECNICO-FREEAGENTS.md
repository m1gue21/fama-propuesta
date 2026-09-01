# Plan técnico — Aparta tu noche (interno FreeAgents)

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

## Hasta dónde llega cada tamaño (Aparta tu noche)

### El link de la noche ($1.5M, 1 semana, 1 persona)

- Página de la fecha, cara de Fama. **Admin: Fama crea, edita, oculta y borra fechas.** No es un ticket a FreeAgents por cada flyer.
- Carrito: tipo/etapa, cantidad, cómo paga (Nequi, transferencia, puerta).
- CTA abre `wa.me` con el pedido preescrito. El cliente adjunta el comprobante en el chat. **No** Cloud API, **no** plantillas Meta.
- Lista simple de pedidos (Sheet / admin mínimo) para que Fama marque “recibí pantallazo”.
- Mobile-first, pixel Meta, link para Instagram.
- **No** cobro automático, **no** QR de un uso.

El `wa.me` no puede ir con la foto pegada: el texto sí. El pantallazo lo adjunta el cliente, igual que hoy, pero el pedido ya no se arma a mano en el chat.

### La boleta (firmar esto, pieza $1M · llevas $2.5M, 2–3 semanas)

Entra:

- Evento con **etapas de precio** (preventa / 2ª tanda / taquilla): cada una con precio, cupo y/o fecha de corte. El admin avanza la etapa; el flyer de IG deja de ser la fuente de verdad.
- Tipos en paralelo: general, VIP. Una persona compra la etapa vigente + el tipo.
- Pasarela Wompi o Bold. Recaudo a cuenta de Fama. En el armado se elige qué prender: PSE, Nequi, tarjeta, Bre-B, botón Bancolombia. FreeAgents no es intermediario de dinero.
- QR firmado, válido toda la noche. Conteo de **entradas y salidas** (no se quema al primer scan).
- Admin de puerta: marcar in/out, quién está adentro, anular. Se opera desde el celular de Fama.
- Entrega WhatsApp (plantilla) + email respaldo.
- Cortesías / guest list.
- Admin: crear evento, etapas (precio + cupo o fecha), tipos, corte de venta, export CSV.

Mesas y base de clientes van en la pieza de abajo.

### Mesas y clientes (pieza $1.5M · llevas $4M, 4–5 semanas)

Encaja la boleta.

- Sistema de mesas: asignar / apartar mesa + 1–3 SKU de botella. Lista, no mapa interactivo ni POS.
- Base de clientes: quién compró, quién entró, a qué noche, a qué mesa.
- Vista barra: mesa + botella pagada.

### El resto de las marcas (MiniTK, MotoFest)

Fuera de estimación. Multi-marca. No cotizar horas.

---

## Por qué no hay cargo por cover (y por qué el mensual sí cubre)

Wompi `2,65% + $700 + IVA` y Eventbrite (fijo en USD) duelen distinto en cada peldaño. Nosotros **no le sumamos nada al cover**: quien entra paga lo que dice el flyer. La casa paga una cuota fija.

| Cover (etapa) | Wompi | Quien entra (Fama) | TuBoleta 12,5% | Eventbrite est. |
| --- | --- | --- | --- | --- |
| $20.000 preventa | ~$1.460 (7,3%) | $20.000 | +$2.500 | ~+$8.000 |
| $40.000 | ~$1.900 (4,8%) | $40.000 | +$5.000 | ~+$9.000 |
| $50.000 | ~$2.160 (4,3%) | $50.000 | +$6.250 | ~+$9.500 |
| $60.000 última | ~$2.410 (4,0%) | $60.000 | +$7.500 | ~+$10.000 |

Implicaciones:

- $2.500 fijos en preventa = 12,5%. Sigue descartado.
- Un cargo nuestro por persona mataba la preventa de $20k y no escalaba en $50–60k. Lo sacamos: el mensual es el único cobro de operación.
- Mensuales: **$150.000** el link, **$250.000** la boleta, **$350.000** mesas. Sin % sobre botella: el mensual lo cubre.
- 200 covers/mes a $1.500 habrían sido $300k. La boleta a $250k es un descuento vs ese modelo; mesas a $350k cubre soporte sin % de botella. El link a $150k está un poco bajo el piso FA de $160k: se sostiene como puerta de entrada, no como pieza aislada de largo plazo.
- Nequi / Bre-B en cover: **$0 pasarela**. Siempre. Tarjeta para quien la pida y para botella.

Si Daniel rechaza botella en mesas y el mes es casi todo $20k con <2 noches, el mensual de $250k (boleta) o $350k (mesas) cubre el soporte. No volver a un cobro por entrada.

---

## Stack sugerido

Un solo repo en este workspace.

| Capa | Elección | Por qué |
| --- | --- | --- |
| Web | Next.js (App Router) | Landing + admin + PWA puerta en un deploy |
| DB | Postgres | Pedidos, QR, eventos; barato de hospedar |
| Pagos | Wompi (cuenta Fama) | Bancolombia, PSE, Nequi. Bold si no hay cuenta o el mix es Nequi |
| QR | Token firmado (HMAC o JWT corto) + id en DB | No adivinable; estado en servidor gana |
| WhatsApp (el link) | `wa.me` + texto del carrito | Sin API. El cliente adjunta el pantallazo |
| WhatsApp (la boleta) | Meta Cloud o Evolution + plantilla | Solo al entregar QR. No entra en el link |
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
| El link: admin + carrito + wa.me | 1 | Fama carga fechas. Pedido escrito; comprobante lo pega el cliente |
| Boleta: pagos + QR + webhook | 1 | El riesgo está en Wompi + WhatsApp templates |
| Boleta: admin + puerta (in/out) | 0,5–1 | Conteo de entradas y salidas desde el admin |
| Boleta: etapas de precio | 0,5 | Corte por fecha o cupo; no solo “tipos” |
| **La boleta, total** | **2–3 semanas** | Encaja el link; llevas $2.5M |
| Mesas + botella | 0,5–1 | SKUs fijos |
| Base de clientes | 0,5 | Quién vino, a qué noche |
| Barra / pulido | 0,5 | Mesa + botella pagada |
| **Mesas y clientes, extra** | **4–5 semanas en total** | Encaja la boleta; llevas $4M |

Riesgos que retrasan: cuenta Wompi no verificada, plantilla WhatsApp rechazada, Daniel sin fotos/lineup, puerta sin un celular dedicado.

---

## Precios internos (no leer en voz alta)

Alineados a `productos.md` FreeAgents (software desde $5M, retainer $160k–$650k), re-empaquetados para que el armado sea **un solo número** por tamaño.

| Tamaño | Esta pieza | Llevas | Operación |
| --- | --- | --- | --- |
| El link de la noche | $1.500.000 | $1.500.000 | $150.000 al mes a los 60 días. Sin cargo por persona |
| La boleta | $1.000.000 | $2.500.000 | $250.000 al mes a los 60 días |
| Mesas y clientes | $1.500.000 | $4.000.000 | $350.000 al mes a los 60 días |

No hay paquete de $5M. MiniTK / MotoFest no se cotiza.

No hay cobro por cover ni % de botella. El mensual cubre soporte. El link a $150k queda bajo el piso FA de $160k: se acepta como pieza de entrada.

Costo nuestro de infra de la boleta: decenas de dólares/mes (Vercel + DB + WhatsApp). El costo es tiempo de build y soporte de noches.

---

## Guion de reunión (operativo)

1. Empatía, no pitch.
2. Preguntas de [`PROPUESTA-DANIEL.md`](PROPUESTA-DANIEL.md) — rango $20–60k y etapas ya vistos en IG; falta cómo cortan etapas, mix del mes y fecha.
3. Configurador: qué tamaño se arma → mensual + pasarela en $20k **y** $60k → simulador con etapa (presets 20/40/50/60).
4. Un camino: armado una vez + mensual fijo. Cerrar **una fecha**.
5. No cerrar MiniTK / MotoFest.

Archivos de oferta:

- Comercial: [`docs/PROPUESTA-DANIEL.md`](PROPUESTA-DANIEL.md)
- Este doc
- Canvas de reunión junto al chat
