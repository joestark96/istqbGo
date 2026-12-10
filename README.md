# 🎯 Testingo - ISTQB® CTFL v4.0 (Estilo Duolingo)

Aplicación interactiva y gamificada construida con **Ionic + React + TypeScript** diseñada para estudiar y dominar la certificación oficial **ISTQB® Certified Tester Foundation Level (CTFL)**, desde los conceptos más básicos hasta el examen oficial y técnicas avanzadas de diseño de pruebas.

---

## ✨ Características Principales

### 🦉 1. Experiencia Gamificada Estilo Duolingo
- **Ruta de Aprendizaje (Learning Path)**: Árbol interactivo en zigzag dividido por Secciones y Unidades oficiales del Syllabus con lecciones, cofres de recompensa y estrellas.
- **Sistema de Vidas y Corazones (❤️ 5/5)**: Se regeneran con el tiempo o completando prácticas gratuitas y canjeando gemas.
- **Racha de Días (Streak 🔥)**: Seguimiento diario del hábito de estudio.
- **Gemas (💎) y Puntos de Experiencia (XP)**: Recompensas automáticas al superar lecciones.
- **Mascota QA "Testy"**: Un simpático robot-búho inspector QA interactivo con lupa y casco de seguridad que reacciona con expresiones de ánimo y festejo.
- **Efectos de Audio Nativos (Web Audio API)**: Campanillas de acierto, sonidos de selección, alertas de error y fanfarria de nivel completado sin depender de archivos de audio externos.
- **Confeti Festivo**: Animaciones de confeti al completar lecciones y aprobar simulacros.

### 📚 2. Tipos de Ejercicios Interactivos
- **Opción Múltiple Táctil**: Preguntas con justificación oficial del syllabus ISTQB CTFL v4.0.
- **Emparejar Pares (Matching Pairs)**: Conecta conceptos clave (ej. *Error*, *Defecto*, *Fallo*, *Retest*, *Regresión*).
- **Banco de Palabras (Word Bank)**: Ordena las fichas para armar los principios y definiciones exactas.
- **Desafíos Técnicos de Valores Límite (BVA Puzzle)**: Selecciona los valores de frontera válidos e inválidos en tiempo real.
- **Drawer de Retroalimentación Inmediata**: Explicaciones detalladas citando las normas y secciones oficiales del ISTQB.

### ⚔️ 3. Simulador Oficial de Examen ISTQB
- **Modo Examen Real**: 40 preguntas con ponderación K1, K2 y K3, cronómetro reglamentario de 60 minutos y umbral de aprobación del 65% (mínimo 26 aciertos).
- **Modo Rápido**: Test de 10 preguntas para repasos en cualquier momento.
- **Navegador de Preguntas**: Cuadrícula para saltar entre preguntas y marcarlas para revisión (`Flag`).
- **Certificado Virtual**: Al aprobar, genera la acreditación simbólica de preparación para el examen oficial.

### 📖 4. Glosario Oficial y Modo Flashcards
- Gran base de datos de términos oficiales con definiciones en español y su término correspondiente en inglés (*Test Oracle, Confirmation Testing, Regression, Statement Coverage*, etc.).
- Filtro por categorías del Syllabus.
- **Modo Fichas (Flashcards)**: Tarjetas giratorias interactivas para memorizar conceptos y ejemplos reales.

### 🏆 5. Ligas de Competencia y Perfil
- **Ligas QA**: Compite en divisiones (Bronce, Plata, Oro, Zafiro y Diamante) contra otros testers virtuales.
- **Insignias y Medallas**: Desbloquea logros por rachas, precisión del 100%, experiencia y simulacros aprobados.
- **Persistencia Local**: Guarda todo el avance, estadísticas y progreso en el dispositivo.

---

## 🚀 Cómo Ejecutar la Aplicación

### En el navegador web (Modo Desarrollo):
```bash
# Iniciar servidor de desarrollo Vite / Ionic
npm run dev
# o usando el CLI de Ionic:
ionic serve
```
Abre la URL local indicada (habitualmente `http://localhost:5173/`).

### Para compilar para producción:
```bash
npm run build
```

### Para exportar a Android o iOS (Capacitor):
El proyecto ya cuenta con la integración de Capacitor lista:
```bash
# Para Android:
npx cap add android
npx cap copy
npx cap open android

# Para iOS (en macOS):
npx cap add ios
npx cap copy
npx cap open ios
```

---

## 📑 Estructura del Código
- `src/pages/PathPage.tsx`: Ruta principal con el mapa de niveles, lecciones y cofres.
- `src/pages/LessonPage.tsx`: Pantalla interactiva de ejercicios con feedback y vidas.
- `src/pages/SimulatorPage.tsx`: Simulador de certificación ISTQB de 40 preguntas.
- `src/pages/GlossaryPage.tsx`: Glosario oficial con buscador y modo flashcards.
- `src/pages/LeaderboardPage.tsx`: Clasificación semanal de la Liga de QA.
- `src/pages/ProfilePage.tsx`: Perfil de usuario, estadísticas y medallas.
- `src/components/TestyMascot.tsx`: Mascota animada en SVG con múltiples estados emocionales.
- `src/components/FeedbackModal.tsx`: Drawer inferior verde/rojo estilo Duolingo.
- `src/components/LessonExercise/`: Componentes para cada modalidad de ejercicio.
- `src/data/syllabusData.ts`: Contenido completo de las 6 Unidades del Syllabus ISTQB CTFL v4.0.
- `src/services/soundService.ts`: Síntesis de audio mediante Web Audio API.
- `src/services/storageService.ts`: Almacenamiento reactivo de progreso, vidas, racha y gemas.

