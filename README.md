# 🧩 Organizador Inteligente de Clases

**Organizador Inteligente de Clases** es una aplicación creada con **Google AI Studio**, diseñada para asistir a docentes en la **creación automática y profesional de planes de clase**.  
A través de un formulario simple, el usuario ingresa los datos básicos de su clase, y la aplicación genera un plan completo con objetivos, actividades, recursos y evaluación.

---

## 🧠 Características principales

- 📝 **Generación automática de planes de clase**
  - Crea planes personalizados según el nivel educativo, materia, tema y objetivos.
- 🎯 **Estructura pedagógica completa**
  - Incluye objetivos, contenidos, actividades (inicio, desarrollo y cierre), recursos y criterios de evaluación.
- 🔄 **Edición y regeneración**
  - Permite editar la información del formulario y regenerar un nuevo plan.
- 📦 **Descarga en PDF**
  - Exporta el plan final con formato profesional.
- 💡 **Recursos complementarios**
  - Genera consignas, rúbricas de evaluación e ideas para integrar tecnología o IA en el aula.
- 🌐 **Disponible en español**
  - Adaptado al contexto educativo latinoamericano.

---

## ⚙️ Cómo funciona

1. El usuario completa un **formulario** con la información de la clase:
   - Nivel educativo  
   - Materia o espacio curricular  
   - Tema o eje de la clase  
   - Duración y modalidad  
   - Objetivos y recursos disponibles  

2. La IA procesa los datos y genera un **plan completo y estructurado**.

3. El usuario puede:
   - Editar los datos para refinar el resultado.  
   - Descargar el plan en **PDF**.  
   - Crear nuevas clases o secuencias didácticas.

---

## 🧩 Ejemplo de salida

🧩 TÍTULO DE LA CLASE:
Introducción al Aprendizaje Automático

🎯 PROPÓSITOS:
Comprender los conceptos básicos del aprendizaje supervisado y no supervisado.

📚 CONTENIDOS:

Concepto de IA y Machine Learning

Ejemplos cotidianos de IA

Aplicaciones educativas

🧠 ACTIVIDADES:
▪ Inicio: Debate inicial sobre usos de IA en la vida diaria.
▪ Desarrollo: Presentación de ejemplos interactivos con imágenes y videos.
▪ Cierre: Reflexión grupal sobre ventajas y riesgos de la IA.

🧰 RECURSOS:
Computadoras, proyector, videos de YouTube, IA Studio.

🧮 EVALUACIÓN:
Participación, comprensión conceptual y aporte en la reflexión final.

💡 SUGERENCIAS:
Proponer actividades con herramientas IA simples como Teachable Machine.

yaml
Copiar código

---

## 🚀 Tecnologías utilizadas

- **Google AI Studio / Google AI Apps**
- **Node.js**
- **Gemini API**
- **Prompt Engineering**
- **Markdown / HTML (para estructura de salida)**
- **Exportación PDF**

---

## 🧩 Uso educativo

Esta aplicación está pensada para:
- Docentes de todos los niveles educativos  
- Estudiantes de profesorados  
- Capacitadores o formadores que diseñen clases o talleres  
- Escuelas que busquen incorporar IA en procesos pedagógicos

---

# ⚙️ Run and deploy your AI Studio app

Este repositorio contiene todo lo necesario para ejecutar la aplicación localmente.

👉 **Ver la app en AI Studio:**  
[https://ai.studio/apps/drive/1lwvBUsNiNt6eftg8ChyHT6u3yrmiy7U1](https://ai.studio/apps/drive/1lwvBUsNiNt6eftg8ChyHT6u3yrmiy7U1)

---

## 🖥️ Run Locally

**Prerequisitos:**  
- Node.js  
- Clave API de Gemini

1. Instalar dependencias:  
   ```bash
   npm install
Configurar la clave API en .env.local:

bash
Copiar código
GEMINI_API_KEY=tu_clave_aquí
Ejecutar la app:

bash
Copiar código
npm run dev
💡 Autor
Catriel Pardo
Desarrollador Web | Docente en Educación Técnica | Especialista en IA Educativa
📍 Córdoba, Argentina
🌐 LinkedIn · Portfolio

🧩 Licencia
Este proyecto se distribuye bajo licencia MIT, lo que permite su uso libre con fines educativos y de mejora continua.

“La planificación docente es una herramienta clave para la enseñanza; con IA, puede convertirse también en un espacio de creatividad y reflexión.”
