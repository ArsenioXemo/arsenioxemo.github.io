---
layout: ../../layouts/ArticleLayout.astro
title: "Soy el número 51, pero tengo inteligencia artificial"
category: "Inteligencia artificial"
pubDate: "2026-12-14"
description: "Dar código a una IA no equivale a darle contexto. Cómo usarla para evolucionar software legado sin aumentar la deuda técnica."
tags: ["IA", "Código legado", "Pruebas"]
cover: "/images/blog/numero-51-con-ia.webp"
coverAlt: "Ilustración de la segunda parte del número 51, sobre el uso de inteligencia artificial en código legado."
coverCaption: "Ilustración original de la publicación de LinkedIn."
linkedinPost: "https://www.linkedin.com/feed/update/urn:li:share:7538258033941032961"
---

*Publicado originalmente en LinkedIn el 14 de diciembre de 2026. Versión ampliada incorporada al blog el 28 de diciembre.*

En [la primera parte](/blog/numero-51/) imaginábamos una clase con un contador de intentos fallidos. Logramos convertirnos en el número 51. Ahora tenemos inteligencia artificial: le entregamos el código, propone una solución impecable, ejecutamos las pruebas y... contador 52. Ya somos dos.

La broma ilustra una diferencia importante: proporcionar código no equivale a proporcionar contexto.

## ¿Qué sabe realmente el asistente?

Una IA puede analizar patrones, sugerir alternativas y proponer pruebas. Pero no podemos suponer que conoce las reglas de negocio, las dependencias externas o la razón por la que alguien introdujo una excepción hace cinco años.

Incluso nosotros podemos desconocer ese contexto. Antes de pedir una corrección, conviene localizar requisitos, consumidores, pruebas, documentación y decisiones de arquitectura. Si falta información, hay que reconocerlo.

## Qué nos dice la investigación

En 2025, METR realizó un experimento controlado con 16 desarrolladores expertos en proyectos de código abierto, que abordaron 246 tareas en repositorios conocidos. En ese contexto y con las herramientas disponibles entre febrero y junio de 2025, el tiempo de resolución aumentó un 19% cuando podían usar IA.

No es una conclusión universal sobre la IA ni una medición de las herramientas de diciembre de 2026. En febrero de 2026 los mismos investigadores explicaron por qué ajustarían su diseño experimental y señalaron indicios de que las herramientas posteriores podrían mejorar el resultado. Ese contraste es una invitación a medir el costo de la tarea completa, no a asumir que toda sugerencia nos ahorra tiempo.

La documentación de GitHub también recomienda revisar y probar las propuestas de Copilot, incluidas la seguridad y la mantenibilidad. Compilar no es aceptar.

## Un flujo de trabajo que sí ayuda

Tomemos una regla ficticia que calcula el importe de un pedido. La propuesta de IA elimina una excepción que parece redundante.

- Primero: identificar quién consume el cálculo y qué casos de negocio justifican esa excepción.
- Segundo: preparar un caso normal, uno con la excepción, uno de frontera y un caso de error; definir los resultados esperados con el responsable de la regla.
- Tercero: ejecutar las pruebas antes y después de la modificación. Revisar el diferencial completo y comprobar que el cambio corresponde al alcance.
- Cuarto: verificar la solución en un entorno aislado. Una prueba verde no sustituye la revisión humana ni autoriza un despliegue.

Los datos de ejemplo deben ser sintéticos. No hay motivo para entregar credenciales, información de clientes o código de un tercero a un asistente sin autorización.

## Un ejemplo que parece correcto hasta que se prueba

En el [ejercicio de la primera parte](/blog/numero-51/), tenemos un descuento normal del 10% a partir de $1,000 y una regla especial del 5% para convenios. El siguiente pseudocódigo simplificado parece más fácil de mantener:

```text
si importe >= 1000:
    devolver importe * 0.90
devolver importe
```

Pero elimina la excepción de los convenios y ni siquiera valida importes negativos. Una solución más completa explicita ambas condiciones:

```text
si importe < 0:
    devolver ERROR_VALIDACION
si cliente_es_de_convenio:
    devolver importe * 0.95
si importe >= 1000:
    devolver importe * 0.90
devolver importe
```

Es pseudocódigo didáctico, no una implementación de facturación lista para producción. En un caso real habría que precisar la regla por debajo de $1,000, el tipo monetario, el redondeo y las reglas de negocio. Lo importante es que la excepción se pone a prueba explícitamente.

## Cómo medir si realmente ayuda

En dos tareas comparables, registraría tiempo total hasta aceptación, retrabajo, resultados de pruebas y defectos detectados en revisión. Incluiría el tiempo que se dedica a entender y corregir sugerencias. No utilizaría líneas de código generadas ni cantidad de prompts como indicadores de entrega de valor.

## El criterio técnico no se delega

La IA puede potenciar nuestro criterio, pero no debería sustituirlo. Si no comprendemos el problema, delegarlo no garantiza que estemos resolviendo el problema correcto.

La pregunta no es únicamente cuánto código generamos, sino cuánto trabajo podemos demostrar que resolvimos correctamente.

Para practicar esa distinción, intenta [El pedido que nadie recibió](/blog/el-pedido-que-nadie-recibio/) antes de abrir su solución.


## Referencias y guías

- [METR, estudio de productividad en desarrolladores experimentados (julio de 2025)](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/): metodología y límites del experimento.
- [METR, actualización del diseño experimental (febrero de 2026)](https://metr.org/blog/2026-02-24-uplift-update/): por qué la medición debe evolucionar.
- [GitHub Docs, buenas prácticas de Copilot](https://docs.github.com/en/copilot/get-started/best-practices): contexto, revisión y validación.
- [GitHub Docs, revisión de código generado por IA](https://docs.github.com/en/copilot/tutorials/review-ai-generated-code): guía de verificación técnica.
