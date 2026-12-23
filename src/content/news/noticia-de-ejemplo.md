---
title: "Título de la noticia, escrito como una afirmación concreta"
description: "Una línea: qué pasó y por qué importa. Es lo que se ve en la card y en el feed."
pubDatetime: 2026-02-18T09:00:00-03:00
category: "ia"
tags: ["ia", "modelos", "inferencia"]
source:
  name: "Nombre del medio"
  url: "https://example.com/nota-original"
draft: true
---

El lede va sin encabezado y abre con el día y la fecha, en un solo hilo y con no más de tres cifras: el martes 17 de febrero la empresa Example abrió los pesos de su modelo de 70.000 millones de parámetros y el precio público por millón de tokens cayó de 3 a 1,8 dólares en la misma jornada [1](#ref-1). La decisión no vino con un comunicado de marketing sino con una nota técnica de cuatro páginas, y es la primera vez que la compañía publica los pesos de un modelo que todavía vende por API. El movimiento importa menos por el modelo que por el precio: quien tiene un contrato anual firmado a la tarifa anterior queda pagando casi el doble que un cliente nuevo, y los contratos no se renegocian solos.

## El titular de la sección es una afirmación, no una etiqueta

Acá va la primera sección: una idea, sostenida por cifras que llevan su cita, en 100 a 360 palabras. La cita va dentro del párrafo y apunta a la entrada de la bibliografía que la sostiene [2](#ref-2). Nada de `## Contexto` ni `## Hechos clave`: el contexto se cuenta dentro de la prosa, no en un casillero aparte.

Si una noticia no aguanta una sección propia, no se fuerza: va como una línea de `El resto del día` o se cae.

## La segunda sección también es una afirmación

De una a tres secciones `##` alcanzan. Si el tema necesita cuatro, probablemente sean dos noticias distintas.

Cada afirmación que se pueda verificar lleva su número entre corchetes y el ítem correspondiente empieza con su ancla en la bibliografía. El orden de la bibliografía es el orden de primera cita.

## El resto del día

- Una línea por hecho secundario, con fecha y sin adjetivos de más.
- Entre tres y seis líneas, cada una de hasta 35 palabras.
- Lo que no entra acá y no aguanta sección se descarta.

## Qué sigue

- El 24 de febrero vence el plazo para que los clientes actuales migren al precio nuevo.
- El 3 de marzo el regulador europeo publica su guía sobre licencias abiertas.

## Relacionado

- [El trimestre batió y la guía de margen es la advertencia](/noticias/nvidia-bate-trimestre-margen-deja-china/) — el mismo problema de margen, contado desde el hardware.
- [La corrección dejó de ser una hipótesis](/noticias/sp-500-dow-correccion-ia-en-rojo/) — qué hizo el capital cuando el precio del cómputo se movió.

## Bibliografía

1. <a id="ref-1"></a>Example — "Abrimos los pesos del modelo 70B". 17 feb 2026.
   [example.com](https://example.com/nota-original) (leída completa). Usado para: el precio antes y
   después, y la fecha del anuncio.
2. <a id="ref-2"></a>Example — "Nota técnica: costo de inferencia del modelo 70B". 17 feb 2026.
   [example.com](https://example.com/nota-tecnica) (leída completa). Usado para: el costo de servir y
   el desglose por millón de tokens.

<!--
Cómo usar esta plantilla:

1. Copiala a src/content/news/<slug>.md y borrá este comentario.
2. El cuerpo son seis piezas en este orden: lede sin encabezado; de 1 a 3 secciones `##` con el
   titular como afirmación; `## El resto del día`; `## Qué sigue`; `## Relacionado`;
   `## Bibliografía`. Nada más.
3. Presupuesto: 900 a 1.250 palabras de cuerpo (piso 450, techo 1.300), lede de 110 a 150.
4. Cada cifra lleva `[n](#ref-n)` y el ítem n de la bibliografía empieza con `<a id="ref-n"></a>`,
   en orden de primera cita, máximo 12 entradas.
5. Los links de `## Relacionado` son root-relative y tienen que resolver a un archivo real.
6. Antes de publicar: `node scripts/check-news.mjs` y después `npm run lint`.
-->
