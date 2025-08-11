const quizData = [
  {
    question: "Which keyword is used to declare a constant in JavaScript?",
    options: ["var", "let", "const", "constant"],
    answer: "const"
  },
  {
    question: "What does JSON stand for?",
    options: ["JavaScript Object Notation", "Java Source Object Notation", "Java Syntax Object Notation", "JavaScript Oriented Notation"],
    answer: "JavaScript Object Notation"
  },
  {
    question: "Which method converts JSON to an object?",
    options: ["JSON.parse()", "JSON.stringify()", "parse.JSON()", "stringify.JSON()"],
    answer: "JSON.parse()"
  }
];

let currentQuestion = 0;
let score = 0;

const questionContainer = document.getElementById("question-container");
const optionsContainer = document.getElementById("options-container");
const nextBtn = document.getElementById("next-btn");
const scoreContainer = document.getElementById("score-container");

function loadQuestion() {
  // Conditional rendering: show quiz or score
  if (currentQuestion < quizData.length) {
    let q = quizData[currentQuestion];
    questionContainer.innerHTML = `<h2>${q.question}</h2>`;
    optionsContainer.innerHTML = "";

    q.options.forEach(option => {
      const btn = document.createElement("button");
      btn.classList.add("option-btn");
      btn.textContent = option;
      btn.onclick = () => checkAnswer(btn, q.answer);
      optionsContainer.appendChild(btn);
    });
  } else {
    showScore();
  }
}

function checkAnswer(button, correctAnswer) {
  const allBtns = document.querySelectorAll(".option-btn");
  allBtns.forEach(btn => btn.disabled = true);

  if (button.textContent === correctAnswer) {
    button.classList.add("correct");
    score++;
  } else {
    button.classList.add("wrong");
    // Highlight correct answer
    allBtns.forEach(btn => {
      if (btn.textContent === correctAnswer) {
        btn.classList.add("correct");
      }
    });
  }
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  loadQuestion();
});

function showScore() {
  questionContainer.innerHTML = "";
  optionsContainer.innerHTML = "";
  scoreContainer.innerHTML = `<h2>Your Score: ${score} / ${quizData.length}</h2>`;
  nextBtn.style.display = "none";
}

// Start quiz
loadQuestion();
