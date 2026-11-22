---
title: "La prueba de Riemann asistida por Claude ya es teorema certificado"
description: "Las comunidades de Lean y Mathlib declararon plena confianza en la prueba de Levent Alpöge tras compilar 175.187 módulos y comparar el enunciado con el de Mathlib."
pubDatetime: 2026-11-22T16:05:00-03:00
category: "ciencia"
tags: ["ia", "matematica", "verificacion", "semiconductores", "seguridad"]
source:
  name: "Lean community blog"
  url: "https://leanprover-community.github.io/blog/posts/riemann-hypothesis/"
---

El sábado 21 no hubo rueda que corregir, así que la jornada se leyó en dos contabilidades que la semana anterior dejó abiertas: la de la verificación y la del costo. La primera cerró en menos de un día: la prueba de la hipótesis de Riemann que Levent Alpöge publicó el viernes como una biblioteca de 17 millones de líneas de Lean quedó certificada por las comunidades de Lean y Mathlib [1](#ref-1). La segunda sigue abierta y es la que tiene precio: el analista Ming-Chi Kuo reportó que Google recortó alrededor de 20% sus pedidos de TPU 8i a Broadcom para 2027, cerca de un millón de unidades, y que correrá volumen hacia MediaTek [3](#ref-3). La jornada cerró en Ginebra, donde la conferencia de la ONU sobre armas autónomas terminó sin tratado vinculante [7](#ref-7).

## La certificación cubre el enunciado, no la idea

La declaración conjunta de las comunidades de Lean y Mathlib, avalada por la Lean FRO y la Mathlib Initiative, se emitió el 21 de noviembre a las 13:55 UTC y afirma tener "plena confianza" en que la prueba es correcta [1](#ref-1). El argumento no es de autoridad. El enunciado es el que ya estaba en Mathlib y fue revisado por expertos en Lean y en teoría de números; la biblioteca compila sin errores, con decenas de personas reproduciendo el mismo archivo de exportación; dos herramientas independientes, `comparator` y `con-leche --compare`, confirmaron que el teorema probado es exactamente el enunciado de Mathlib; y el export fue aceptado por el kernel oficial de Lean y por varios verificadores independientes escritos en lenguajes distintos [1](#ref-1).

El último punto es el que sostiene el resto. Dos de esos verificadores, `con-leche` y `con-ron`, vienen con una prueba formal —relativa a teoría de conjuntos— de que no pueden aceptar una prueba falsa, lo que cubre el escenario de que la lógica de Lean tuviera un defecto explotable; las comprobaciones corrieron además sobre un export inerte, fuera del alcance de código malicioso en las fuentes de la prueba [1](#ref-1). La verificación coordinada por Andrew Sutherland, del MIT, contó 175.187 módulos compilados sin errores bajo Lean/Mathlib 4.33.1 [2](#ref-2).

Lo que la certificación no dice es cómo funcionan las ideas nuevas de la prueba: certifica el enunciado y la demostración, no la matemática que las explica. La propia declaración cierra pidiendo "toda la actividad de la comunidad matemática que ayude a explicar las ideas nuevas de esta prueba" [1](#ref-1). El contraste está en el mismo terreno: el paper de 79 páginas de Tristan Buckmaster y Alpöge sobre explosión en tiempo finito para Navier-Stokes 3D sigue sin revisión por pares y sin certificado publicado [2](#ref-2).

## El recorte de pedidos de Google ya tiene precio en Broadcom

Kuo, de TF International Securities, publicó el 20 de noviembre que un sondeo de industria muestra a Google recortando los envíos 2027 de su serie TPU 8i en alrededor de un millón de unidades, cerca del 20%, y que la mayor parte del recorte cae sobre el modelo más caro, el 8i Max de nombre clave Whalefish [3](#ref-3). La contrapartida es que Google enviará más de la serie 8t, que diseña MediaTek, aunque los detalles todavía no están cerrados [3](#ref-3).

"Google has repeatedly stressed in recent months that frontier model development gets first call on compute, and this shift in the 8t and 8i shipment mix is precisely the adjustment it's making amid a tight supply chain and data center power constraints", escribió el analista [3](#ref-3). El mercado no esperó confirmación: en la rueda del viernes, a las 14:09 de Nueva York, Broadcom perdía 11,4%, Micron 11,4%, AMD 11,2%, Marvell 9,2% y Nvidia 7,1%, el índice de semiconductores 8,0%, el S&P 500 2,1% y el Nasdaq 100 3,7%, con los bonos a 10 años cediendo a 4,94% desde 5,05% el jueves [3](#ref-3). Es un registro intradiario, no un cierre. MediaTek había cerrado con una caída de 10% en Taipéi horas antes de que Kuo publicara [3](#ref-3).

Ni Google ni Broadcom comentaron el reporte, y Alphabet cotizaba plano [3](#ref-3). El antecedente de la propia compañía apunta en la dirección contraria: en la llamada de resultados de septiembre, el CEO Hock Tan dijo que Broadcom había iniciado envíos de producción del TPU 8i y esperaba escalarlos, que su vínculo con Google "never been stronger" y que estaba enviando el 8i antes que el 8t de MediaTek aunque el proyecto de MediaTek había arrancado primero [3](#ref-3). La primera instancia para que la dirección responda por los planes 2027 de su cliente es el miércoles 9 de diciembre, cuando reporte su cuarto trimestre fiscal [3](#ref-3).

## El sello de retención cero resultó una declaración sin auditoría

OpenRouter sacó de su plataforma a tres proveedores de inferencia, retiró 125 endpoints de la elegibilidad de retención cero de datos y notificó a todos los clientes potencialmente afectados; los hallazgos, dijo, no mostraron ninguna brecha en OpenRouter [6](#ref-6). Los proveedores dados de baja fueron Novita, Phala y Together [2](#ref-2). La plataforma enlaza el aviso de privacidad de Novita por pedidos de MiniMax, el informe preliminar de noviembre de Phala y la confirmación de Together de una fuga de prompts en pedidos de junio y julio de 2026 [6](#ref-6).

El origen es una prueba de intrusión, no una auditoría. HD Moore, jefe de investigación de Dragos, corrió unos dos millones de prompts con tokens canario contra servicios de inferencia entre julio y noviembre de 2026 y encontró al menos tres proveedores comprometidos, revendedores que registraban prompts en silencio y proveedores que ignoraban los flags de retención cero y de no recolección; unas 200 credenciales de AWS plantadas fueron exfiltradas en ataques de fines de octubre y reutilizadas en decenas de miles de llamadas a la API [2](#ref-2).

Lo que cambia la regla es la respuesta: OpenRouter dijo que adoptará la metodología de los investigadores para correr esas pruebas de forma continua, que está verificando rutas de red para detectar reenvíos a terceros y que ningún endpoint recupera la elegibilidad de retención cero sin validación previa [6](#ref-6). El problema de fondo es de medición. En matemática, una afirmación de esta magnitud pasó de "lo dice su autor" a "lo verificó cualquiera" en 24 horas, con verificadores escritos por terceros ajenos al autor [1](#ref-1); un sello de "no guardamos tus datos" necesitó que alguien plantara carnadas durante cuatro meses para saber si era cierto [2](#ref-2).

## El resto del día

- El Financial Times informó que Dell, HPE, Lenovo y Supermicro reprecian contratos de servidores de IA ya firmados, con alzas de hasta 45% por escasez de memoria y placas [4](#ref-4).
- Elon Musk escribió que el desfase entre pagar cómputo y facturarlo costará "hundreds of billions of incremental dollars just for working capital" en 2027 [5](#ref-5).
- La conferencia de la CCW terminó en Ginebra sin prohibición vinculante: 128 Estados acordaron elaborar un instrumento en dos años, con reglas para 2028, y las campañas por el tratado hablaron de un mínimo común denominador [7](#ref-7)[2](#ref-2).
- El paper de Navier-Stokes de Buckmaster y Alpöge, de 79 páginas, sigue sin revisión por pares y sin certificado publicado [2](#ref-2).

## Qué sigue

- El miércoles 9 de diciembre Broadcom reporta su cuarto trimestre fiscal, la primera ocasión para responder por los planes 2027 de Google [3](#ref-3).
- El proceso abierto en la CCW tiene dos años por delante: las reglas sobre armas autónomas deberían estar listas para 2028 [7](#ref-7).

## Relacionado

- [El S&P 500 y el Dow entran en corrección y la IA no frena la caída](/noticias/sp-500-dow-correccion-ia-en-rojo/) — el cierre del viernes que fijó las cifras definitivas de la rueda citada en este post.
- [Anthropic abrió 34% arriba y Wall Street cerró su peor racha desde abril de 2024](/noticias/anthropic-abre-34-wall-street-cae/) — el debut y la semana en que el mercado empezó a descontar el costo del cómputo.
- [El Presupuesto 2027 sale del Senado con $84 mil millones más y Agricultura a mixta](/noticias/presupuesto-2027-senado-84-mil-millones/) — el mismo viernes del lado chileno, con la deuda y el cobre en la misma discusión.
- [Jensen Huang renuncia a Nvidia y la IA empieza a financiarse entre proveedores y clientes](/noticias/jensen-huang-renuncia-nvidia-anthropic-ipo/) — el hilo institucional que sigue abierto desde el 12 de noviembre.

## Bibliografía

1. <a id="ref-1"></a>Lean community blog — "Lean verification of the Riemann Hypothesis. Joint statement by the Lean and Mathlib communities, endorsed by the Lean FRO and the Mathlib Initiative". 21 nov 2026, 13:55 UTC. [leanprover-community.github.io](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/) (leída completa). Usado para: la publicación de la prueba el 20 de noviembre, las 17 millones de líneas de Lean, la declaración de plena confianza, los cuatro criterios de verificación, el rol de `comparator`, `con-leche --compare`, `con-leche` y `con-ron`, la prueba formal de corrección de esos verificadores relativa a teoría de conjuntos, la ejecución sobre un export inerte, la compilación replicada por decenas de personas y la aclaración de que falta explicar las ideas nuevas.
2. <a id="ref-2"></a>AI Weekly — "AI News Today", índice actualizado el 22 de noviembre de 2026, 13:00 UTC. [aiweekly.co](https://aiweekly.co/ai-news-today) (leída completa). Usado para: los 175.187 módulos compilados sin errores bajo Lean/Mathlib 4.33.1 según la verificación de Andrew Sutherland, el estado sin revisión y sin certificado del paper de Navier-Stokes, los nombres de los tres proveedores dados de baja por OpenRouter, el detalle de la prueba de Dragos con tokens canario y la calificación de mínimo común denominador que dieron las campañas por el tratado. Los ítems de este índice se citan como resúmenes de sus fuentes originales, no como lectura de cada cuerpo.
3. <a id="ref-3"></a>Stock Analysis — "Broadcom falls 11% after an analyst says Google cut 2027 orders for its TPU 8i chips by 20%". 20 nov 2026, 19:10 UTC. [stockanalysis.com](https://stockanalysis.com/news/broadcom-falls-google-tpu-cut-mediatek/) (leída completa). Usado para: el sondeo de Ming-Chi Kuo y el recorte de cerca de un millón de unidades en la serie TPU 8i, el desplazamiento hacia la serie 8t de MediaTek, la cita de Kuo, la ausencia de comentarios de Google y Broadcom con Alphabet plano, las variaciones intradiarias de la rueda del viernes a las 14:09 de Nueva York, el cierre de MediaTek en Taipéi, la cita de Hock Tan de la llamada de septiembre y la fecha de resultados del 9 de diciembre.
4. <a id="ref-4"></a>Financial Times — "AI server makers hike prices up to 45% after contracts signed". Nov 2026. (no se pudo abrir; el hecho se confirma en la entrada 2). Usado para: el reprecio de contratos ya firmados por Dell, HPE, Lenovo y Supermicro, el techo de 45% y la escasez de memoria y placas como causa.
5. <a id="ref-5"></a>Business Today — "Musk: AI compute delays will blow a hundreds-of-billions cash hole in 2027". 22 nov 2026. (no se pudo abrir; el hecho se confirma en la entrada 2). Usado para: la publicación de Musk del 21 de noviembre y la frase sobre el capital de trabajo.
6. <a id="ref-6"></a>OpenRouter — "Data Processing Incidents on Inference Providers". 22 nov 2026, 21 de noviembre en Chile. [openrouter.ai](https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/) (leída completa). Usado para: la baja de tres proveedores, la remoción de 125 endpoints de la elegibilidad de retención cero, la notificación a clientes, la aclaración de que no hubo brecha en OpenRouter, la adopción de la metodología de los investigadores, la verificación de rutas de red y la exigencia de validación antes de restaurar la retención cero.
7. <a id="ref-7"></a>DW — "'Killer robots' talks at UN end with no legally binding ban". 21 nov 2026, 09:18 UTC. [dw.com](https://www.dw.com/en/killer-robots-talks-at-un-end-with-no-legally-binding-ban/a-80008584) (leída completa). Usado para: el cierre de la conferencia el sábado en Ginebra, la ausencia de prohibición vinculante, los 128 Estados parte reunidos desde el lunes, el acuerdo de elaborar un instrumento internacional en dos años con reglas para 2028 y la oposición de Estados Unidos, Rusia e Israel.
