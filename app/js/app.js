const topics = [
  {
    id: "fundamentos",
    tag: "Concepto 1",
    title: "Que es una red neuronal",
    intro: "Una red neuronal es un modelo matematico inspirado de forma general en como se conectan las neuronas biologicas.",
    theory:
      "Recibe datos de entrada, los transforma mediante operaciones numericas y produce una salida. Su fortaleza esta en aprender patrones a partir de ejemplos, en lugar de seguir reglas fijas escritas manualmente para cada caso.",
    example:
      "Si entrenas una red con miles de imagenes de gatos y perros, el modelo aprende a diferenciar formas, texturas y combinaciones de pixeles sin que alguien le programe cada regla visual una por una.",
    bullets: [
      "Aprende a partir de datos y ejemplos.",
      "No depende solo de reglas manuales.",
      "Es util para clasificacion, prediccion y reconocimiento de patrones."
    ]
  },
  {
    id: "neuronas",
    tag: "Concepto 2",
    title: "Neuronas, pesos y sesgo",
    intro: "La unidad basica de una red neuronal combina entradas usando pesos y un sesgo.",
    theory:
      "Cada entrada se multiplica por un peso, luego se suman los resultados y se agrega un sesgo. Esa combinacion define que tan importante es cada dato para la neurona. Durante el entrenamiento, la red ajusta esos valores para mejorar sus respuestas.",
    example:
      "Si una neurona recibe edad, ingresos y historial de compras, puede asignar pesos distintos a cada variable. Asi descubre cuales ayudan mas a predecir el resultado final.",
    bullets: [
      "Los pesos indican la importancia de cada entrada.",
      "El sesgo ayuda a desplazar la decision de la neurona.",
      "Ambos parametros se ajustan durante el aprendizaje."
    ]
  },
  {
    id: "capas",
    tag: "Concepto 3",
    title: "Capas y propagacion hacia adelante",
    intro: "Las redes organizan neuronas en capas para transformar la informacion paso a paso.",
    theory:
      "La capa de entrada recibe los datos, las capas ocultas detectan patrones intermedios y la capa de salida genera la prediccion final. La propagacion hacia adelante es el recorrido de la informacion desde la entrada hasta la salida.",
    example:
      "En reconocimiento de imagenes, una capa puede detectar bordes, otra formas y otra combinaciones mas complejas antes de decidir que objeto aparece en la foto.",
    bullets: [
      "Entrada: recibe los datos originales.",
      "Capas ocultas: construyen representaciones internas.",
      "Salida: entrega la respuesta final del modelo."
    ]
  },
  {
    id: "activacion",
    tag: "Concepto 4",
    title: "Funciones de activacion",
    intro: "Las funciones de activacion introducen no linealidad y permiten aprender relaciones complejas.",
    theory:
      "Si una red solo hiciera sumas y multiplicaciones lineales, tendria muchas limitaciones. Las funciones de activacion, como ReLU, sigmoid o tanh, permiten que la red represente patrones mas ricos y tome decisiones mas flexibles.",
    example:
      "ReLU convierte valores negativos en cero y deja pasar los positivos. Esto ayuda a que muchas redes modernas entrenen mas rapido y capturen mejor ciertas relaciones.",
    bullets: [
      "Aportan no linealidad al modelo.",
      "Permiten resolver problemas complejos.",
      "ReLU es una de las activaciones mas comunes."
    ]
  },
  {
    id: "entrenamiento",
    tag: "Concepto 5",
    title: "Entrenamiento y backpropagation",
    intro: "El entrenamiento consiste en comparar la salida predicha con la salida correcta y corregir el modelo.",
    theory:
      "Primero se calcula una prediccion. Luego una funcion de perdida mide el error. Backpropagation distribuye ese error hacia atras por la red para saber como ajustar cada peso. Despues un optimizador, como descenso de gradiente, actualiza los parametros.",
    example:
      "Si el modelo predijo 0.2 cuando la respuesta correcta era 1.0, el error indica que debe cambiar varios pesos. Backpropagation ayuda a identificar cuanto debe modificarse cada uno.",
    bullets: [
      "La perdida mide que tan lejos esta la prediccion del valor real.",
      "Backpropagation calcula como contribuyo cada peso al error.",
      "El optimizador aplica la correccion."
    ]
  },
  {
    id: "generalizacion",
    tag: "Concepto 6",
    title: "Overfitting y generalizacion",
    intro: "Una buena red neuronal no solo memoriza el entrenamiento: tambien funciona bien con datos nuevos.",
    theory:
      "Overfitting ocurre cuando el modelo aprende demasiado los ejemplos de entrenamiento y pierde capacidad para generalizar. Para reducirlo se usan tecnicas como mas datos, regularizacion, dropout y validacion adecuada.",
    example:
      "Si un modelo obtiene 99 por ciento en entrenamiento pero falla mucho con usuarios reales, probablemente memorizo patrones muy especificos en vez de aprender reglas generales.",
    bullets: [
      "Generalizar significa responder bien ante datos no vistos.",
      "Overfitting es memorizar mas de lo conveniente.",
      "Validacion y regularizacion ayudan a controlar este problema."
    ]
  }
];

const quizQuestions = [
  {
    id: "q1",
    question: "Cual es la funcion principal de una red neuronal?",
    options: [
      "Aprender patrones a partir de datos.",
      "Guardar archivos en una base de datos.",
      "Reemplazar completamente cualquier algoritmo."
    ],
    correctAnswer: 0,
    explanation: "Las redes neuronales destacan por aprender relaciones y patrones a partir de ejemplos."
  },
  {
    id: "q2",
    question: "Que representan los pesos dentro de una neurona?",
    options: [
      "El color de la interfaz de usuario.",
      "La importancia de cada entrada para el resultado.",
      "La cantidad total de capas de la red."
    ],
    correctAnswer: 1,
    explanation: "Los pesos indican cuanto influye cada entrada en la salida de la neurona."
  },
  {
    id: "q3",
    question: "Por que se usan funciones de activacion?",
    options: [
      "Para agregar no linealidad y permitir relaciones complejas.",
      "Para borrar datos duplicados del dataset.",
      "Para convertir automaticamente una red en base de datos."
    ],
    correctAnswer: 0,
    explanation: "Sin activacion, la red seria demasiado lineal y mucho menos potente."
  },
  {
    id: "q4",
    question: "Que hace backpropagation?",
    options: [
      "Crea nuevas imagenes para el entrenamiento.",
      "Distribuye el error hacia atras para ajustar pesos.",
      "Aumenta el numero de usuarios conectados."
    ],
    correctAnswer: 1,
    explanation: "Backpropagation permite calcular como cambiar los pesos a partir del error obtenido."
  },
  {
    id: "q5",
    question: "Que describe mejor el overfitting?",
    options: [
      "El modelo generaliza muy bien con datos nuevos.",
      "El modelo tarda poco en entrenar.",
      "El modelo memoriza el entrenamiento y falla fuera de el."
    ],
    correctAnswer: 2,
    explanation: "Overfitting significa ajustar demasiado el modelo a los datos de entrenamiento."
  }
];

const topicList = document.getElementById("topicList");
const topicTag = document.getElementById("topicTag");
const topicTitle = document.getElementById("topicTitle");
const topicIntro = document.getElementById("topicIntro");
const topicTheory = document.getElementById("topicTheory");
const topicExample = document.getElementById("topicExample");
const topicBullets = document.getElementById("topicBullets");

const quizForm = document.getElementById("quizForm");
const gradeButton = document.getElementById("gradeButton");
const resetButton = document.getElementById("resetButton");
const scoreValue = document.getElementById("scoreValue");
const progressFill = document.getElementById("progressFill");
const resultMessage = document.getElementById("resultMessage");

let activeTopicId = topics[0].id;

function renderTopics() {
  topicList.innerHTML = "";

  topics.forEach((topic) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `topic-button${topic.id === activeTopicId ? " is-active" : ""}`;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", String(topic.id === activeTopicId));
    button.dataset.topicId = topic.id;
    button.innerHTML = `
      <strong>${topic.title}</strong>
      <span>${topic.intro}</span>
    `;

    button.addEventListener("click", () => {
      activeTopicId = topic.id;
      renderTopics();
      renderTopicDetail();
    });

    topicList.appendChild(button);
  });
}

function renderTopicDetail() {
  const currentTopic = topics.find((topic) => topic.id === activeTopicId);

  topicTag.textContent = currentTopic.tag;
  topicTitle.textContent = currentTopic.title;
  topicIntro.textContent = currentTopic.intro;
  topicTheory.textContent = currentTopic.theory;
  topicExample.textContent = currentTopic.example;
  topicBullets.innerHTML = "";

  currentTopic.bullets.forEach((bullet) => {
    const item = document.createElement("li");
    item.textContent = bullet;
    topicBullets.appendChild(item);
  });
}

function renderQuiz() {
  quizForm.innerHTML = "";

  quizQuestions.forEach((question, index) => {
    const fieldset = document.createElement("fieldset");
    fieldset.className = "quiz-card";
    fieldset.id = question.id;

    const legend = document.createElement("h3");
    legend.textContent = `${index + 1}. ${question.question}`;
    fieldset.appendChild(legend);

    const optionsWrapper = document.createElement("div");
    optionsWrapper.className = "quiz-options";

    question.options.forEach((option, optionIndex) => {
      const label = document.createElement("label");
      label.className = "quiz-option";
      label.innerHTML = `
        <input type="radio" name="${question.id}" value="${optionIndex}">
        <span>${option}</span>
      `;
      optionsWrapper.appendChild(label);
    });

    fieldset.appendChild(optionsWrapper);
    quizForm.appendChild(fieldset);
  });
}

function gradeQuiz() {
  let correctAnswers = 0;

  quizQuestions.forEach((question) => {
    const card = document.getElementById(question.id);
    const selected = quizForm.querySelector(`input[name="${question.id}"]:checked`);

    card.classList.remove("is-correct", "is-incorrect");

    const oldFeedback = card.querySelector(".feedback");
    if (oldFeedback) {
      oldFeedback.remove();
    }

    const feedback = document.createElement("p");
    feedback.className = "feedback";

    if (selected && Number(selected.value) === question.correctAnswer) {
      correctAnswers += 1;
      card.classList.add("is-correct");
      feedback.classList.add("correct");
      feedback.textContent = `Correcto. ${question.explanation}`;
    } else {
      card.classList.add("is-incorrect");
      feedback.classList.add("incorrect");
      feedback.textContent = `Respuesta esperada: ${question.options[question.correctAnswer]}. ${question.explanation}`;
    }

    card.appendChild(feedback);
  });

  const percentage = Math.round((correctAnswers / quizQuestions.length) * 100);
  scoreValue.textContent = `${percentage}%`;
  progressFill.style.width = `${percentage}%`;

  if (percentage === 100) {
    resultMessage.textContent = "Excelente. Ya dominas muy bien los conceptos base de redes neuronales.";
    return;
  }

  if (percentage >= 60) {
    resultMessage.textContent = "Vas bien. Revisa los temas donde fallaste y luego vuelve a intentarlo.";
    return;
  }

  resultMessage.textContent = "Te conviene repasar primero la teoria del explorador y despues resolver otra vez el quiz.";
}

function resetQuiz() {
  quizForm.reset();
  scoreValue.textContent = "0%";
  progressFill.style.width = "0%";
  resultMessage.textContent = "Aun no has evaluado tus respuestas.";

  quizForm.querySelectorAll(".quiz-card").forEach((card) => {
    card.classList.remove("is-correct", "is-incorrect");
    const feedback = card.querySelector(".feedback");
    if (feedback) {
      feedback.remove();
    }
  });
}

gradeButton.addEventListener("click", gradeQuiz);
resetButton.addEventListener("click", resetQuiz);

renderTopics();
renderTopicDetail();
renderQuiz();
