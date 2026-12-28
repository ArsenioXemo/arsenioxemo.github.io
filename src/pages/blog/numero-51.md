---
layout: ../../layouts/ArticleLayout.astro
title: "¿Serás el número 51?"
category: "Ingeniería"
pubDate: "2026-12-11"
description: "Cuando nadie se atreve a modificar una clase, el problema ya no es solo que funcione: es si podemos mantenerla."
tags: ["Código legado", "Deuda técnica", "Calidad"]
cover: "/images/blog/numero-51.webp"
coverAlt: "Ilustración de la publicación ¿Serás el número 51?, sobre el miedo a modificar código legado."
coverCaption: "Ilustración original de la publicación de LinkedIn."
linkedinPost: "https://www.linkedin.com/feed/update/urn:li:share:7537306178536497152"
---

*Publicado originalmente en LinkedIn el 11 de diciembre de 2026. Versión ampliada incorporada al blog el 28 de diciembre.*

Imagina que te asignan una incidencia, abres la clase que necesitas modificar y encuentras un comentario:

> Si tienes que modificar esta clase y fallas, incrementa el contador en 1. Contador: 50.

De pronto, la incidencia parece un examen de supervivencia. Pero el comentario apunta a algo más serio: una solución que funciona y que nadie se atreve a tocar.

## La mantenibilidad también es calidad

El código legado no es necesariamente malo por su edad. Puede llevar años resolviendo necesidades del negocio. El problema aparece cuando no sabemos qué comportamiento debemos conservar ni cómo detectar si un cambio lo rompe.

No siempre tendremos la oportunidad de construir desde cero. Leer, comprender y evolucionar una solución existente también es trabajo de ingeniería.

## De dónde viene la deuda técnica

En 1992, Ward Cunningham presentó el caso del sistema financiero WyCash. Usó la metáfora de la deuda para explicar por qué una implementación que permite avanzar hoy puede generar trabajo adicional mañana si el diseño no se actualiza conforme se aprende del dominio. No era una licencia para escribir código descuidado.

La deuda no se mide en la edad del archivo. Se manifiesta en el tiempo adicional de cada cambio, el riesgo de regresión y la dificultad de transmitir conocimiento. Martin Fowler distingue la refactorización de una corrección funcional: refactorizar cambia la estructura interna, conservando el comportamiento observable.

DORA recoge prácticas de mantenibilidad, como la búsqueda y reutilización de código, el control de dependencias y la integración continua con pruebas. No es necesario adoptar un sistema nuevo para empezar: basta con que el siguiente cambio pueda validarse de manera reproducible.

## Antes de tocar la clase

Supongamos un caso ficticio: una regla de descuentos con varias excepciones históricas. El objetivo es corregir un cálculo concreto, no reescribir todo el módulo.

1. Identificar la regla que debe cambiar, sus consumidores y el resultado que espera negocio.
2. Capturar el comportamiento actual mediante casos de prueba, incluidos los límites y las excepciones conocidas.
3. Separar la modificación funcional de una refactorización. Cambiar ambas cosas a la vez dificulta saber qué causó una regresión.
4. Revisar el cambio con otra persona, probarlo en un entorno aislado y definir cómo revertirlo.

Si descubrimos comportamiento incorrecto durante las pruebas de caracterización, no lo convertimos automáticamente en requisito: lo documentamos y validamos con el responsable funcional.

## Un ejercicio de caracterización

Esta tabla no corresponde a una empresa real. Supón que el descuento ordinario es del 10% al alcanzar $1,000 MXN, pero los clientes con convenio conservan una regla especial del 5%. Antes de modificar nada, acordamos los resultados con negocio.

| Entrada | Salida esperada | Motivo |
| --- | --- | --- |
| $999, ordinario | $999 | Por debajo del umbral |
| $1,000, ordinario | $900 | Frontera alcanzada |
| $1,000, convenio | $950 | Regla especial |
| Importe negativo | Error de validación | Entrada inválida |

Si el sistema actual devuelve $900 para un cliente de convenio, la prueba de caracterización registraría ese comportamiento, no lo convertiría en la respuesta correcta. Después de confirmar que existe un defecto, una prueba de regresión debe demostrar $950 como resultado esperado. Así se hace visible qué parte debe cambiar y cuál debe conservarse.

Para priorizar deuda técnica, registraría el impacto, la frecuencia del cambio, el riesgo y el esfuerzo estimado para corregirla. Intentar pagar toda la deuda en un único sprint puede ser más arriesgado que resolverla incrementalmente junto al trabajo de negocio.

## ¿Qué legado queremos dejar?

Recordemos [KISS](/blog/kiss-architecture/): la simplicidad no consiste en borrar código hasta que se vea bonito, sino en reducir complejidad sin perder comportamiento necesario.

El verdadero legado de un desarrollador no debería ser un código que nadie se atreve a tocar, sino uno que otros puedan seguir evolucionando.

¿Alguna vez has estado a punto de convertirte en el número 51? En la [segunda parte](/blog/numero-51-con-ia/) exploramos qué ocurre cuando intentamos solucionar ese problema con inteligencia artificial.


## Referencias y guías

- [Ward Cunningham, *The WyCash Portfolio Management System* (1992)](https://www.c2.com/doc/oopsla92.html): origen de la metáfora de deuda aplicada al desarrollo evolutivo.
- [Martin Fowler, Refactoring](https://www.martinfowler.com/books/refactoring.html): fundamento de los cambios pequeños que preservan el comportamiento.
- [DORA, Code maintainability](https://dora.dev/capabilities/code-maintainability/): prácticas de mantenibilidad y dependencias.
- [DORA, Test automation](https://dora.dev/capabilities/test-automation/): automatización y validación continua.
