# mi-proyecto-ia

Ejemplos prácticos de integración con la API de Gemini en **Node.js** (ES Modules) utilizando el SDK oficial [`@google/genai`](https://www.npmjs.com/package/@google/genai) y carga nativa de variables de entorno:

1. **Consulta simple (`index.js`):** Instrucciones de sistema + generación de texto con `client.interactions.create`.
2. **Búsqueda semántica con Embeddings (`embeddings.js`):** Generación de vectores con `gemini-embedding-2`, cálculo de similitud de coseno y respuesta basada en contexto (mini-RAG).

## Estructura del proyecto

```text
mi-proyecto-ia/
├── .env.example
├── .gitignore
├── index.js
├── embeddings.js
├── package.json
└── package-lock.json
```

## Requisitos previos

- **Node.js** v20.6.0 o superior (para soporte nativo de `--env-file`).
- Una clave de API de Google AI Studio (`GEMINI_API_KEY`).

## Instalación y configuración

1. Clona el repositorio e instala las dependencias:

```bash
npm install
```

2. Crea tu archivo `.env` a partir de la plantilla `.env.example` y coloca tu API Key sin comillas:

```bash
cp .env.example .env
```

```env
GEMINI_API_KEY=pega_aqui_tu_api_key_sin_comillas
```

## Ejecución

### 1. Consulta simple (`index.js`)

```bash
node --env-file=.env index.js
# o también:
npm start
```

### 2. Consulta con Embeddings y Similitud de Coseno (`embeddings.js`)

```bash
node --env-file=.env embeddings.js
# o también:
npm run embeddings
```
