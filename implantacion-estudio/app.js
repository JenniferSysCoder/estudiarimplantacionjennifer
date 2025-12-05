/* ==========================================================
   TARJETAS DE ESTUDIO Y EXAMEN
   ========================================================== */

const cards = [
  // CONTROL DE VERSIONES
  {
    topic: "Control de Versiones",
    question: "¿Qué es el control de versiones?",
    answer:
      "Es un sistema que registra los cambios en archivos o proyectos, permitiendo ver el historial, restaurar versiones anteriores y trabajar en equipo sin sobrescribir el trabajo de otros.",
    options: [
      "Un editor de código para programar.",
      "Un sistema que registra cambios y permite volver a versiones anteriores.",
      "Un tipo de servidor web.",
      "Un gestor de bases de datos relacionales.",
    ],
    correctIndex: 1,
  },
  {
    topic: "Control de Versiones",
    question:
      "En un sistema de control de versiones, no es posible volver a una versión anterior del archivo. (V/F)",
    answer:
      "Falso. Justamente una de las funciones principales es poder regresar a versiones anteriores.",
    options: ["Verdadero", "Falso"],
    correctIndex: 1,
  },
  {
    topic: "Control de Versiones",
    question: "Git es un sistema de control de versiones distribuido. (V/F)",
    answer: "Verdadero. Git es un sistema de control de versiones distribuido.",
    options: ["Verdadero", "Falso"],
    correctIndex: 0,
  },
  {
    topic: "Control de Versiones",
    question:
      "¿Cuáles son los tres estados por los que pasa un archivo en Git?",
    answer:
      "Working directory (modificado), Staging area (preparado) y Repository (confirmado).",
    options: [
      "Editado, comprimido y enviado.",
      "Nueva versión, copia y backup.",
      "Working directory, Staging area y Repository.",
      "Producción, pruebas y desarrollo.",
    ],
    correctIndex: 2,
  },

  // RAMAS
  {
    topic: "Ramas",
    question: "¿Qué es una rama (branch) en Git?",
    answer:
      "Es una línea independiente de desarrollo que permite hacer cambios sin afectar la rama principal.",
    options: [
      "Un backup del servidor.",
      "Una copia de seguridad de la base de datos.",
      "Una línea independiente de desarrollo.",
      "Un tipo de archivo binario.",
    ],
    correctIndex: 2,
  },
  {
    topic: "Ramas",
    question:
      "Usar ramas hace imposible trabajar en equipo porque divide el código. (V/F)",
    answer: "Falso. Las ramas facilitan el trabajo en equipo.",
    options: ["Verdadero", "Falso"],
    correctIndex: 1,
  },

  // MERGE Y CONFLICTOS
  {
    topic: "Merge y Conflictos",
    question: "¿Qué es un merge en Git?",
    answer: "Es el proceso de combinar los cambios de una rama dentro de otra.",
    options: [
      "Eliminar commits.",
      "Fusionar cambios de una rama en otra.",
      "Crear una base de datos.",
      "Reiniciar el servidor.",
    ],
    correctIndex: 1,
  },
  {
    topic: "Merge y Conflictos",
    question:
      "Un conflicto de merge ocurre cuando Git no puede fusionar automáticamente. (V/F)",
    answer:
      "Verdadero. Los conflictos aparecen cuando los cambios son incompatibles.",
    options: ["Verdadero", "Falso"],
    correctIndex: 0,
  },

  // DOCKER
  {
    topic: "Docker",
    question: "¿Qué es Docker?",
    answer: "Es una plataforma para crear y ejecutar contenedores.",
    options: [
      "Un lenguaje de programación.",
      "Una plataforma de contenedores.",
      "Un sistema operativo.",
      "Un framework web.",
    ],
    correctIndex: 1,
  },
  {
    topic: "Docker",
    question:
      "Un contenedor Docker es una instancia en ejecución basada en una imagen. (V/F)",
    answer: "Verdadero. El contenedor es la ejecución de la imagen.",
    options: ["Verdadero", "Falso"],
    correctIndex: 0,
  },

  // CLOUD
  {
    topic: "Cloud Computing",
    question: "¿Qué es cloud computing?",
    answer: "Es la entrega de servicios de computación a través de Internet.",
    options: [
      "Guardar archivos en USB.",
      "Entrega de recursos por Internet.",
      "Instalar todo físicamente.",
      "Solo redes locales.",
    ],
    correctIndex: 1,
  },
  {
    topic: "Cloud Computing",
    question: "En cloud computing solo pagas por los recursos que usas. (V/F)",
    answer: "Verdadero. Es una de las ventajas.",
    options: ["Verdadero", "Falso"],
    correctIndex: 0,
  },

  // CI/CD
  {
    topic: "CI/CD",
    question: "¿Qué es Integración Continua (CI)?",
    answer:
      "Es integrar cambios frecuentemente y ejecutarlos con pruebas automáticas.",
    options: [
      "Actualizar hardware.",
      "Integrar cambios con pruebas automáticas.",
      "Evitar pruebas.",
      "Hacer commits mensualmente.",
    ],
    correctIndex: 1,
  },
  {
    topic: "CI/CD",
    question: "La Integración Continua busca detectar errores temprano. (V/F)",
    answer: "Verdadero. Permite detectar fallos lo antes posible.",
    options: ["Verdadero", "Falso"],
    correctIndex: 0,
  },
];

/* ==========================================================
   REFERENCIAS A ELEMENTOS DEL DOM
   ========================================================== */

const topicFilter = document.getElementById("topicFilter");
const studyView = document.getElementById("studyView");
const examView = document.getElementById("examView");

const questionText = document.getElementById("questionText");
const answerText = document.getElementById("answerText");
const topicTag = document.getElementById("topicTag");

const examQuestionText = document.getElementById("examQuestionText");
const examAnswerText = document.getElementById("examAnswerText");
const mcContainer = document.getElementById("mcContainer");
const mcOptionsDiv = document.getElementById("mcOptions");
const mcFeedback = document.getElementById("mcFeedback");
const topicTagExam = document.getElementById("topicTagExam");
const userAnswer = document.getElementById("userAnswer");

let filteredCards = [...cards];
let currentIndex = 0;
let currentExamIndex = 0;

/* ==========================================================
   UTILIDADES
   ========================================================== */

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

/* ==========================================================
   MODO ESTUDIO
   ========================================================== */

function renderStudyCard() {
  const card = filteredCards[currentIndex];
  questionText.textContent = card.question;
  answerText.innerHTML = card.answer;
  answerText.classList.add("hidden");
  topicTag.textContent = card.topic;
}

document.getElementById("toggleAnswerBtn").addEventListener("click", () => {
  answerText.classList.toggle("hidden");
});

document.getElementById("nextBtn").addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % filteredCards.length;
  renderStudyCard();
});

document.getElementById("prevBtn").addEventListener("click", () => {
  currentIndex =
    (currentIndex - 1 + filteredCards.length) % filteredCards.length;
  renderStudyCard();
});

document.getElementById("randomBtn").addEventListener("click", () => {
  currentIndex = Math.floor(Math.random() * filteredCards.length);
  renderStudyCard();
});

/* ==========================================================
   MODO EXAMEN
   ========================================================== */

function loadExamQuestion() {
  const list = filteredCards.length > 0 ? filteredCards : cards;

  currentExamIndex = Math.floor(Math.random() * list.length);

  const card = list[currentExamIndex];
  examQuestionText.textContent = card.question;
  examAnswerText.innerHTML = card.answer;
  examAnswerText.classList.add("hidden");
  userAnswer.value = "";
  topicTagExam.textContent = card.topic;

  mcContainer.classList.add("hidden");
  mcOptionsDiv.innerHTML = "";
  mcFeedback.textContent = "";

  if (card.options) {
    mcContainer.classList.remove("hidden");
    let optList = card.options.map((text, idx) => ({ text, idx }));
    shuffle(optList);

    optList.forEach((o) => {
      const label = document.createElement("label");
      label.className = "mc-option";
      label.innerHTML = `
        <input type="radio" name="mcOption" value="${o.idx}">
        ${o.text}
      `;
      mcOptionsDiv.appendChild(label);
    });
  }
}

document
  .getElementById("newQuestionBtn")
  .addEventListener("click", loadExamQuestion);

document.getElementById("showExamAnswerBtn").addEventListener("click", () => {
  examAnswerText.classList.remove("hidden");
});

document.getElementById("checkAnswerBtn").addEventListener("click", () => {
  examAnswerText.classList.remove("hidden");

  const card = filteredCards[currentExamIndex];
  if (!card.options) return;

  const sel = document.querySelector("input[name='mcOption']:checked");
  if (!sel) {
    mcFeedback.textContent = "Selecciona una opción.";
    return;
  }

  if (parseInt(sel.value) === card.correctIndex) {
    mcFeedback.textContent = "✔️ ¡Correcto!";
    mcFeedback.style.color = "#4ade80";
  } else {
    mcFeedback.textContent = "❌ Incorrecto.";
    mcFeedback.style.color = "#f87171";
  }
});

/* ==========================================================
   FILTRO DE TEMAS
   ========================================================== */

function initTopics() {
  const topics = [...new Set(cards.map((c) => c.topic))];
  topics.forEach((t) => {
    const opt = document.createElement("option");
    opt.value = t;
    opt.textContent = t;
    topicFilter.appendChild(opt);
  });
}

topicFilter.addEventListener("change", () => {
  if (topicFilter.value === "todos") {
    filteredCards = [...cards];
  } else {
    filteredCards = cards.filter((c) => c.topic === topicFilter.value);
  }
  currentIndex = 0;
  renderStudyCard();
  loadExamQuestion();
});

/* ==========================================================
   CAMBIO DE MODO
   ========================================================== */

document.getElementById("studyModeBtn").addEventListener("click", () => {
  studyView.classList.remove("hidden");
  examView.classList.add("hidden");
});

document.getElementById("examModeBtn").addEventListener("click", () => {
  studyView.classList.add("hidden");
  examView.classList.remove("hidden");
  loadExamQuestion();
});

/* ==========================================================
   INICIALIZACIÓN
   ========================================================== */

initTopics();
renderStudyCard();
loadExamQuestion();
