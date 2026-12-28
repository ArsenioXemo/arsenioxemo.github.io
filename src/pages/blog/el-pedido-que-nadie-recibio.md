---
layout: ../../layouts/ArticleLayout.astro
title: "El pedido que nadie recibió"
category: "Arquitectura"
pubDate: "2026-12-03"
description: "Un reto de debugging: sigue 45 líneas de log para investigar un pedido confirmado que nunca llegó al almacén."
tags: ["Debugging", "Arquitectura", "Integración"]
cover: "/images/blog/el-pedido-que-nadie-recibio.webp"
linkedinPost: "https://www.linkedin.com/feed/update/urn:li:share:7534459167798038528"
challengeMode: true
coverAlt: "Un investigador con capucha estudia un mapa de despacho junto a un dado de veinte caras."
---

Cuando probé este caso, defendí una hipótesis que una línea del log ya ponía en duda. Te propongo que lo intentes sin mirar la solución: anota qué sabes, qué estás suponiendo y cómo comprobarías lo que te falta.

> Actualizado el 28 de diciembre de 2026. Se mantienen las 45 líneas originales, el caso y sus niveles; ampliamos la metodología, el laboratorio y las referencias.

## El caso

Una empresa de distribución integra su tienda en línea con un ERP y un sistema de almacén. A las 11:30, Operaciones reporta que un cliente recibió la confirmación de compra, pero el almacén no encuentra ninguna instrucción de despacho. El cliente hizo una sola compra. Comercial pide investigar antes de autorizar una corrección.

Todos los datos del ejercicio son ficticios. No corresponden a un cliente, ERP ni incidente real.

Imagina la llamada: Comercial quiere una explicación, Finanzas tiene una captura de pago y Operaciones no puede surtir el pedido. Cada área observa su propia versión del estado. La presión por corregir rápido puede terminar convirtiendo una incidencia de integración en un doble cargo, un despacho duplicado o una devolución improcedente.

Tu trabajo no es encontrar la primera línea roja: es construir una explicación que resista la evidencia y permita decidir qué hacer sin causar una segunda incidencia.

## Cómo jugar: sin IA, por el gusto de investigar

Reserva 30 minutos. Primero lee el caso y los anexos; después resuelve cada nivel y asigna a cada afirmación una etiqueta: **hecho**, **hipótesis** o **dato pendiente**. No consultes la solución ni el material de estudio hasta haber formulado tus propias respuestas.

<div id="erp-challenge-rules" class="challenge-panel">
<p><strong>Modo reto · activado al abrir la página</strong></p>
<p>Si intentas copiar el log desde este bloque, el navegador sustituirá la selección por un aviso del reto. No altera las líneas, no bloquea la selección ni otros textos. En el modo de estudio podrás copiar y descargar el original.</p>
<p>Es una barrera voluntaria, no una protección de seguridad: el caso es público, una captura o una herramienta externa podrían leerlo. No se detecta ni registra el uso de IA.</p>
<p id="erp-copy-status" role="status" aria-live="polite"></p>
<noscript><p>JavaScript está desactivado; el aviso de copia no está disponible. Puedes realizar el reto igualmente.</p></noscript>
</div>

## Evidencia: log completo

<div id="erp-challenge-log" role="region" aria-label="Log del reto, 45 líneas">

```text
01 11:30:00.001 | INFO | gateway | POST /api/v2/orders trace=T8801 req=R501
02 11:30:00.008 | INFO | auth | trace=T8801 token_valid=true
03 11:30:00.015 | INFO | orders | trace=T8801 customer=CL208
04 11:30:00.021 | INFO | orders | trace=T8801 order=ORD9001 items=3
05 11:30:00.030 | INFO | pricing | trace=T8801 total=8450.00 MXN
06 11:30:00.042 | INFO | inventory | trace=T8801 available=true
07 11:30:00.051 | WARN | cache | namespace=product_catalog hit_ratio=61%
08 11:30:00.064 | INFO | payment | trace=T8801 payment=P7001 status=CAPTURED
09 11:30:00.079 | INFO | database | trace=T8801 transaction=TX901 BEGIN
10 11:30:00.085 | INFO | database | trace=T8801 order=ORD9001 status=CONFIRMED
11 11:30:00.090 | INFO | database | trace=T8801 transaction=TX901 COMMIT
12 11:30:00.095 | INFO | orders | trace=T8801 event=EV301 type=ORDER_CONFIRMED
13 11:30:00.100 | INFO | broker | trace=T8801 event=EV301 topic=orders.confirmed ACK
14 11:30:00.105 | INFO | gateway | trace=T8801 req=R501 response=201
15 11:30:00.110 | INFO | notification | trace=T8801 event=EV301 received
16 11:30:00.115 | INFO | erp-adapter | trace=T8801 event=EV301 received
17 11:30:00.120 | INFO | notification | trace=T8801 email=CONFIRMATION sent
18 11:30:00.125 | INFO | erp-adapter | trace=T8801 order=ORD9001 attempt=1
19 11:30:00.130 | INFO | erp-adapter | trace=T8801 POST /erp/sales-orders
20 11:30:00.135 | INFO | erp | trace=T8801 external_ref=ORD9001 processing
21 11:30:00.210 | INFO | health | warehouse-service status=UP
22 11:30:00.310 | WARN | metrics | erp-adapter cpu=78% threshold=75%
23 11:30:00.480 | INFO | erp | trace=T8801 sales_order=SO4401 persisted
24 11:30:00.485 | INFO | erp | trace=T8801 response_status=201
25 11:30:02.131 | WARN | erp-adapter | trace=T8801 attempt=1 read_timeout
26 11:30:02.135 | INFO | erp-adapter | trace=T8801 event=EV301 retry_scheduled
27 11:30:03.001 | INFO | erp-adapter | trace=T8801 order=ORD9001 attempt=2
28 11:30:03.006 | INFO | erp-adapter | trace=T8801 POST /erp/sales-orders
29 11:30:03.040 | WARN | erp | trace=T8801 external_ref=ORD9001 already_exists
30 11:30:03.045 | INFO | erp | trace=T8801 response_status=409
31 11:30:03.050 | ERROR | erp-adapter | trace=T8801 status=409 classification=PERMANENT
32 11:30:03.055 | INFO | broker | trace=T8801 event=EV301 consumer=erp-adapter ACK
33 11:30:03.060 | INFO | broker | trace=T8801 event=EV301 destination=orders.dlq
34 11:30:03.070 | INFO | erp-adapter | trace=T8801 workflow=TERMINATED
35 11:30:04.001 | INFO | cache | namespace=product_catalog hit_ratio=89%
36 11:30:05.001 | INFO | health | erp-adapter status=UP
37 11:30:10.001 | INFO | reconcile | trace=T8801 order=ORD9001 portal=CONFIRMED
38 11:30:10.005 | INFO | reconcile | trace=T8801 payment=P7001 status=CAPTURED
39 11:30:10.010 | INFO | reconcile | trace=T8801 erp_order=SO4401 status=CREATED
40 11:30:10.015 | INFO | reconcile | trace=T8801 warehouse_dispatch=NOT_FOUND
41 11:30:10.020 | WARN | reconcile | trace=T8801 state_mismatch=true
42 11:30:10.025 | INFO | reconcile | trace=T8801 incident=INC301 created
43 11:30:10.030 | INFO | audit | trace=T8801 incident=INC301 evidence_saved
44 11:30:10.035 | INFO | operations | incident=INC301 status=PENDING_REVIEW
45 11:30:10.040 | INFO | reconcile | trace=T8801 automatic_correction=false
```

</div>

## Ejercicio

Cita una línea o un anexo cuando puedas. Si el material no prueba algo, explica qué evidencia pedirías.

### Junior · 5 minutos

1. ¿Qué operación realizó el cliente y cuál fue su resultado visible en el portal?
2. ¿Cuál es el estado final del pedido en el portal, el ERP, el sistema de pagos y el almacén?
3. ¿Cuál es el primer fallo operativo demostrado por el log? Cita la línea correspondiente.

### Mid · 10 minutos

4. ¿Por qué el ERP devuelve HTTP 409 durante el segundo intento? Sustenta tu respuesta con evidencias.
5. ¿Por qué el almacén no recibió la instrucción de despacho, aunque existe un pedido en el ERP?
6. ¿Puedes determinar la causa exacta del primer timeout? Distingue hechos, hipótesis y evidencia faltante.

### Senior · 15 minutos

7. Como responsable técnico del incidente, ¿qué acciones ejecutarías y en qué orden para recuperar la consistencia sin generar efectos secundarios adicionales?
8. ¿Qué cambios realizarías en la arquitectura, el contrato de integración o la configuración para prevenir este escenario?
9. ¿Qué pruebas y controles incorporarías antes de autorizar un nuevo despliegue productivo?

### Bonus · Arquitectura

El director comercial solicita cancelar el pedido y devolver el dinero inmediatamente. Operaciones propone reejecutar directamente el evento de la DLQ, la cola de mensajes fallidos. ¿Autorizarías alguna de estas acciones? Explica qué condiciones, riesgos y responsabilidades evaluarías antes de decidir.

## Anexos técnicos opcionales

### A. Arquitectura de integración

El adaptador ERP consume `ORDER_CONFIRMED`. Una vez obtenido y validado el identificador del pedido ERP, **el adaptador** publica `DISPATCH_REQUESTED`, que consume el almacén. El ERP no publica directamente la instrucción. La notificación al cliente se procesa de forma independiente.

```text
ORDER_CONFIRMED ─► Adaptador ERP ── POST ─► ERP
                               ◄── respuesta ──┘

Adaptador ERP ── publica ─► DISPATCH_REQUESTED ◄── consume ── Almacén
```

### B. Contrato REST del ERP

`POST /erp/sales-orders`

| HTTP | Significado |
| --- | --- |
| 201 | Pedido creado |
| 400 | Petición inválida |
| 409 | Referencia externa existente |
| 503 | Servicio no disponible |

`GET /erp/sales-orders?external_ref=ORD9001` permite consultar por una referencia externa única. El ERP garantiza la unicidad de `external_ref`. Un 409 no garantiza que los datos del pedido existente coincidan con la solicitud original.

### C. Configuración efectiva del adaptador

```yaml
erp_adapter:
  connect_timeout_ms: 1000
  read_timeout_ms: 2000
  max_attempts: 3
  retry_on:
    - READ_TIMEOUT
    - HTTP_503
  permanent_errors:
    - HTTP_400
    - HTTP_409
  on_permanent_error: DLQ
  publish_dispatch_on:
    - HTTP_201
```

### D. Permisos y gobierno

| Operación | Permiso del adaptador |
| --- | --- |
| Crear pedido ERP | Permitido |
| Consultar pedido ERP | Permitido |
| Eliminar pedido ERP | Denegado |
| Cancelar pago | Denegado |
| Ejecutar devolución | Denegado |
| Publicar solicitud de despacho | Permitido |

Las devoluciones y cancelaciones financieras siguen un proceso independiente. Una reejecución manual en producción requiere autorización de Operaciones y registro de evidencias. Auditoría supervisa el cumplimiento de esos controles.

### E. Infraestructura y QA

No hay trazas de red entre ERP y adaptador, ni métricas detalladas de latencia del ERP. La caché del log corresponde al catálogo de productos. No hay evidencia disponible de saturación de conexiones.

| Prueba de aceptación | Resultado disponible |
| --- | --- |
| Creación normal | PASS |
| ERP devuelve 400 | PASS |
| ERP devuelve 503 antes de persistir | PASS |
| Timeout antes de persistir | PASS |
| Timeout después de persistir | Sin evidencia |
| Reejecución de evento DLQ | Sin evidencia |

Este extracto no representa necesariamente todas las pruebas ejecutadas.

## Tu hoja de investigación

Antes de abrir la solución, escribe una breve nota de incidente. No necesitas un formato corporativo: una tabla como esta basta.

| Afirmación | Línea o anexo que la sustenta | Certeza | Qué falta verificar |
| --- | --- | --- | --- |
| Estado observado del pedido | … | Hecho / hipótesis | … |
| Primer fallo de la operación | … | Hecho / hipótesis | … |
| Posible causa del timeout | … | Hipótesis | … |
| Acción propuesta | … | Decisión pendiente | … |

Termina con tres elementos: una acción de contención reversible, una condición para autorizar la recuperación y un criterio verificable de éxito.

## Cómo evaluar tu análisis

| Nivel | Puntos | Criterios |
| --- | ---: | --- |
| Junior | 25 | Operación (5), estados (10), primer fallo (10) |
| Mid | 35 | Correlación (10), análisis de integración (15), manejo de hipótesis (10) |
| Senior | 40 | Contención y recuperación (15), prevención (15), pruebas y controles (10) |
| Bonus Arquitectura | +10 | Gobierno y toma de decisiones |

Una hipótesis alternativa cuenta si está sustentada. Reconocer qué no puedes demostrar también cuenta.

## Modo estudio: desbloquea el log y contrasta

<details id="erp-study">
<summary>He terminado mi intento: abrir el material de estudio</summary>
<p>Utiliza este modo para tomar notas, repetir las pruebas o apoyar una necesidad de accesibilidad. Al abrirlo, la copia del log vuelve a funcionar normalmente; al cerrarlo, regresa el modo reto.</p>
<p><a href="/recursos/el-pedido-que-nadie-recibio.log" download>Descargar el log original en texto plano (45 líneas)</a></p>
</details>

## Solución razonada

<details>
<summary>Ver la solución y contrastar tu análisis</summary>

### Junior

1. El cliente creó un pedido por el portal; la solicitud del gateway terminó en 201 y se envió una confirmación (líneas 1, 14 y 17).
2. Portal: confirmado. Pago: capturado. ERP: pedido SO4401 creado. Almacén: la conciliación no encontró la instrucción (37–40).
3. El primer fallo de la operación que demuestra el log es el timeout de lectura del adaptador (25). El aviso de caché (7) y el umbral de CPU (22) no demuestran que esa operación haya fallado antes.

### Mid

4. El ERP ya había persistido un pedido en el primer intento (23). El segundo intento usa la misma referencia externa: el ERP registra que ya existe (29) y responde 409 (30). Antes de tratarlo como éxito hay que consultar y cotejar el registro.
5. El ERP registró un 201 (24), pero el adaptador agotó su espera de lectura (25). El adaptador solo publica al recibir un 201 válido (anexo C); el reintento acabó en 409 y el flujo terminó con el evento en la DLQ (31–34). No aparece una publicación de despacho para esa traza; la conciliación no encuentra la instrucción (40).
6. El log no determina la causa exacta del timeout. Harían falta trazas de transporte y mediciones del ERP y del adaptador. No tomes el umbral de CPU ni el aviso de caché como explicación causal sin evidencia adicional.

### Senior

7. Conservar evidencia y evitar correcciones automáticas. Consultar el pedido por referencia externa, cotejar su contenido y verificar los estados de ERP, pago, mensajería y almacén. Si corresponde recuperar el despacho, hacerlo con el equipo autorizado y verificar que se ejecutó una sola vez.
8. Tratar el resultado de un timeout de lectura como incierto; reconciliar antes de repetir. Tras validar el pedido, publicar con una clave estable y deduplicar en el consumidor. Agregar correlación y telemetría de extremo a extremo. Un 409 no es éxito por defecto.
9. Probar persistencia exitosa con timeout al leer la respuesta, 409 con registro coincidente y no coincidente, y reejecución con y sin despacho previo. Verificar que nunca haya doble pedido ni doble despacho, y que los casos ambiguos queden en revisión.

### Bonus

Continuar y cancelar son decisiones distintas. Para continuar, Operaciones valida y autoriza la recuperación del despacho. Para cancelar, Comercial valida la cancelación, Operaciones bloquea el despacho y Finanzas tramita la devolución por su proceso independiente. No reejecutes un evento ni devuelvas dinero solo porque existe una entrada en la DLQ.

</details>


## Fundamentos e historia: por qué este error sigue ocurriendo

El problema es anterior a los microservicios. Las aplicaciones que coordinan trabajo a través de una red siempre deben distinguir el resultado de una operación del resultado de comunicarlo. Desde la primera especificación de HTTP/1.1 de 1997 hasta la consolidación de su semántica en el RFC 9110 (2022), existe una distinción entre los efectos de los métodos y los códigos de respuesta. Que una conexión no entregue una respuesta no implica que el servidor nunca haya ejecutado la operación.

En este escenario, el portal conserva una transacción local, pero el pedido también atraviesa una frontera asíncrona, otro sistema transaccional y un consumidor independiente. Cada paso puede completarse sin que el siguiente lo sepa. El reto reproduce ese problema sin depender de un proveedor concreto.

### 1. HTTP no es un protocolo de conciliación

El estándar define 201 como creación exitosa de recursos y 409 como conflicto con el estado actual del recurso. El significado particular de una referencia duplicada viene del contrato ficticio del anexo B, no del estándar. La línea 24 expresa el estado registrado por el servidor; la 25 expresa lo que observó el cliente del ERP. Pueden coexistir.

El RFC 9110, sección 9.2.2, explica por qué no debemos reintentar indiscriminadamente métodos no idempotentes. Una llamada POST puede diseñarse para ser idempotente, pero no lo es automáticamente por llevar una referencia. La unicidad evita una segunda creación; verificar el contenido y el propósito del pedido evita aceptar como equivalente una solicitud distinta.

- [RFC 2068 (1997), HTTP/1.1](https://www.rfc-editor.org/rfc/rfc2068)
- [RFC 9110, §9.2.2, métodos idempotentes](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2)
- [RFC 9110, §15.3.2, 201 Created](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.3.2) y [§15.5.10, 409 Conflict](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.10).
- [AWS Builders’ Library: estrategias de reintento con APIs idempotentes](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/).

### 2. Correlación no equivale a causalidad

El identificador T8801 nos permite relacionar registros dispersos. No demuestra por sí solo el orden causal si los relojes están desalineados, ni identifica una llamada concreta cuando existen varios intentos. Para investigar la latencia necesitamos distinguir el identificador de la traza, el del tramo (span), su relación padre-hijo y el número del intento.

El estándar W3C Trace Context formaliza un mecanismo interoperable para transportar ese contexto. OpenTelemetry lo utiliza para relacionar señales generadas por distintos servicios. En el caso ficticio T8801 es una etiqueta simplificada, no un identificador W3C válido.

- [W3C Trace Context, Recomendación de 2021](https://www.w3.org/TR/trace-context/).
- [OpenTelemetry: propagación de contexto](https://opentelemetry.io/docs/concepts/context-propagation/).
- [Google SRE: metodología para investigar fallos](https://sre.google/sre-book/effective-troubleshooting/).

### 3. El problema de coordinar dos escrituras

Si el adaptador registra que validó el pedido y después intenta publicar a otro sistema, puede fallar entre ambas operaciones. Una **bandeja de salida transaccional (transactional outbox)** registra el cambio local y el evento pendiente en una misma transacción. Un proceso posterior entrega el mensaje; el consumidor deduplica la operación de negocio.

Este patrón no hace atómica la llamada al ERP con la transacción local del adaptador. Por eso la recuperación tras un timeout sigue necesitando una consulta y la comparación del pedido. Tampoco asegura que un broker entregue exactamente una vez: el efecto del despacho debe ser idempotente por separado.

Una DLQ permite aislar fallos y conservar evidencia. Su existencia no certifica que el mensaje no haya provocado efectos. Y una *saga* coordina pasos y compensaciones de negocio, no equivale a ejecutar un rollback global de todas las bases de datos.

- [AWS: patrón transactional outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html).
- [Amazon SQS: colas de mensajes fallidos](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html) (ejemplo de proveedor; el broker ficticio no se identifica como SQS).
- [Microsoft Azure Architecture Center: patrón Saga](https://learn.microsoft.com/es-es/azure/architecture/patterns/saga).

## Laboratorio: reproduce antes de corregir

Para practicar, utiliza un ERP simulado, una base de datos desechable y un consumidor de almacén ficticio. No necesitas credenciales, acceso a producción ni una suscripción. Configura cada caso de forma determinista: el simulador decide si persiste, si devuelve la respuesta y cuándo falla.

| Escenario aislado | Resultado esperado |
| --- | --- |
| 201 recibido y registro validado | 1 pedido ERP y 1 solicitud de despacho lógica |
| Timeout antes de persistir | Consulta sin registro; reintento solo según contrato y límite |
| Timeout después de persistir | Consulta confirma datos; sin crear otro pedido |
| 409 con pedido de datos equivalentes | Recuperación controlada después de verificar el registro |
| 409 con datos diferentes | Revisión manual; no publicar un despacho |
| Caída después de guardar la intención de publicar | Recuperación de publicación pendiente, sin doble efecto |
| Mensaje repetido o caída justo después de despachar | Consumidor deduplica; 1 efecto de despacho |
| Consulta ERP indisponible o resultado ambiguo | Estado pendiente, sin devolución ni despacho automático |

La lógica candidata, en pseudocódigo, podría verse así (no es un parche listo para producción):

```text
procesar(evento):
    clave = evento.order_id
    intentar crear pedido con referencia estable
    si resultado incierto o conflicto de referencia:
        consultar pedido ERP por clave
        si no existe o no se puede verificar:
            aplicar política de recuperación acotada o revisar
            terminar sin publicar
    si registro no coincide con la solicitud:
        enviar a revisión y terminar
    guardar estado validado e intención de despacho
        en una transacción local (outbox, clave única)
    entregar evento pendiente; consumidor deduplica
```

Una prueba de aceptación no termina al comprobar un código HTTP. Debe verificar los invariantes del negocio: un solo pedido válido por referencia, un solo efecto de despacho autorizado, ningún cargo o devolución adicional y la trazabilidad de las decisiones. Mide también las incidencias pendientes, la edad de los mensajes y el tiempo de recuperación. Los umbrales deben acordarse con Operaciones, no inventarse para este ejercicio.

## Reflexión final

No pretendo que dejemos de utilizar herramientas de IA. Pretendo que, cuando una herramienta sugiera aumentar los timeouts, repetir mensajes o tratar todo 409 como éxito, seamos capaces de decirle por qué esa recomendación no está demostrada y cómo la probaríamos.

En un proyecto real, la mejor respuesta puede ser reconocer que todavía no sabemos. La capacidad de construir una prueba que contradiga nuestra propia hipótesis es una habilidad de ingeniería. Y esa es la que quiero que practiquemos los jueves de reto.
