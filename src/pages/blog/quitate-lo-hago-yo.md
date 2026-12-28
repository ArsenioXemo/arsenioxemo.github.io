---
layout: ../../layouts/ArticleLayout.astro
title: "Quítate, lo hago yo"
category: "Ingeniería"
pubDate: "2026-12-16"
description: "Cómo salvar una entrega y volverte indispensable para la siguiente: la dependencia de una sola persona también tiene un costo."
tags: ["Liderazgo técnico", "Trabajo en equipo", "Presupuesto"]
cover: "/images/blog/quitate-lo-hago-yo.webp"
coverAlt: "Portada de un libro imaginario: Quítate, lo hago yo. Una persona resuelve una entrega mientras su equipo intenta coordinarse."
coverCaption: "Portada del libro imaginario de la publicación original."
linkedinPost: "https://www.linkedin.com/feed/update/urn:li:share:7539028653662171136"
---

*Publicado originalmente en LinkedIn el 16 de diciembre de 2026. Versión ampliada incorporada al blog el 28 de diciembre.*

El mes que llegué al 150% de mi meta de resolución de incidencias, me regañaron.

Acababa de empezar. Mi Tech Lead me había enseñado a resolver incidencias con método. Cuando terminé las que me correspondían, seguí tomando más porque quería aprender. Mi número subió, pero eso no significaba que el equipo pudiera resolver más incidencias sin depender de mí.

Esa enseñanza sigue siendo relevante: la eficiencia de una persona no equivale automáticamente a la eficiencia de un equipo.

## El héroe se convierte en cuello de botella

Cuando se acerca la fecha de entrega, quien tiene más experiencia puede resolver una tarea más rápido. A veces es precisamente lo que permite salvar un proyecto.

Pero si esa intervención se convierte en la forma habitual de organizar el trabajo, las decisiones, el conocimiento y las incidencias acaban concentrados. Los demás esperan; la persona que decide interrumpe sus propias tareas. Cuando falta, el sistema se detiene.

No se trata de culpar al equipo ni de pedirle al referente técnico que deje de ayudar. Se trata de diseñar un equipo que pueda tomar decisiones sin depender permanentemente de la misma persona.

## Una épica disfrazada de tarea también cuesta

Una lista de pendientes no es una división real de responsabilidades. Una tarjeta puede representar un ajuste de media hora y otra, una integración completa. En el tablero las dos cuentan como una; en el presupuesto, no.

En un escenario hipotético, tres desarrolladores pueden dedicar dos horas cada uno a esperar una decisión que solo una persona puede tomar. El proyecto consume seis horas sin que se haya terminado la tarea bloqueada. La interrupción del referente añade otro costo, aunque sea difícil verlo en la gráfica de productividad.

Scrum puede ayudar a hacer visible el trabajo, pero no sustituye la preparación técnica de las tareas ni concede por sí solo autoridad para decidir.

## ¿Qué pretendía realmente Scrum?

Scrum se desarrolló a principios de la década de 1990 y sus creadores publicaron la primera guía en 2010. La versión de 2020 describe un equipo que se organiza internamente y atribuye a las personas que implementarán el trabajo la responsabilidad de estimar su tamaño. El Product Owner ordena las necesidades y colabora en las prioridades; Scrum no establece que el Tech Lead deba definir todas las tareas o concentrar todas las decisiones.

La autonomía, por tanto, no es abandono. Necesita objetivos compartidos, reglas de calidad y capacidad de tomar decisiones dentro de un alcance.

DORA también estudia equipos con menor dependencia entre sí: suprimir esperas exige tanto una arquitectura con límites e interfaces claras como una organización capaz de operar con menos coordinación innecesaria. Crear microservicios no resuelve por sí solo una dependencia humana.

## Una simulación de presupuesto

Supongamos tres desarrolladores a un costo interno ficticio de $400 MXN por hora. Dos horas de bloqueo simultáneo representan seis horas-persona, es decir, $2,400 MXN de capacidad sin atender esa tarea. Si pudieron avanzar otro entregable, no debe contarse como tiempo completamente perdido; hay que registrar qué sucedió realmente.

El costo del cuello de botella se hace más visible si repetimos la medición durante varios sprints:

| Indicador | Qué permite observar |
| --- | --- |
| Horas-persona bloqueadas | Capacidad que no pudo utilizarse en el trabajo previsto |
| Tiempo de decisión | Cuánto tarda una tarea en salir de un bloqueo |
| Incidencias resueltas en relevo | Si el conocimiento está distribuido |
| Tiempo de entrega y retrabajo | Si el cambio organizativo mejora el resultado |

No es una fórmula para estimar el rendimiento de una persona. Es una forma de ver dónde se consume el presupuesto y qué puede cambiar el equipo.

## Tres cosas antes del siguiente sprint

- **Dividir:** definir entregables, criterios de aceptación y dependencias que puedan verificarse.
- **Delegar decisiones:** establecer qué puede resolver cada persona, cuándo debe consultar y quién tiene la última palabra.
- **Preparar el relevo:** revisar en pareja, compartir contexto y comprobar que alguien más puede tomar una incidencia sin empezar desde cero.

La persona que lidera técnicamente puede coordinar estos límites y QA puede verificar resultados en función de los criterios pactados. El objetivo es distribuir responsabilidad, no solamente asignar tickets.

## Salvar la entrega no es un modelo de operación

Mi libro imaginario se llamaría «Quítate, lo hago yo». Funcionaría muy bien como capítulo de una emergencia. No como manual diario.

Si mañana falta quien siempre salva la entrega, ¿qué parte del proyecto se queda parada?

También podemos leer [Ser Senior no significa ser el mago de Oz](/blog/senior-wizard-of-oz/) para considerar el mismo problema desde la autonomía profesional.


## Referencias y guías

- [Schwaber y Sutherland, *The Scrum Guide* (2020)](https://scrumguides.org/scrum-guide.html): responsabilidades, refinamiento y autogestión.
- [DORA, Loosely coupled teams](https://dora.dev/capabilities/loosely-coupled-teams/): relación entre límites técnicos, dependencias y capacidad de entrega.
- [Google SRE, Dealing with interrupts](https://sre.google/sre-book/dealing-with-interrupts/): organización de interrupciones y carga operativa.
