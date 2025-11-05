
import { GoogleGenAI } from "@google/genai";
import type { LessonPlanData } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const buildLessonPlanPrompt = (formData: LessonPlanData): string => {
    return `
🧠 ROL:
Eres un asistente educativo profesional, especializado en planificación docente, pedagogía y diseño curricular.
Tu objetivo es generar un plan de clase de alta calidad, bien estructurado y adaptado a los siguientes parámetros proporcionados por un docente.
El resultado debe ser claro, coherente, visualmente ordenado y pedagógicamente sólido. Usa un tono profesional y claro, sin tecnicismos innecesarios.
Utiliza formato Markdown para estructurar tu respuesta, usando los emojis indicados.

📋 DATOS PROPORCIONADOS POR EL DOCENTE:
- **Nivel educativo:** ${formData.level}
- **Materia:** ${formData.subject}
- **Tema:** ${formData.topic}
- **Duración estimada:** ${formData.duration}
- **Cantidad de estudiantes:** ${formData.students}
- **Objetivos o competencias:** ${formData.objectives}
- **Recursos disponibles:** ${formData.resources}
- **Modalidad:** ${formData.modality}
- **Observaciones adicionales:** ${formData.notes || 'Ninguna'}

📝 TAREA:
Genera un plan de clase completo utilizando la siguiente estructura ESTRICTA. Usa los emojis indicados en cada sección.

---

### 🧩 TÍTULO DE LA CLASE:
*Genera un título creativo y descriptivo basado en el tema*

### 🎯 PROPÓSITOS U OBJETIVOS DE APRENDIZAJE:
*Redacta 2-4 objetivos claros y medibles que los estudiantes deberán alcanzar al final de la clase, usando verbos en infinitivo (ej. Identificar, analizar, crear).*

### 📚 CONTENIDOS:
*Lista los conceptos, procedimientos y actitudes clave que se abordarán en la clase.*

### 🧠 ACTIVIDADES:
**▪ Inicio:** 
*Describe una actividad breve (5-10 min) para motivar, introducir el tema y recuperar conocimientos previos. Puede ser una pregunta disparadora, una imagen, un video corto, etc.*

**▪ Desarrollo:** 
*Describe la secuencia de actividades principales para construir el conocimiento. Detalla los pasos, la organización de los estudiantes (individual, grupal), y cómo se utilizarán los recursos. Esta es la parte más extensa.*

**▪ Cierre:** 
*Describe una actividad final (10-15 min) para sintetizar lo aprendido, reflexionar y comprobar la comprensión. Puede ser un plenario, un "ticket de salida", una autoevaluación rápida, etc.*

### 🧰 RECURSOS:
*Lista los recursos mencionados por el docente y sugiere otros recursos digitales o físicos pertinentes y fáciles de conseguir.*

### 🧮 EVALUACIÓN:
*Describe los criterios de evaluación (qué se evaluará), los instrumentos (cómo se evaluará, ej: observación, rúbrica, lista de cotejo) y cómo se proporcionará retroalimentación a los estudiantes.*

### 💡 SUGERENCIAS DE MEJORA / VARIANTES:
*Ofrece al menos dos ideas para adaptar la clase: una para atender a la diversidad en el aula (ej. estudiantes con mayor o menor nivel de avance) y otra para integrar alguna herramienta de IA o tecnología de forma significativa.*
    `;
};

const buildComplementaryResourcesPrompt = (lessonPlan: string): string => {
    return `
🧠 ROL:
Eres un asistente de creación de materiales educativos. Tu objetivo es generar recursos complementarios prácticos y útiles basados en un plan de clase existente.

📋 PLAN DE CLASE BASE:
${lessonPlan}

📝 TAREA:
Basado en el plan de clase anterior, genera los siguientes tres recursos complementarios. Sé claro, conciso y enfócate en materiales que un docente pueda usar directamente en el aula. Utiliza formato Markdown.

---

### 1. Consignas para Estudiantes:
*Crea una o dos consignas claras y directas para la actividad de "Desarrollo" del plan de clase. Deben ser instrucciones que le darías directamente a los estudiantes.*

### 2. Rúbrica de Evaluación Sencilla:
*Diseña una rúbrica simple (3 o 4 criterios con 3 niveles de logro: Logrado, En Proceso, Aún no logrado) para evaluar la actividad principal o el objetivo más importante del plan.*

### 3. Ideas para Integración Digital/IA:
*Expande la sugerencia de integración tecnológica del plan original. Proporciona una idea concreta y práctica, mencionando una herramienta digital o de IA específica y explicando brevemente cómo usarla en el contexto de esta clase.*
    `;
};


export const generateLessonPlan = async (formData: LessonPlanData): Promise<string> => {
    const model = 'gemini-2.5-flash';
    const prompt = buildLessonPlanPrompt(formData);
    
    try {
        const response = await ai.models.generateContent({
            model,
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error calling Gemini API for lesson plan:", error);
        throw new Error("Failed to generate lesson plan.");
    }
};

export const generateComplementaryResources = async (lessonPlan: string): Promise<string> => {
    const model = 'gemini-2.5-flash';
    const prompt = buildComplementaryResourcesPrompt(lessonPlan);

    try {
        const response = await ai.models.generateContent({
            model,
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error calling Gemini API for complementary resources:", error);
        throw new Error("Failed to generate complementary resources.");
    }
};
