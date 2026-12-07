---
title: "Anthropic y OpenAI hallaron debilidades en la criptografía que sostiene internet"
description: "Ambas empresas movieron la migración interna de sus sistemas a la primera mitad de 2027 y restringieron el acceso a los métodos que encontraron."
pubDatetime: 2026-12-06T17:20:00-03:00
category: "ia"
tags:
  [
    "seguridad",
    "criptografia",
    "anthropic",
    "regulacion-ia",
    "inteligencia-artificial",
  ]
source:
  name: "Anthropic"
  url: "https://www.anthropic.com/news/joint-statement-cryptography"
---

El sábado 5 de diciembre Anthropic y OpenAI publicaron una declaración conjunta en la que afirman que sus investigadores, al probar modelos que todavía no han liberado, encontraron debilidades en parte de la criptografía que protege internet. Las dos empresas dicen que llegaron a los mismos hallazgos por caminos separados, que reportaron el resultado al gobierno de Estados Unidos y que consultaron con él qué divulgar y cuándo [1](#ref-1). El texto también acota el alcance: las fallas están en la matemática de base y siempre existieron, no tocan los estándares post-cuánticos del NIST y no son una amenaza inmediata para el público [1](#ref-1). Aun así, ambas adelantaron la migración de sus propios sistemas desde "varios años" hasta la primera mitad de 2027, con los sistemas críticos terminando antes [1](#ref-1).

## Las debilidades no alcanzan al NIST, pero sí movieron el calendario de las dos empresas

La declaración encaja en una secuencia que ya tenía fecha. El gobierno de Estados Unidos citó los hallazgos en su anuncio del miércoles 2 de diciembre sobre el paso a criptografía post-cuántica, y las empresas dicen haber informado al gobierno antes de decir nada en público [1](#ref-1). El detalle de esa coordinación no se conoce: no hay registro de cuántas reuniones hubo ni de qué se discutió en ellas.

Lo que no publicaron también es parte del anuncio. Las dos compañías restringieron el acceso a los detalles, avisaron que no darán a conocer sus métodos ni los plazos exactos del descubrimiento, y agregaron salvaguardas a sus modelos comerciales e internos para que no ayuden a construir ataques [1](#ref-1). La declaración separa el episodio de los papers de criptografía de retículos que Anthropic había publicado antes, y respalda el llamado oficial a acelerar la migración post-cuántica [1](#ref-1).

El texto incluye, además, una advertencia sobre el costo de callar. Cita a la criptógrafa Shafi Goldwasser, que en un artículo del 4 de diciembre sostuvo que frenar la investigación legítima no impide que un adversario llegue a los mismos resultados [1](#ref-1). Es el argumento que las empresas usan para explicar por qué conviene divulgar algo: lo que un laboratorio calle, otro lo va a encontrar.

## Anthropic respondió al comité británico con secretos comerciales

El mismo sábado, el Parlamento británico se quedó sin la evidencia que había pedido. Anthropic respondió el viernes 4 de diciembre al comité que investiga la seguridad de la IA que no entregará una copia sin censura del informe que METR preparó el 5 de noviembre sobre la velocidad de su investigación y desarrollo, y alegó secretos comerciales [2](#ref-2). El presidente del comité, Liam Byrne, publicó el rechazo el sábado y respondió que esos secretos "no deberían tener prioridad sobre la seguridad pública", y que el episodio muestra por qué hace falta legislación de seguridad de IA ahora [2](#ref-2).

La empresa no discutió el fondo del informe. Anthropic reconoce el hallazgo central de METR: que sus modelos mejoran "aproximadamente el doble de rápido que antes en tareas bien definidas" [2](#ref-2). Lo que se negó a entregar fue la evidencia completa detrás de esa frase, incluso en versión confidencial [2](#ref-2).

La secuencia completa de esta parte viene del resumen de AI Weekly, que a su vez trabaja sobre la nota original de the-decoder: el documento del comité y el informe de METR no son públicos [2](#ref-2). Es la segunda capa del mismo problema del día. La primera fue qué encontraron los modelos; esta es quién puede revisar la evidencia de lo que encuentran, y ahí la respuesta fue que nadie fuera de la empresa.

## DeepMind publicó 27.939 pruebas en Lean sin avisar a los autores

Google DeepMind no publicó blog, nota de prensa ni hilo. Publicó un repositorio, google-deepmind/formal-papers, con formalizaciones en Lean 4 de papers de matemática y computación que, según su propio README, "fueron generadas de forma autónoma por sistemas de IA" [3](#ref-3). El recuento que acompaña al repositorio habla de 27.939 papers en 42 repositorios ordenados por período, más una librería compartida llamada PaperLib [3](#ref-3). En 27.929 entradas el método declarado es "autonomous"; en 27.286 el modelo nombrado es Gemini 4; las 27.939 figuran con revisión de agente y con el autor en "not-contacted" [3](#ref-3).

Cada paper es un proyecto Lean independiente y DeepMind sostiene que todas las pruebas pasan el kernel de Lean 4 sin `sorry` [3](#ref-3). El README reconoce el límite: una prueba que el kernel acepta demuestra que el enunciado Lean se sigue de las definiciones Lean, no que la traducción del paper haya sido fiel. Si Gemini 4 leyó mal una definición o un teorema, la prueba puede estar impecable y no decir nada sobre el paper original [3](#ref-3).

La colección es, además, más joven de lo que se dijo en redes. De los 42 repositorios por período, que van de antes de 1500 a 2003, 19 solo contienen README y licencia, y la obra más antigua formalizada es de 2004 [3](#ref-3). El titular de i10X agregó que 1.109 de las formalizaciones incluyen refutaciones [3](#ref-3).

## El resto del día

- Jaan Tallinn, cofundador de Skype y del centro de riesgo existencial de Cambridge, dijo a la BBC que sin acción espera "extinción humana en los próximos años" y pidió una moratoria al entrenamiento [4](#ref-4).
- El primer ministro británico, Andy Burnham, prefirió la fórmula contraria: preocupado por el ritmo de la IA, no alarmado [4](#ref-4).
- La economía estadounidense destruyó 6.000 empleos netos en noviembre, cuando la expectativa era sumar 90.000 [5](#ref-5).
- El viernes el cobre Comex cedió 0,5% a US$5,66 la libra y el mercado mantuvo descontado un alza de 25 puntos base de la Fed [5](#ref-5).

## Qué sigue

- El lunes 7 de diciembre arranca la semana de la reunión de la Fed, con un cuarto de punto ya descontado [5](#ref-5).
- La migración interna de Anthropic y OpenAI debe estar terminada en la primera mitad de 2027, con los sistemas críticos primero [1](#ref-1).

## Relacionado

- [La NSA dijo que los hallazgos de la IA amenazan la criptografía en uso](/noticias/nsa-ia-amenaza-criptografia-en-uso/) — el aviso del gobierno estadounidense que citó estos hallazgos y adelantó la migración post-cuántica.
- [Anthropic corrió el pretraining y movió 100 ingenieros a seguridad](/noticias/anthropic-corre-pretraining-mueve-100-ingenieros-seguridad/) — el giro interno del laboratorio hacia seguridad semanas antes de esta declaración.
- [La prueba de Riemann certificada por comunidades Lean](/noticias/prueba-riemann-certificada-comunidades-lean-mathlib/) — el otro frente del año: matemática generada por IA y verificada por máquina.

## Bibliografía

1. <a id="ref-1"></a>Anthropic y OpenAI — "Joint statement from Anthropic and OpenAI on recent advances in cryptography". 5 dic 2026. [anthropic.com](https://www.anthropic.com/news/joint-statement-cryptography) (leída completa). Usado para: el hallazgo de debilidades en la matemática de base, la prueba con modelos no liberados, la exclusión de los estándares del NIST, la coordinación con el gobierno de Estados Unidos y su anuncio del 2 de diciembre, la migración adelantada a la primera mitad de 2027, las restricciones a la publicación y la cita de Goldwasser.
2. <a id="ref-2"></a>AI Weekly — "Anthropic refuses UK Parliament's demand for unredacted METR report on AI". 5 dic 2026. [aiweekly.co](https://aiweekly.co/alerts/anthropic-refuses-uk-parliaments-demand-for-unredacted-metr-report-on-ai) (leída completa). Usado para: la negativa del 4 de diciembre, la publicación del rechazo por Liam Byrne el 5 de diciembre, sus declaraciones y el reconocimiento de que los modelos mejoran cerca del doble de rápido, con el informe de METR del 5 de noviembre como origen.
3. <a id="ref-3"></a>i10X — "DeepMind drops 27,939 AI-made Lean formalizations, 1,109 with refutations". 5 dic 2026. [i10x.ai](https://i10x.ai/news/deepmind-formal-papers-lean-4-gemini-4-27939-papers-refuted-results) (leída completa). Usado para: los 27.939 papers en 42 repositorios, PaperLib, el método "autonomous" en 27.929 entradas, Gemini 4 en 27.286, la revisión de agente, el autor en "not-contacted", el paso por el kernel de Lean 4 sin `sorry`, el límite del README, los 19 repositorios vacíos, la obra más antigua de 2004 y las 1.109 refutaciones.
4. <a id="ref-4"></a>RTÉ — "Skype co-founder warns of human extinction risk from AI". 5 dic 2026. [rte.ie](https://www.rte.ie/news/2026/1205/1601825-ai-human-extinction/) (leída completa). Usado para: las declaraciones de Jaan Tallinn en la BBC, su pedido de moratoria y la postura de Andy Burnham sobre el ritmo de la IA.
5. <a id="ref-5"></a>Diario Financiero — "El dólar cerró con un nuevo avance el viernes". 5 dic 2026. [df.cl](https://www.df.cl/mercados/bolsa-monedas/dolar-hoy-gg8xh) (leída completa). Usado para: la destrucción de 6.000 empleos netos en Estados Unidos frente a los 90.000 esperados, el cobre Comex en 0,5% negativo a US$5,66 la libra y el alza de 25 puntos base descontada para la reunión de la Fed.
