# mi-proyecto-ia

Ejemplo práctico de integración con la API de Gemini en **Node.js** (ES Modules) utilizando el SDK oficial [`@google/genai`](https://www.npmjs.com/package/@google/genai) y carga nativa de variables de entorno.

## Estructura del proyecto

```text
mi-proyecto-ia/
├── .env.example
├── .gitignore
├── index.js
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

Ejecuta el script cargando las variables del archivo `.env`:

```bash
node --env-file=.env index.js
```

O usando el script configurado en `package.json`:

```bash
npm start
```
