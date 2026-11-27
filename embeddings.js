import { GoogleGenAI } from "@google/genai";

// 1. Inicializamos el cliente con la API Key del archivo .env
const client = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// 2. Constante con las instrucciones de comportamiento para la IA
const INSTRUCCIONES_IA = `
Eres un asistente oficial de atención a estudiantes.
Reglas obligatorias:
1. Responde siempre en español de forma clara y amable.
2. Responde ÚNICAMENTE usando la información del CONTEXTO proporcionado.
3. Si el contexto no tiene la respuesta, di que no tienes esa información.
`.trim();

// 3. Nuestra "Base de Datos" local de documentos para el ejemplo
const BASE_CONOCIMIENTO = [
  {
    titulo: "Horarios de clase",
    texto: "Las clases de programación se imparten de lunes a viernes de 8:00 AM a 12:00 PM.",
  },
  {
    titulo: "Pagos y mensualidades",
    texto: "El costo del curso es de 250 quetzales al mes y se puede pagar con tarjeta o transferencia.",
  },
  {
    titulo: "Requisitos de graduación",
    texto: "Para obtener el diploma debes entregar el proyecto final en Node.js y tener 80% de asistencia.",
  },
];

// 4. Función para convertir un texto en un vector numérico (Embedding)
async function crearEmbedding(texto) {
  const response = await client.models.embedContent({
    model: "gemini-embedding-2",
    contents: texto,
  });
  return response.embeddings[0].values;
}

// 5. Función matemática simple (Similitud de Coseno) para comparar qué tan parecidos son dos vectores
function calcularSimilitud(vectorA, vectorB) {
  let productoPunto = 0;
  let magnitudA = 0;
  let magnitudB = 0;

  for (let i = 0; i < vectorA.length; i++) {
    productoPunto += vectorA[i] * vectorB[i];
    magnitudA += vectorA[i] * vectorA[i];
    magnitudB += vectorB[i] * vectorB[i];
  }

  return productoPunto / (Math.sqrt(magnitudA) * Math.sqrt(magnitudB));
}

// 6. Flujo completo: Buscar con Embeddings + Responder con la IA
async function consultarConEmbeddings(preguntaUsuario) {
  try {
    console.log(`Pregunta del usuario: "${preguntaUsuario}"\n`);

    // A) Generamos el embedding de la pregunta (con el prefijo recomendado por Gemini Embedding 2)
    const vectorPregunta = await crearEmbedding(
      `task: question answering | query: ${preguntaUsuario}`
    );
    console.log("--- 1. EMBEDDING GENERADO ---");
    console.log(`Total de dimensiones del vector: ${vectorPregunta.length}`);
    console.log("Primeros 5 valores numéricos:", vectorPregunta.slice(0, 5), "\n");

    // B) Comparamos la pregunta contra cada documento de nuestra base de conocimiento
    let mejorDocumento = null;
    let mayorSimilitud = -1;

    console.log("--- 2. COMPARANDO SIGNIFICADO CON DOCUMENTOS ---");
    for (const doc of BASE_CONOCIMIENTO) {
      const vectorDoc = await crearEmbedding(`title: ${doc.titulo} | text: ${doc.texto}`);
      const similitud = calcularSimilitud(vectorPregunta, vectorDoc);
      console.log(`- [${doc.titulo}] -> Similitud: ${(similitud * 100).toFixed(2)}%`);

      if (similitud > mayorSimilitud) {
        mayorSimilitud = similitud;
        mejorDocumento = doc;
      }
    }

    console.log(`\nDocumento elegido: "${mejorDocumento.titulo}"\n`);

    // C) Enviamos el documento encontrado + la pregunta a la IA con nuestras INSTRUCCIONES_IA
    const interaction = await client.interactions.create({
      // Si "gemini-4-hydrogen" presenta alta demanda temporal (503), "gemini-3.6-flash" responde al instante
      model: "gemini-3.6-flash",
      system_instruction: INSTRUCCIONES_IA,
      input: `CONTEXTO: ${mejorDocumento.texto}\n\nPREGUNTA: ${preguntaUsuario}`,
    });

    console.log("--- 3. RESPUESTA FINAL DE LA IA ---");
    console.log(interaction.output_text);
  } catch (error) {
    console.error("Ocurrió un error:", error.message);
  }
}

// Nota cómo la pregunta usa palabras distintas ("precio", "aceptan") a las del documento ("costo", "pagar")
// pero el embedding entiende que significan lo mismo:
consultarConEmbeddings("¿Qué precio tiene la mensualidad y qué métodos aceptan?");
