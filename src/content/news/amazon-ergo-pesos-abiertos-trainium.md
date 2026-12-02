---
title: "Amazon publicó Ergo con pesos abiertos a US$1 por millón de tokens"
description: "La licencia permite correrlo, modificarlo y redistribuirlo en productos comerciales, y el modo Turbo sobre Trainium3SR llega a 2.200 tokens por segundo."
pubDatetime: 2026-12-02T17:15:00-03:00
category: "ia"
tags: ["amazon", "aws", "modelos", "open-source", "regulacion-ia", "mercados"]
source:
  name: "Amazon"
  url: "https://www.aboutamazon.com/amazon-ergo"
---

El miércoles 2 de diciembre los pesos de Ergo ya circulaban y la industria seguía leyendo la ficha. Amazon había publicado el martes un transformer de mezcla de expertos de 1,1 billones de parámetros totales y 55.000 millones activos por token, descargable bajo licencia propia, y lo puso en Bedrock a US$1 y US$3 por millón de tokens de entrada y salida sobre Trainium3 [1](#ref-1). Lo que ordena la jornada no es el tamaño, que ya no sorprende a nadie, sino el precio y la vitrina: el mayor proveedor de nube del mundo empezó a vender un modelo de frontera propio, abierto y barato en el mismo lugar donde vende la infraestructura que lo corre. El contrapunto es interno: en la misma semana de re:Invent, la compañía recortó puestos en libros, Kindle, Amazon Business y recursos humanos [2](#ref-2).

## El tamaño no es la noticia; el precio sí

La ficha publicada el 1 de diciembre tiene tres datos que cambian la conversación del sector. El primero es la licencia: los pesos están en Hugging Face bajo la Amazon Ergo Open-Weights License, gratuita, y permiten correrlo, hacer fine-tuning, modificarlo, redistribuirlo y embeberlo en productos comerciales siempre que se respete la política de uso aceptable [1](#ref-1). El segundo es la velocidad: en Bedrock sobre Trainium3 el modelo entrega más de 400 tokens de salida por segundo, lo que la compañía describe como más del doble de rápido que modelos comparables, y en modo Turbo, sobre Trainium3SR, llega a 2.200 tokens por segundo [1](#ref-1). El modo Turbo quedó en preview limitado y su precio se anunciará después [1](#ref-1).

El tercero es el costo por tarea. En AI SWE el modelo promedia 14,3 minutos y US$1,41 por tarea, un 50% más rápido que Kimi K3.1 Pro y cerca de 10% más barato [1](#ref-1). La compañía estima además que su modelo base es 19,6 veces más eficiente en cómputo que Kimi K2 Base en código [1](#ref-1).

Sobre los benchmarks conviene ser literal. Amazon afirma que Ergo queda primero entre los modelos de pesos abiertos de Estados Unidos en las siete pruebas de código que reporta, y primero o segundo entre todos los abiertos que compara; en un set retenido de tareas reales de la compañía, de retail a diseño de chips, dice que supera a los abiertos que probó y a GPT-5.5 y Opus 4.8 [1](#ref-1). Son sus números, no una medición independiente. La infraestructura se armó desde cero en once meses, con 96% de goodput y sin picos de loss, y el modelo quedó disponible en Kiro el mismo día, con retención cero de datos en Bedrock [1](#ref-1).

El argumento que queda después de los números es simple: si un modelo de frontera se puede descargar gratis y correr a US$1 por millón de tokens de entrada sobre silicio propio, el sobreprecio de los pesos cerrados pierde su base técnica [1](#ref-1).

## La nube ahora vende el escáner y el ingeniero

AWS y OpenAI ampliaron su alianza el 1 de diciembre para llevar GPT-6 Cyber a Bedrock. El acceso va por niveles: los clientes elegibles entran a GPT-6 Cyber por Daybreak Red y a GPT-6 Sol y GPT-6 Luna por Daybreak Blue, mientras GPT-6.2 Cyber quedó anunciado para Bedrock y para OpenAI, y AWS planea usar ambos modelos de ciber en AWS Continuum para vulnerabilidades de código [3](#ref-3).

El incentivo tiene número: OpenAI aporta US$50.000 por cliente elegible de industrias de servicios esenciales, hasta un total de US$25 millones en créditos de AWS [3](#ref-3). La integración también: AWS Continuum quedó conectado a Daybreak, de modo que los escaneos bajo demanda que se envían desde Codex vuelven como recomendaciones de qué corregir [3](#ref-3). Y la parte que no se ve en un contrato: según la nota, es el primer caso en que un proveedor de nube y un laboratorio despliegan ingenieros forward-deployed de forma conjunta dentro del entorno del cliente, con equipos de AWS Forward Deployed Engineering, ProServe, OpenAI y la OpenAI Deployment Company [3](#ref-3).

OpenAI está en Bedrock desde junio de 2026 y, según Amazon, sus modelos crecieron más rápido que los de cualquier otro proveedor en menos de seis meses; entre los clientes figuran AlphaSense, Amgen, Autodesk, Box y JPMorgan Chase [3](#ref-3). Joseph Rozenfeld, vicepresidente de Ingeniería de AlphaSense, lo describió así: "With OpenAI's GPT-6.2 on Bedrock powering SuperAnalyst, our always-on agent, we are bringing frontier intelligence to the most high-stakes research, analysis, and end-to-end workflows our customers perform" [3](#ref-3).

La lógica comercial de los dos anuncios es la misma: la nube dejó de vender capacidad por hora y ahora vende el modelo, el escáner de vulnerabilidades y al ingeniero que lo instala dentro de la casa del cliente.

## Europa pasó de discutir la regla a aplicarla

El miércoles 2 de diciembre empezaron a aplicarse dos prohibiciones nuevas del artículo 5 del reglamento europeo de inteligencia artificial: los sistemas que generan o manipulan contenido íntimo o sexual sin consentimiento de una persona identificable, y los que generan material de abuso sexual infantil [2](#ref-2). La misma fecha cerró el plazo del artículo 50(2) para que los sistemas generativos anteriores a agosto de 2026 marquen sus salidas de forma legible por máquina [2](#ref-2).

Las dos piezas aparecieron el 1 de diciembre bajo un solo título en el análisis de Matheson, nuevas prácticas prohibidas y plazo de transparencia [4](#ref-4); el gobierno español lo comunicó como la entrada en vigor de la prohibición europea de generar deepfakes sexuales y pornografía infantil con IA [5](#ref-5).

La sanción que acompaña a las prácticas prohibidas llega hasta 35 millones de euros o 7% de la facturación mundial [2](#ref-2). Es el número que las áreas legales van a citar, pero el calendario pesa más: un sistema que ya estaba en el mercado antes de agosto de 2026 tenía hasta el miércoles para marcar sus salidas de forma legible por máquina. La fecha cae el mismo día en que la nube más grande puso precio a un modelo de frontera con pesos abiertos.

## El resto del día

- El S&P 500 cerró en 7.404,20 (+0,8%), el Nasdaq en 24.800,05 (+1,3%) y el Dow en 50.935,33 (+0,2%), con Nvidia y las acciones de IA empujando [6](#ref-6) [7](#ref-7) [8](#ref-8).
- Marvell reportó ingresos de US$3.160 millones, 52% más que un año antes, y la acción cayó 6% después del cierre; Okta creció 12% y perdió 8% [2](#ref-2).
- En OpenRouter, el gasto diario en modelos de Google superó por primera vez en 2026 al de Anthropic [2](#ref-2).
- Hut 8 firmó un arrendamiento de 18 años por US$7.200 millones con un desarrollador de modelos de frontera no identificado [2](#ref-2).
- Howard Lutnick se negó a testificar sobre exportaciones de chips y Marco Rubio dijo que Nvidia cooperará con cualquier investigación [2](#ref-2).
- AWS también anunció Trainium3SR, Greenlight, Context, Athena sobre DuckDB y Discovery Labs el 1 de diciembre [9](#ref-9).

## Qué sigue

- El jueves 3 de diciembre Jensen Huang declara en público ante el Comité de Banca del Senado, después de su testimonio cerrado del martes [2](#ref-2).
- El 11 de diciembre se recompone el Nasdaq-100, con Nebius defendiendo el puesto que CoreWeave perdería [2](#ref-2).
- El segundo trimestre de 2027 es la fecha en que Hut 8 espera terminar el centro de datos que arrendó [2](#ref-2).

## Relacionado

- [La semana en que la IA se abarató y el capital se asustó](/noticias/semana-ia-abarato-token-freno-capital/) — el precio por token instalado como variable central del negocio.
- [Anthropic abrió 34% arriba y Wall Street cerró su peor racha desde abril de 2024](/noticias/anthropic-abre-34-wall-street-cae/) — la rueda en que el mercado empezó a descontar el costo del cómputo.
- [Nvidia bate el trimestre, baja el margen y deja de vender en China](/noticias/nvidia-bate-trimestre-margen-deja-china/) — el trimestre récord que igual dejó al sector mirando el margen y no los ingresos.

## Bibliografía

1. <a id="ref-1"></a>Amazon — "Introducing Amazon Ergo". 1 dic 2026. [aboutamazon.com](https://www.aboutamazon.com/amazon-ergo) (leída completa). Usado para: la arquitectura de mezcla de expertos con 1,1 billones de parámetros totales y 55.000 millones activos por token; la Amazon Ergo Open-Weights License y sus permisos; los más de 400 tokens por segundo en Bedrock sobre Trainium3 a US$1 y US$3 por millón de tokens; el modo Turbo a 2.200 tokens por segundo sobre Trainium3SR en preview limitado y con precio por anunciar; el primer lugar entre los abiertos de Estados Unidos en las siete pruebas de código reportadas; los 14,3 minutos y US$1,41 por tarea en AI SWE; la eficiencia de 19,6 veces frente a Kimi K2 Base; los once meses de construcción y el 96% de goodput; y la disponibilidad en Kiro.
2. <a id="ref-2"></a>AI Weekly — "AI News Today", índice del 2 de diciembre de 2026. [aiweekly.co](https://aiweekly.co/ai-news-today) (leída completa). Usado para: los despidos de Amazon de la semana de re:Invent; las dos prohibiciones del artículo 5 que rigen desde el 2 de diciembre y el plazo del artículo 50(2); la multa de hasta 35 millones de euros o 7% de la facturación mundial; los resultados de Marvell y de Okta; el gasto de Google por encima de Anthropic en OpenRouter; el arrendamiento de Hut 8; la negativa de Lutnick a declarar, la cita del senador John Kennedy y la declaración de Rubio; el testimonio cerrado de Jensen Huang y la audiencia pública del 3 de diciembre; y la reconstitución del Nasdaq-100 del 11 de diciembre con Nebius y CoreWeave.
3. <a id="ref-3"></a>Amazon — "AWS and OpenAI partner to help enterprises secure, build, and scale AI", de Amazon Staff. 1 dic 2026. [aboutamazon.com](https://www.aboutamazon.com/news/aws/aws-openai-partnership-enterprise-ai) (leída completa). Usado para: el acceso a GPT-6 Cyber por Daybreak Red y a GPT-6 Sol y Luna por Daybreak Blue; el anuncio de GPT-6.2 Cyber; el uso previsto de ambos modelos de ciber en AWS Continuum; los US$50.000 por cliente elegible y el total de US$25 millones en créditos; la conexión de Continuum con Daybreak; el despliegue conjunto de ingenieros forward-deployed; la presencia de OpenAI en Bedrock desde junio de 2026 y sus clientes; y la cita de Joseph Rozenfeld.
4. <a id="ref-4"></a>Matheson — "The EU AI Act: new prohibited practices and transparency deadline", de Marie McGinley y Sarah Jayne Hanna. 1 dic 2026. [matheson.com](https://www.matheson.com/insights/the-eu-ai-act-new-prohibited-practices-and-transparency-deadline/) (sólo el titular). Usado para: la existencia de un análisis publicado el 1 de diciembre que reúne las nuevas prácticas prohibidas y el plazo de transparencia bajo un mismo título.
5. <a id="ref-5"></a>La Moncloa — "Entrada en vigor de la prohibición europea de generar 'deepfakes' sexuales y pornografía infantil con IA". 1 dic 2026. [lamoncloa.gob.es](https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/transformacion-digital-y-funcion-publica/paginas/2026/011226-entrada-vigor-prohibicion-deepfakes.aspx) (sólo el titular). Usado para: el anuncio del gobierno español de la entrada en vigor de la prohibición europea de generar deepfakes sexuales y pornografía infantil con IA.
6. <a id="ref-6"></a>The Associated Press, vía WTOP — "How major US stock indexes fared Tuesday 12/1/2026". 1 dic 2026. [wtop.com](https://wtop.com/national/2026/12/how-major-us-stock-indexes-fared-tuesday-12-1-2026/) (leída completa). Usado para: los cierres del 1 de diciembre con el S&P 500 en 7.404,20 (+0,8%), el Nasdaq en 24.800,05 (+1,3%) y el Dow en 50.935,33 (+0,2%).
7. <a id="ref-7"></a>Upstox — "NASDAQ, S&P 500, Dow Jones surge as Nvidia, AI-related stocks climb". 2 dic 2026. [upstox.com](https://upstox.com/news/market-news/us-stocks/nasdaq-s-and-p-500-dow-jones-surge-as-nvidia-ai-related-stocks-climb/article-204285/) (sólo el titular). Usado para: la subida de Nvidia y de las acciones ligadas a la IA en esa rueda.
8. <a id="ref-8"></a>Reuters, vía DevDiscourse — "US STOCKS-Wall St ends higher as bruised AI trade steadies", de Noel Randewich y Shashwat Chauhan. 1 dic 2026. [devdiscourse.com](https://www.devdiscourse.com/article/international/4014877-us-stocks-wall-st-ends-higher-as-bruised-ai-trade-steadies) (sólo el titular). Usado para: el cierre al alza de Wall Street en esa rueda.
9. <a id="ref-9"></a>Amazon — listado de noticias de AWS, entradas del 1 de diciembre de 2026. [aboutamazon.com](https://www.aboutamazon.com/news/aws) (sólo el titular). Usado para: los nombres de los anuncios de la tanda del 1 de diciembre, Trainium3SR, AWS Greenlight, AWS Context, Amazon Athena sobre DuckDB y Amazon Discovery Labs.
