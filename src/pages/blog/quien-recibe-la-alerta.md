---
layout: ../../layouts/ArticleLayout.astro
title: "¿Quién recibe la alerta?"
category: "Arquitectura"
pubDate: "2026-12-28"
description: "Un contacto configurado no garantiza una respuesta. Diseñar la responsabilidad y el relevo en las notificaciones críticas."
tags: ["Gobernanza", "Cloud", "Operación"]
cover: "/images/blog/quien-recibe-la-alerta.webp"
coverAlt: "Infografía con cuatro aspectos de una alerta crítica: seguridad, técnico, respuesta y relevo."
coverCaption: "Infografía original de la publicación de LinkedIn."
linkedinPost: "https://www.linkedin.com/feed/update/urn:li:share:7543331826384306176"
---

*Publicado en LinkedIn e incorporado al blog el 28 de diciembre de 2026.*

Un aviso crítico no sirve de mucho si llega al correo de alguien que ya no está en el equipo.

El 22 de diciembre Google Cloud documentó un requisito para organizaciones y proyectos independientes con más de 90 días: deben disponer de contactos esenciales para las categorías de Seguridad y Técnico, o de un contacto para todas las categorías. Los contactos heredados de la jerarquía pueden satisfacer el requisito; si faltan, la consola solicita a los administradores que los configuren.

## Recibir no es responder

La configuración de una notificación determina quién debe recibirla. La respuesta operativa incluye algo más: quién interpreta el aviso, quién puede tomar una decisión y quién cubre la función cuando la primera persona no está.

Un ejemplo ficticio: se anuncia una actualización de seguridad que afecta una integración. El contacto recibe la alerta, pero está ausente y nadie ha definido qué equipo investiga el impacto. El correo existe; la capacidad de respuesta, no.

## Por qué una lista de contactos no basta

La práctica de guardias en ingeniería de confiabilidad tiene una distinción importante entre recibir un aviso y tener capacidad para intervenir. Google SRE describe guardias, prioridades y procesos de incidentes que buscan responder sin que el servicio dependa de que una persona esté siempre disponible.

En Essential Contacts, los contactos son un directorio que otros servicios consultan; la función no garantiza por sí misma el envío o la lectura de un correo. Tampoco verifica automáticamente que una dirección siga siendo atendida después de una salida del equipo, y configurar un contacto no concede permisos sobre recursos cloud. Esa separación entre comunicación y autoridad protege tanto la operación como la seguridad.

## De un aviso a una responsabilidad

Para un sistema crítico, documentaría cuatro elementos:

| Pregunta | Evidencia mínima |
| --- | --- |
| ¿Quién recibe el aviso? | Categoría, recurso y contacto vigente |
| ¿Quién evalúa el impacto? | Responsable técnico y servicios afectados |
| ¿Quién puede decidir? | Procedimiento de escalamiento y límites de autorización |
| ¿Quién toma el relevo? | Cobertura alternativa y comprobación periódica |

Una prueba de mesa con una alerta ficticia ayuda a revisar el recorrido, identificar huecos y medir cuándo puede actuar el equipo, sin modificar producción.

## Una guía de revisión para un entorno real

1. Inventariar los recursos y determinar qué contactos efectivos tiene cada uno. Distinguir los contactos directos de los heredados. La documentación explica cómo consultarlos desde la consola, CLI o API.
2. Verificar que la dirección pertenece a un grupo atendido o a un mecanismo institucional de guardia, no a una persona que podría ausentarse. La configuración de un grupo requiere responsables y mantenimiento.
3. Definir un protocolo para clasificar, escalar y registrar la decisión. No hacer que recibir un correo equivalga a autorización para cambiar producción.
4. Con aprobación del administrador y en el alcance previsto, usar la función de correo de prueba de Essential Contacts. Verificar recepción y seguimiento en el equipo. Un correo de prueba no demuestra que todas las alertas futuras lleguen.
5. Revisar el relevo y el directorio cuando cambie el equipo y a intervalos acordados.

Documentaría resultado, responsable, fecha y próximo control. No se necesitan datos de clientes para probar ese proceso. Si una alerta ficticia nunca llega a quien debe responder, hemos encontrado una brecha operativa aunque la configuración de contactos figure completa.

## Gobernanza que se pueda comprobar

El requerimiento de contactos es un buen punto de partida, no una garantía de entrega, resolución o cumplimiento. Revisaría también a qué recursos aplica la configuración y qué evidencia existe de que el equipo pueda asumir la incidencia.

¿En tu equipo existe un relevo real o todo depende de la misma persona?

## Referencias y guías

- [Google Cloud, notas de Resource Manager del 22 de diciembre de 2026](https://docs.cloud.google.com/resource-manager/docs/release-notes#December_22_2026): alcance del requisito.
- [Google Cloud, Essential Contacts: conceptos, categorías y herencia](https://docs.cloud.google.com/resource-manager/docs/managing-notification-contacts): límites y comportamiento del directorio.
- [Google Cloud, gestión de Essential Contacts](https://docs.cloud.google.com/resource-manager/docs/manage-essential-contacts): consulta, permisos y correo de prueba.
- [Google SRE, Being On-Call](https://sre.google/sre-book/being-on-call/): disponibilidad, guardias y escalamiento.
- [Google SRE, Incident management guide](https://sre.google/resources/practices-and-processes/incident-management-guide/): preparación y coordinación de respuesta.
