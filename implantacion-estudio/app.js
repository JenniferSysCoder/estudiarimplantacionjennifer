// ==== DATA: Tarjetas ====
const cards = [
  // CONTROL DE VERSIONES (incluye V/F)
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
    question: "Menciona 3 problemas que resuelve el control de versiones.",
    answer:
      "<ul><li>Histórico de cambios (quién cambió qué y cuándo).</li><li>Colaboración entre varias personas.</li><li>Respaldo y recuperación de versiones.</li></ul>",
    options: [
      "Solo problemas de hardware.",
      "Solo gestión de memoria RAM.",
      "Histórico de cambios, colaboración y respaldo.",
      "Solo rendimiento de la red.",
    ],
    correctIndex: 2,
  },
  {
    topic: "Control de Versiones",
    question: "¿Qué tipos de sistemas de versionamiento existen?",
    answer:
      "Locales (por ejemplo RCS), centralizados (CVS, SVN) y distribuidos (Git, Mercurial).",
    options: [
      "Locales, binarios y de red.",
      "Locales, centralizados y distribuidos.",
      "Físicos, lógicos y virtuales.",
      "Monolíticos y microservicios.",
    ],
    correctIndex: 1,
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
  {
    topic: "Control de Versiones",
    question: "¿Qué hace el comando git add?",
    answer:
      "Pasa los archivos desde el working directory al staging area (los prepara para el commit).",
  },
  {
    topic: "Control de Versiones",
    question: "¿Qué hace el comando git commit?",
    answer:
      "Guarda los cambios preparados en el repositorio junto con un mensaje, creando un nuevo commit.",
  },
  {
    topic: "Control de Versiones",
    question: "¿Para qué sirve el comando git status?",
    answer:
      "Para ver el estado actual del repositorio: qué archivos están modificados, preparados o sin seguimiento.",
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
      "En un sistema de control de versiones, no es posible volver a una versión anterior del archivo. (V/F)",
    answer:
      "Falso. Justamente una de las funciones principales es poder regresar a versiones anteriores.",
    options: ["Verdadero", "Falso"],
    correctIndex: 1,
  },

  // RAMAS
  {
    topic: "Ramas",
    question: "¿Qué es una rama (branch) en Git?",
    answer:
      "Es una línea independiente de desarrollo que permite hacer cambios sin afectar la rama principal, por ejemplo main.",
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
    question: "Menciona dos ventajas de usar ramas.",
    answer:
      "<ul><li>Permiten desarrollo paralelo y trabajo en equipo.</li><li>Permiten experimentar sin romper el código estable.</li></ul>",
    options: [
      "Hacen que el código sea más lento.",
      "Permiten desarrollo paralelo y experimentación segura.",
      "Obligan a trabajar solo una persona.",
      "Destruyen el historial anterior.",
    ],
    correctIndex: 1,
  },
  {
    topic: "Ramas",
    question: "¿Para qué se suele usar la rama main?",
    answer:
      "Para mantener el código estable, listo para producción o para la versión principal de la aplicación.",
    options: [
      "Para almacenar código temporal sin revisar.",
      "Para guardar archivos personales del desarrollador.",
      "Para el código estable listo para producción.",
      "Para pruebas rápidas sin importancia.",
    ],
    correctIndex: 2,
  },
  {
    topic: "Ramas",
    question: "¿Qué tipo de rama es feature/login-usuario?",
    answer:
      "Es una rama de tipo feature, utilizada para desarrollar una nueva funcionalidad.",
  },
  {
    topic: "Ramas",
    question: "Comando para crear y cambiar a una nueva rama en un solo paso.",
    answer:
      "git checkout -b nombre-rama  (o git switch -c nombre-rama en versiones más nuevas).",
  },
  {
    topic: "Ramas",
    question: "¿Qué hace el comando git branch -d nombre-rama?",
    answer:
      "Elimina la rama local indicada, normalmente después de que ya fue fusionada.",
  },
  {
    topic: "Ramas",
    question:
      "La rama main debería contener el código más estable del proyecto. (V/F)",
    answer:
      "Verdadero. main normalmente representa la versión estable o de producción.",
    options: ["Verdadero", "Falso"],
    correctIndex: 0,
  },
  {
    topic: "Ramas",
    question:
      "Usar ramas hace imposible trabajar en equipo porque divide el código. (V/F)",
    answer:
      "Falso. Las ramas facilitan el trabajo en equipo y la integración ordenada de cambios.",
    options: ["Verdadero", "Falso"],
    correctIndex: 1,
  },

  // MERGE Y CONFLICTOS
  {
    topic: "Merge y Conflictos",
    question: "¿Qué es un merge en Git?",
    answer:
      "Es el proceso de combinar los cambios de una rama dentro de otra, unificando sus historiales.",
    options: [
      "Eliminar todos los commits.",
      "Fusionar cambios de una rama en otra.",
      "Crear una nueva base de datos.",
      "Apagar el servidor.",
    ],
    correctIndex: 1,
  },
  {
    topic: "Merge y Conflictos",
    question: "¿Cuándo ocurre un fast-forward merge?",
    answer:
      "Cuando la rama base no ha avanzado desde que se creó la otra rama; Git solo mueve el puntero hacia adelante.",
    options: [
      "Cuando hay muchos conflictos.",
      "Cuando la rama base cambió mucho.",
      "Cuando la rama base no cambió y se puede avanzar directo.",
      "Cuando se borra el repositorio.",
    ],
    correctIndex: 2,
  },
  {
    topic: "Merge y Conflictos",
    question: "¿Qué es un three-way merge?",
    answer:
      "Es un merge donde ambas ramas avanzaron de forma independiente y Git crea un commit de fusión adicional.",
  },
  {
    topic: "Merge y Conflictos",
    question: "¿Cuándo ocurre un conflicto de merge?",
    answer:
      "Cuando Git no puede fusionar automáticamente porque, por ejemplo, se modificaron las mismas líneas en dos ramas.",
    options: [
      "Solo cuando el repositorio es muy grande.",
      "Cuando dos personas editan exactamente las mismas líneas de código.",
      "Cuando se hace git status.",
      "Nunca, Git siempre resuelve todo solo.",
    ],
    correctIndex: 1,
  },
  {
    topic: "Merge y Conflictos",
    question:
      "¿Qué significan los marcadores <<<<<, ======= y >>>>>> en un archivo?",
    answer:
      "Indican el inicio de la versión actual (HEAD), la separación de versiones y el final de la versión de la otra rama en un conflicto.",
  },
  {
    topic: "Merge y Conflictos",
    question: "Pasos básicos para resolver un conflicto de merge.",
    answer:
      "<ul><li>Abrir el archivo con conflicto.</li><li>Elegir qué partes de cada versión mantener.</li><li>Eliminar los marcadores de conflicto.</li><li>Hacer git add y luego git commit.</li></ul>",
  },
  {
    topic: "Merge y Conflictos",
    question:
      "Un conflicto de merge ocurre cuando Git no puede fusionar automáticamente los cambios de dos ramas. (V/F)",
    answer:
      "Verdadero. Los conflictos aparecen cuando los cambios son incompatibles.",
    options: ["Verdadero", "Falso"],
    correctIndex: 0,
  },
  {
    topic: "Merge y Conflictos",
    question:
      "Cuando hay un conflicto, Git siempre elige automáticamente la mejor versión. (V/F)",
    answer:
      "Falso. El programador debe resolver manualmente qué versión conservar.",
    options: ["Verdadero", "Falso"],
    correctIndex: 1,
  },

  // WORKFLOWS
  {
    topic: "Workflows",
    question: "¿Qué es Git Flow a nivel general?",
    answer:
      "Es un flujo de trabajo basado en ramas main, develop, feature, release y hotfix para organizar mejor el desarrollo.",
    options: [
      "Una base de datos en la nube.",
      "Un sistema operativo.",
      "Un flujo de ramas para organizar el desarrollo.",
      "Un lenguaje de programación.",
    ],
    correctIndex: 2,
  },
  {
    topic: "Workflows",
    question: "¿Para qué sirve la rama develop en Git Flow?",
    answer:
      "Sirve como rama principal de desarrollo donde se integran las nuevas funcionalidades antes de pasar a producción.",
  },
  {
    topic: "Workflows",
    question: "¿Qué es un Feature Branch Workflow?",
    answer:
      "Es un flujo donde cada cambio o funcionalidad se desarrolla en una rama independiente y luego se integra por medio de un Pull Request.",
  },
  {
    topic: "Workflows",
    question: "¿Qué es un Forking Workflow?",
    answer:
      "Es un modelo muy usado en open source donde cada desarrollador trabaja en su propio repositorio (fork) y propone cambios al repositorio principal mediante Pull Requests.",
  },

  // DOCKER
  {
    topic: "Docker",
    question: "¿Qué es Docker?",
    answer:
      "Es una plataforma para crear y ejecutar contenedores, que son paquetes ligeros con una aplicación y sus dependencias.",
    options: [
      "Un lenguaje de programación.",
      "Un sistema de virtualización basado en máquinas virtuales pesadas.",
      "Una plataforma para crear y ejecutar contenedores.",
      "Una red social para programadores.",
    ],
    correctIndex: 2,
  },
  {
    topic: "Docker",
    question: "¿Qué es una imagen en Docker?",
    answer:
      "Es una plantilla inmutable de solo lectura que contiene todo lo necesario para ejecutar uno o varios contenedores.",
  },
  {
    topic: "Docker",
    question: "¿Qué es un contenedor en Docker?",
    answer:
      "Es una instancia en ejecución creada a partir de una imagen, aislada del sistema host.",
    options: [
      "Un archivo comprimido.",
      "Una máquina virtual completa.",
      "Una instancia en ejecución basada en una imagen.",
      "Una copia de respaldo del servidor.",
    ],
    correctIndex: 2,
  },
  {
    topic: "Docker",
    question: "Comando para ver las imágenes locales en Docker.",
    answer: "docker images",
  },
  {
    topic: "Docker",
    question: "Comando para ver los contenedores en ejecución.",
    answer: "docker ps",
  },
  {
    topic: "Docker",
    question: "Comando básico para ejecutar un contenedor.",
    answer:
      "docker run nombre_imagen  (con más opciones como -d, -p, etc. según sea necesario).",
  },
  {
    topic: "Docker",
    question:
      "Un contenedor Docker es una instancia en ejecución basada en una imagen. (V/F)",
    answer: "Verdadero. El contenedor es la ejecución de la imagen.",
    options: ["Verdadero", "Falso"],
    correctIndex: 0,
  },
  {
    topic: "Docker",
    question:
      "Las imágenes de Docker son mutables: cambian cada vez que corre el contenedor. (V/F)",
    answer:
      "Falso. Las imágenes son inmutables; lo que cambia es el contenedor.",
    options: ["Verdadero", "Falso"],
    correctIndex: 1,
  },

  // DOCKERFILE / IMÁGENES PERSONALIZADAS
  {
    topic: "Dockerfile",
    question: "¿Qué es un Dockerfile?",
    answer:
      "Es un archivo de texto que contiene las instrucciones que Docker usa para construir automáticamente una imagen personalizada.",
    options: [
      "Un archivo de configuración de la red.",
      "Un archivo que contiene instrucciones para construir una imagen de Docker.",
      "Una base de datos SQL.",
      "Un ejecutable del sistema operativo.",
    ],
    correctIndex: 1,
  },
  {
    topic: "Dockerfile",
    question: "¿Para qué sirve la instrucción FROM en un Dockerfile?",
    answer:
      "Define la imagen base a partir de la cual se construirá la nueva imagen.",
  },
  {
    topic: "Dockerfile",
    question: "¿Para qué sirve la instrucción WORKDIR?",
    answer:
      "Establece el directorio de trabajo dentro del contenedor donde se ejecutarán el resto de comandos.",
  },
  {
    topic: "Dockerfile",
    question: "¿Qué hace la instrucción COPY en un Dockerfile?",
    answer:
      "Copia archivos o carpetas desde el sistema host al sistema de archivos del contenedor.",
  },
  {
    topic: "Dockerfile",
    question: "Menciona una buena práctica al escribir Dockerfiles.",
    answer:
      "Utilizar imágenes base ligeras, aprovechar el cache de capas, minimizar el número de capas y usar un archivo .dockerignore.",
  },

  // DOCKER VOLÚMENES Y REDES
  {
    topic: "Docker Volúmenes y Redes",
    question: "¿Qué es un volumen en Docker?",
    answer:
      "Es un mecanismo de almacenamiento gestionado por Docker que permite persistir datos fuera de la vida del contenedor.",
    options: [
      "Un proceso del sistema.",
      "Una carpeta temporal que se borra al apagar el contenedor.",
      "Un mecanismo para persistir datos fuera del contenedor.",
      "Una red entre contenedores.",
    ],
    correctIndex: 2,
  },
  {
    topic: "Docker Volúmenes y Redes",
    question: "¿Qué es un bind mount?",
    answer:
      "Es un tipo de montaje donde se mapea una carpeta del host directamente dentro del contenedor.",
  },
  {
    topic: "Docker Volúmenes y Redes",
    question: "Menciona un tipo de red en Docker.",
    answer: "Bridge (por defecto), Host o None.",
  },

  // CLOUD COMPUTING
  {
    topic: "Cloud Computing",
    question: "¿Qué es cloud computing?",
    answer:
      "Es la entrega de servicios de computación (servidores, almacenamiento, bases de datos, redes, software, etc.) a través de Internet.",
    options: [
      "Guardar archivos en un USB.",
      "La entrega de recursos de computación por Internet, bajo demanda.",
      "Instalar todo en tu propio servidor físico.",
      "Usar solo redes locales.",
    ],
    correctIndex: 1,
  },
  {
    topic: "Cloud Computing",
    question: "Menciona tres características esenciales del cloud computing.",
    answer:
      "<ul><li>Autoservicio bajo demanda.</li><li>Amplio acceso a la red.</li><li>Resource pooling, elasticidad rápida o servicio medido.</li></ul>",
  },
  {
    topic: "Cloud Computing",
    question: "¿Qué es IaaS?",
    answer:
      "Infraestructura como servicio: el proveedor ofrece servidores virtuales, redes y almacenamiento; el cliente administra el sistema operativo y las aplicaciones.",
    options: [
      "Solo correo electrónico en la nube.",
      "Infraestructura como servicio: el proveedor da recursos básicos (servidores, red, almacenamiento).",
      "Software como servicio para usuarios finales.",
      "Plataforma completa para desplegar código sin preocuparse por la infraestructura.",
    ],
    correctIndex: 1,
  },
  {
    topic: "Cloud Computing",
    question: "¿Qué es PaaS?",
    answer:
      "Plataforma como servicio: el proveedor gestiona infraestructura y plataforma y el cliente solo se enfoca en su código y datos.",
  },
  {
    topic: "Cloud Computing",
    question: "¿Qué es SaaS?",
    answer:
      "Software como servicio: el usuario solo usa la aplicación completa por Internet, sin gestionar infraestructura ni plataforma.",
    options: [
      "Instalar un servidor en tu propia casa.",
      "Un programa que solo corre en local.",
      "Software que se consume como servicio a través de Internet.",
      "Un compilador de código abierto.",
    ],
    correctIndex: 2,
  },
  {
    topic: "Cloud Computing",
    question: "¿Qué proveedor de nube es líder del mercado?",
    answer: "Amazon Web Services (AWS).",
  },
  {
    topic: "Cloud Computing",
    question:
      "En cloud computing, solo pagas por los recursos que usas si el modelo es de pago por uso (pay-as-you-go). (V/F)",
    answer:
      "Verdadero. Una de las ventajas de la nube es el modelo de pago por uso.",
    options: ["Verdadero", "Falso"],
    correctIndex: 0,
  },
  {
    topic: "Cloud Computing",
    question:
      "SaaS significa que el cliente administra directamente la infraestructura física. (V/F)",
    answer:
      "Falso. En SaaS el proveedor administra todo; el usuario solo usa la aplicación.",
    options: ["Verdadero", "Falso"],
    correctIndex: 1,
  },

  // CI/CD
  {
    topic: "CI/CD",
    question: "¿Qué es Integración Continua (CI)?",
    answer:
      "Es la práctica de integrar cambios de código con frecuencia en un repositorio central donde se ejecutan pruebas automáticas para detectar errores temprano.",
    options: [
      "Actualizar el hardware del servidor cada año.",
      "Integrar cambios de código frecuentemente con pruebas automáticas.",
      "Hacer commits una vez al año.",
      "Solo desplegar a producción sin probar.",
    ],
    correctIndex: 1,
  },
  {
    topic: "CI/CD",
    question: "¿Qué es Despliegue Continuo (CD)?",
    answer:
      "Es la práctica de automatizar el despliegue de las versiones validadas hacia entornos de prueba o producción de forma rápida y frecuente.",
  },
  {
    topic: "CI/CD",
    question: "Menciona dos herramientas de CI/CD.",
    answer: "Jenkins, GitHub Actions, GitLab CI, CircleCI o Travis CI.",
    options: [
      "PowerPoint y Excel.",
      "Jenkins y GitHub Actions.",
      "WhatsApp y Telegram.",
      "Chrome y Firefox.",
    ],
    correctIndex: 1,
  },
  {
    topic: "CI/CD",
    question:
      "La Integración Continua (CI) busca detectar errores lo más tarde posible en el ciclo de desarrollo. (V/F)",
    answer:
      "Falso. CI busca detectar errores lo más temprano posible integrando y probando con frecuencia.",
    options: ["Verdadero", "Falso"],
    correctIndex: 1,
  },
  {
    topic: "CI/CD",
    question:
      "El Despliegue Continuo (CD) intenta automatizar el paso del código probado hacia producción. (V/F)",
    answer: "Verdadero. CD automatiza los despliegues a distintos entornos.",
    options: ["Verdadero", "Falso"],
    correctIndex: 0,
  },
];

// ==== LÓGICA GENERAL ====
const topicFilter = document.getElementById("topicFilter");
const cardIndexSpan = document.getElementById("cardIndex");
const cardTotalSpan = document.getElementById("cardTotal");

const studyView = document.getElementById("studyView");
const examView = document.getElementById("examView");
const studyModeBtn = document.getElementById("studyModeBtn");
const examModeBtn = document.getElementById("examModeBtn");

// Estudio
const questionText = document.getElementById("questionText");
const answerText = document.getElementById("answerText");
const toggleAnswerBtn = document.getElementById("toggleAnswerBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const randomBtn = document.getElementById("randomBtn");
const topicTag = document.getElementById("topicTag");
const topicInfo = document.getElementById("topicInfo");
const progressFill = document.getElementById("progressFill");

// Examen
const topicTagExam = document.getElementById("topicTagExam");
const examQuestionText = document.getElementById("examQuestionText");
const examAnswerText = document.getElementById("examAnswerText");
const userAnswer = document.getElementById("userAnswer");
const checkAnswerBtn = document.getElementById("checkAnswerBtn");
const newQuestionBtn = document.getElementById("newQuestionBtn");
const showExamAnswerBtn = document.getElementById("showExamAnswerBtn");

const mcContainer = document.getElementById("mcContainer");
const mcOptionsDiv = document.getElementById("mcOptions");
const mcFeedback = document.getElementById("mcFeedback");

let filteredCards = [...cards];
let currentIndex = 0;
let answerVisible = false;
let currentExamIndex = 0;

// Inicializar filtro de temas
function initTopics() {
  const topics = Array.from(new Set(cards.map((c) => c.topic))).sort();
  topics.forEach((topic) => {
    const opt = document.createElement("option");
    opt.value = topic;
    opt.textContent = topic;
    topicFilter.appendChild(opt);
  });
}

// PROGRESO (modo estudio)
function updateProgress() {
  const total = filteredCards.length || 1;
  const percentage = ((currentIndex + 1) / total) * 100;
  progressFill.style.width = `${percentage}%`;
  cardIndexSpan.textContent = total === 0 ? 0 : currentIndex + 1;
  cardTotalSpan.textContent = total;
  if (filteredCards.length > 0) {
    topicInfo.textContent = filteredCards[currentIndex].topic;
  } else {
    topicInfo.textContent = "";
  }
}

// RENDER ESTUDIO
function renderCard() {
  if (filteredCards.length === 0) {
    questionText.textContent = "No hay tarjetas para este filtro.";
    answerText.innerHTML = "";
    topicTag.textContent = "Sin tarjetas";
    toggleAnswerBtn.disabled = true;
    prevBtn.disabled = true;
    nextBtn.disabled = true;
    randomBtn.disabled = true;
    progressFill.style.width = "0%";
    cardIndexSpan.textContent = 0;
    cardTotalSpan.textContent = 0;
    topicInfo.textContent = "";
    return;
  }

  toggleAnswerBtn.disabled = false;
  prevBtn.disabled = false;
  nextBtn.disabled = false;
  randomBtn.disabled = false;

  const card = filteredCards[currentIndex];
  questionText.textContent = card.question;
  answerText.innerHTML = card.answer;
  topicTag.textContent = card.topic;
  answerVisible = false;
  answerText.classList.add("hidden");
  toggleAnswerBtn.textContent = "Mostrar respuesta";
  updateProgress();
}

// FILTRO POR TEMA
function setFilter() {
  const value = topicFilter.value;
  if (value === "todos") {
    filteredCards = [...cards];
  } else {
    filteredCards = cards.filter((c) => c.topic === value);
  }
  currentIndex = 0;
  renderCard();
  if (!examView.classList.contains("hidden")) {
    newExamQuestion();
  }
}

function showNext() {
  if (filteredCards.length === 0) return;
  currentIndex = (currentIndex + 1) % filteredCards.length;
  renderCard();
}

function showPrev() {
  if (filteredCards.length === 0) return;
  currentIndex =
    (currentIndex - 1 + filteredCards.length) % filteredCards.length;
  renderCard();
}

function showRandom() {
  if (filteredCards.length === 0) return;
  let newIndex = currentIndex;
  if (filteredCards.length > 1) {
    while (newIndex === currentIndex) {
      newIndex = Math.floor(Math.random() * filteredCards.length);
    }
  } else {
    newIndex = 0;
  }
  currentIndex = newIndex;
  renderCard();
}

function toggleAnswer() {
  answerVisible = !answerVisible;
  if (answerVisible) {
    answerText.classList.remove("hidden");
    toggleAnswerBtn.textContent = "Ocultar respuesta";
  } else {
    answerText.classList.add("hidden");
    toggleAnswerBtn.textContent = "Mostrar respuesta";
  }
}

// ===== LÓGICA EXAMEN =====
function renderMcOptions(card) {
  mcOptionsDiv.innerHTML = "";
  mcFeedback.textContent = "";
  if (!card.options || !Array.isArray(card.options)) {
    mcContainer.classList.add("hidden");
    return;
  }
  mcContainer.classList.remove("hidden");

  // Creamos copia con índice original y la mezclamos (para aleatoriedad de orden)
  const opts = card.options.map((text, originalIndex) => ({
    text,
    originalIndex,
  }));
  for (let i = opts.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [opts[i], opts[j]] = [opts[j], opts[i]];
  }

  opts.forEach((obj) => {
    const label = document.createElement("label");
    label.className = "mc-option";
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "mcOption";
    // Guardamos el índice ORIGINAL como value
    input.value = obj.originalIndex;
    const span = document.createElement("span");
    span.textContent = obj.text;
    label.appendChild(input);
    label.appendChild(span);
    mcOptionsDiv.appendChild(label);
  });
}

function newExamQuestion() {
  const source = filteredCards.length > 0 ? filteredCards : cards;
  if (source.length === 0) {
    examQuestionText.textContent = "No hay preguntas disponibles.";
    examAnswerText.innerHTML = "";
    topicTagExam.textContent = "Sin tarjetas";
    mcContainer.classList.add("hidden");
    return;
  }
  let newIdx = currentExamIndex;
  if (source.length > 1) {
    while (newIdx === currentExamIndex) {
      newIdx = Math.floor(Math.random() * source.length);
    }
  } else {
    newIdx = 0;
  }
  currentExamIndex = newIdx;
  const card = source[currentExamIndex];
  examQuestionText.textContent = card.question;
  examAnswerText.innerHTML = card.answer;
  topicTagExam.textContent = card.topic;
  examAnswerText.classList.add("hidden");
  userAnswer.value = "";
  renderMcOptions(card);
}

function showExamAnswer() {
  examAnswerText.classList.remove("hidden");
}

function checkAnswer() {
  // Mostrar siempre la respuesta correcta
  examAnswerText.classList.remove("hidden");

  // Si hay opción múltiple, verificar selección
  const card = (filteredCards.length > 0 ? filteredCards : cards)[
    currentExamIndex
  ];
  if (card.options && Array.isArray(card.options)) {
    const selected = document.querySelector('input[name="mcOption"]:checked');
    if (!selected) {
      mcFeedback.textContent = "Selecciona una opción para comprobar.";
      mcFeedback.classList.remove("mc-correct", "mc-wrong");
      return;
    }
    const idx = parseInt(selected.value, 10); // índice ORIGINAL
    if (idx === card.correctIndex) {
      mcFeedback.textContent = "✅ ¡Correcto!";
      mcFeedback.classList.add("mc-correct");
      mcFeedback.classList.remove("mc-wrong");
    } else {
      mcFeedback.textContent =
        "❌ No es la opción correcta. Revisa la respuesta y compárala.";
      mcFeedback.classList.add("mc-wrong");
      mcFeedback.classList.remove("mc-correct");
    }
  }
}

// CAMBIO DE MODO
function setMode(mode) {
  if (mode === "study") {
    studyView.classList.remove("hidden");
    examView.classList.add("hidden");
    studyModeBtn.classList.add("active");
    examModeBtn.classList.remove("active");
  } else {
    studyView.classList.add("hidden");
    examView.classList.remove("hidden");
    studyModeBtn.classList.remove("active");
    examModeBtn.classList.add("active");
    newExamQuestion();
  }
}

// Listeners
topicFilter.addEventListener("change", setFilter);
nextBtn.addEventListener("click", showNext);
prevBtn.addEventListener("click", showPrev);
randomBtn.addEventListener("click", showRandom);
toggleAnswerBtn.addEventListener("click", toggleAnswer);

studyModeBtn.addEventListener("click", () => setMode("study"));
examModeBtn.addEventListener("click", () => setMode("exam"));

newQuestionBtn.addEventListener("click", newExamQuestion);
showExamAnswerBtn.addEventListener("click", showExamAnswer);
checkAnswerBtn.addEventListener("click", checkAnswer);

// Atajos de teclado solo para modo estudio
document.addEventListener("keydown", (e) => {
  if (!studyView.classList.contains("hidden")) {
    if (e.key === "ArrowRight") {
      showNext();
    } else if (e.key === "ArrowLeft") {
      showPrev();
    } else if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      toggleAnswer();
    }
  }
});

// Inicializar
initTopics();
renderCard();
