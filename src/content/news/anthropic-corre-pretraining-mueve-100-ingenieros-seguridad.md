---
title: "Anthropic corrió su pretraining seis semanas y movió 100 ingenieros a seguridad"
description: "Una auditoría interna asistida por Claude encontró más de 18.000 problemas de seguridad en la infraestructura propia del laboratorio."
pubDatetime: 2026-12-01T17:15:00-03:00
category: "ia"
tags: ["anthropic", "inteligencia-artificial", "seguridad", "mercados", "aws"]
source:
  name: "AI Weekly"
  url: "https://aiweekly.co/alerts/anthropic-delays-next-models-pretraining-six-weeks-reassigns-100-staff-from"
---

El martes 1 de diciembre Anthropic movió dos cosas a la vez: el calendario de su próximo modelo y el equipo que lo construye. La compañía corrió el pretraining de noviembre a enero, al menos seis semanas, y reasignó a más de 100 ingenieros de pretraining, aprendizaje por refuerzo e inferencia hacia alineamiento, seguridad, monitoreo y salvaguardas [1](#ref-1) [2](#ref-2). Dario Amodei escribió que la decisión "wasn't in response to any specific safety or security incidents" —no respondía a un incidente concreto— y que responde a un "higher standard of safety" [2](#ref-2). El número que sostiene la pausa es interno: una revisión asistida por Claude encontró más de 18.000 problemas de seguridad en la propia infraestructura de la compañía [2](#ref-2). Si en enero el progreso no alcanza, la pausa se extiende [3](#ref-3).

## El freno lo dictó una auditoría, no un incidente

La lectura fácil es que un laboratorio de frontera se asustó. La propia compañía descartó esa lectura: Amodei escribió que la decisión "wasn't in response to any specific safety or security incidents" y la atribuyó a un "higher standard of safety", es decir, a un estándar de seguridad más alto y no a un incidente [2](#ref-2). Lo que sí hubo fue una revisión interna asistida por Claude sobre sus propios sistemas, con más de 18.000 problemas de seguridad encontrados [2](#ref-2). Otra lectura de la misma noticia los describe como problemas ya corregidos; las dos formulaciones no son equivalentes y acá no se elige entre ellas, porque lo que ambas sostienen es el orden de magnitud y el hecho de que la revisión fue interna [2](#ref-2) [3](#ref-3).

La pausa tiene además una parte que no se ve en el calendario: la compañía está reemplazando dependencias de terceros por software construido por ella misma, para endurecer los sistemas que custodian los pesos del modelo [2](#ref-2). Un laboratorio que no confía en su cadena de proveedores para proteger lo que entrena tiene un problema distinto del de un modelo que sale tarde.

El argumento de fondo está en el texto que acompañó el anuncio, "We Must Pace the Frontier, Part 2", con cinco principios legislativos: evaluaciones de riesgo obligatorias, facultad de testeo para el gobierno, evaluadores embebidos dentro de los laboratorios, límites de velocidad para la auto-mejora recursiva y un ritmo coordinado entre laboratorios [2](#ref-2). Amodei fue explícito sobre el último punto: imaginó modelos que construyan a su sucesor, y el sucesor al siguiente, sin intervención ni comprensión humana, y escribió que cualquier empresa de IA que lo hiciera actuaría de forma peligrosa y desaconsejable [2](#ref-2).

La referencia externa que sostiene la prisa es una evaluación de noviembre citada por TechCrunch: el progreso de capacidades de Anthropic casi se duplicó en el último año, y la mayor parte de esa aceleración no vino de más cómputo [2](#ref-2). La I+D interna a menor escala sigue en marcha y, según la misma fuente, permitirá recuperar parte del retraso, aunque lejos de todo [2](#ref-2).

## La oficina era la pieza que a AWS le faltaba

El lunes 30 de noviembre AWS anunció Quick Docs, Quick Sheets y Quick Slides, tres aplicaciones de productividad con IA que convierten a AWS Quick en una suite con documentos, planillas y presentaciones propias en vez de un conector de servicios de terceros [4](#ref-4). El calendario es escalonado: Quick Docs entra en preview en diciembre de 2026, y Quick Sheets y Quick Slides en enero de 2027. Nada de eso es disponibilidad general al anuncio [4](#ref-4) [5](#ref-5).

El precio no cambia: los productos quedan dentro de los planes existentes, US$20 por usuario al mes en Professional y US$40 en Enterprise [4](#ref-4). Y los archivos se pueden importar y exportar en formatos de Word, Excel y PowerPoint, que es reconocer dónde está la base instalada que hay que capturar [5](#ref-5).

La prueba que la compañía pone sobre la mesa es doméstica: la tecnología bajo Quick Docs ya la usaban más de 150.000 empleados de Amazon al mes [5](#ref-5). La plataforma se había lanzado en octubre de 2025 como Quick Suite y se renombró AWS Quick en noviembre de 2026, así que la suite ofimática llega sobre un producto que ya tenía usuarios dentro de casa y ahora sale a disputar el documento, no el asistente que escribe al lado del documento [4](#ref-4).

## Noviembre cerró en verde y el imán fue la acción de Anthropic

Wall Street cerró noviembre con dos días seguidos al alza, la primera racha de ese tipo en tres semanas: el S&P 500 terminó en 7.344,73 (+0,6%), el Nasdaq Composite en 24.479,21 (+1,4%) y el Dow Jones en 50.823,73 (+0,1%) [6](#ref-6). Son los cierres del lunes 30 de noviembre, la última rueda que dejó un cierre publicado cuando se escribió esta nota: el 1 de diciembre no hubo un cierre disponible con el que compararlos, así que el mes se lee con la foto del lunes [6](#ref-6).

El impulso vino de Broadcom y Micron, que llevaron al Nasdaq a liderar la rueda, mientras el petróleo oscilaba dentro del mismo rango en el que está desde que empezó la guerra con Irán y los rendimientos del Tesoro quedaban mixtos. Europa bajó y Asia subió en general [6](#ref-6).

El nombre que ordenó la jornada fue el de la propia Anthropic: su acción sumó unos US$350.000 millones de capitalización en tres ruedas y apuntaba a un cierre récord el lunes, en lo que el blog de mercado de Yahoo Finance llamó el reencendido del trade de IA [7](#ref-7). El dato viene del blog en vivo y no de un cierre auditado por la compañía, y aun así mide algo que las noticias de producto no: un laboratorio puede frenar su frontera hacia adentro y seguir siendo el activo que el mercado compra hacia afuera.

Para dimensionar el mes, el S&P 500 quedó 7,3% arriba en el año y el Nasdaq 5,3% [6](#ref-6). No fue un noviembre de euforia: fue un noviembre malo que no alcanzó a borrar el año.

## El resto del día

- China empezó a exigir licencia de exportación para robots caminantes de 80 kilogramos o más desde el 29 de diciembre; los humanoides quedan excluidos [1](#ref-1).
- Ai2 publicó Olmicro, cinco modelos completamente abiertos de 275 a 2.700 millones de parámetros, con 1.707 checkpoints intermedios guardados cada 1.000 pasos [1](#ref-1).
- DoorDash bajó más de 98% el costo de sus proveedores de búsqueda en el sistema de comprensión de consultas sin perder precisión en producción [1](#ref-1).
- El ciberataque al Departamento de Trabajo y Pensiones británico cumplió cuatro días con los sistemas de pensiones y beneficios fuera de línea y 600 funcionarios adicionales en las líneas de atención [1](#ref-1).
- Oxford University Press eligió "slopaganda", mezcla de "AI slop" y propaganda, como palabra del año 2026, con un alza de uso de 1.300% en doce meses [1](#ref-1).

## Qué sigue

- El jueves 3 de diciembre, a las 10:00, Jensen Huang testifica ante el Comité de Banca del Senado en la audiencia sobre controles de exportación de IA [8](#ref-8).
- El 29 de diciembre entra en vigor la licencia china para exportar robots caminantes pesados [1](#ref-1).
- En enero vence el plazo que Anthropic se dio: si el progreso no alcanza, la pausa se extiende [3](#ref-3).

## Relacionado

- [Anthropic hizo la mayor IPO de la historia y el mercado no la celebró](/noticias/anthropic-mayor-ipo-historia-mercado-no-celebra/) — la salida a bolsa que puso a la compañía en el centro del mercado.
- [Nvidia bate el trimestre, baja el margen y deja de vender en China](/noticias/nvidia-bate-trimestre-margen-deja-china/) — el otro extremo del mismo debate: qué se puede exportar y a qué costo.
- [La semana en que la IA se abarató y el capital se asustó](/noticias/semana-ia-abarato-token-freno-capital/) — el precio por token y el freno de la inversión, los dos hilos que noviembre dejó abiertos.

## Bibliografía

1. <a id="ref-1"></a>AI Weekly — "AI news for Tuesday, December 1, 2026" (Daily AI Espresso). 1 dic 2026. [aiweekly.co](https://aiweekly.co/ai-news-today/edition/2026-12-01) (leída completa). Usado para: el retraso del pretraining de Anthropic y la reasignación de más de 100 empleados técnicos; la licencia de exportación china para robots caminantes desde el 29 de diciembre; Olmicro de Ai2 y sus 1.707 checkpoints; el gateway de DoorDash y la baja de más de 98% en costos; el ciberataque al DWP y los 600 funcionarios movilizados; y "slopaganda" como palabra del año de Oxford con un alza de 1.300%.
2. <a id="ref-2"></a>AI Weekly — "Anthropic Delays Pretraining Six Weeks, Shifts 100+ to Safety". 1 dic 2026. [aiweekly.co](https://aiweekly.co/alerts/anthropic-delays-next-models-pretraining-six-weeks-reassigns-100-staff-from) (leída completa: resumen de TechCrunch; el artículo original no se abrió). Usado para: la reasignación desde pretraining, aprendizaje por refuerzo e inferencia hacia alineamiento, seguridad, monitoreo y salvaguardas; las citas de Amodei sobre el estándar de seguridad y la auto-mejora recursiva; el reemplazo de dependencias de terceros por software interno para proteger los pesos; los cinco principios legislativos; y las más de 18.000 vulnerabilidades de la auditoría interna.
3. <a id="ref-3"></a>The Decoder — "Anthropic pauses frontier model releases and shifts over 100 staff to safety as Amodei pushes for AI legislation". 30 nov 2026. [the-decoder.com](https://the-decoder.com/anthropic-pauses-frontier-model-releases-and-shifts-over-100-staff-to-safety-as-amodei-pushes-for-ai-legislation) (sólo titular y entradilla). Usado para: la extensión de la pausa si en enero el progreso no alcanza, el lanzamiento de Claude Fable 5.2 y Claude Mythos 5.2 el 9 de noviembre y la formulación de los problemas de seguridad como ya corregidos.
4. <a id="ref-4"></a>TokenPost — "Amazon Web Services Unveils AI Apps to Challenge Microsoft Office". 1 dic 2026. [tokenpost.com](https://www.tokenpost.com/news/technology/64882) (leída completa). Usado para: el anuncio de Quick Docs, Quick Sheets y Quick Slides el 30 de noviembre; el preview de Quick Docs en diciembre y de Sheets y Slides en enero; los planes de US$20 y US$40; y la historia de Quick Suite renombrada AWS Quick.
5. <a id="ref-5"></a>ITLAB — "AWS Quick launches agentic office tools and HP AI". 1 dic 2026. [itlab.cl](https://itlab.cl/en/aws-quick-docs-sheets-slides-hybrid-ai-hp) (sólo titular y entradilla). Usado para: la importación y exportación en formatos de Word, Excel y PowerPoint y el uso de la tecnología de Quick Docs por más de 150.000 empleados de Amazon al mes.
6. <a id="ref-6"></a>The Associated Press, vía The Seattle Times — "How major US stock indexes fared Monday 11/30/2026". 30 nov 2026. [seattletimes.com](https://www.seattletimes.com/business/how-major-us-stock-indexes-fared-monday-11-30-2026) (sólo titular y entradilla). Usado para: los cierres del lunes 30 de noviembre, las variaciones del día y del año, la primera racha de dos días al alza del S&P 500 en tres semanas, el impulso de Broadcom y Micron y el contexto de petróleo, Tesoro, Europa y Asia.
7. <a id="ref-7"></a>Yahoo Finance — "Stock market today: Dow, S&P 500, Nasdaq rally to cap volatile month, Anthropic stock surges as AI trade reignites". 30 nov 2026. [finance.yahoo.com](https://finance.yahoo.com/markets/live/stock-market-today-monday-november-30-dow-sp-500-nasdaq-tech-crypto-141605527.html) (leída completa: entradas del blog en vivo). Usado para: los US$350.000 millones de capitalización que sumó Anthropic en tres ruedas y el cierre récord hacia el que apuntaba el lunes.
8. <a id="ref-8"></a>Admiral Markets — "Jensen Huang Congress Testimony: 1 December Date and Format". 1 dic 2026. [admiralmarkets.com](https://admiralmarkets.com/analytics/traders-blog/jensen-huang-congress-testimony-december-1-nvidia-stock) (sólo titular y entradilla). Usado para: la entrevista cerrada del 1 de diciembre con tres comisiones de la Cámara y el testimonio público del 3 de diciembre a las 10:00 ante el Comité de Banca del Senado.
