const questions = [
  { text: "Which planet is known as the Red Planet?", answers: ["Venus", "Mars", "Jupiter", "Mercury"], correct: 1 },
  { text: "What is the largest ocean on Earth?", answers: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"], correct: 2 },
  { text: "Who painted the Mona Lisa?", answers: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Claude Monet"], correct: 2 },
  { text: "Which country is home to the city of Kyoto?", answers: ["China", "South Korea", "Thailand", "Japan"], correct: 3 },
  { text: "How many sides does a hexagon have?", answers: ["5", "6", "7", "8"], correct: 1 },
  { text: "What is the smallest prime number?", answers: ["0", "1", "2", "3"], correct: 2 },
  { text: "Which element has the chemical symbol Au?", answers: ["Silver", "Gold", "Aluminum", "Argon"], correct: 1 },
  { text: "In which continent is the Sahara Desert located?", answers: ["Asia", "Africa", "Australia", "South America"], correct: 1 },
  { text: "Which instrument has keys, pedals, and strings?", answers: ["Violin", "Trumpet", "Piano", "Flute"], correct: 2 },
  { text: "What year did the first human land on the Moon?", answers: ["1965", "1969", "1972", "1975"], correct: 1 }
];

const startScreen = document.getElementById("startScreen");
const questionScreen = document.getElementById("questionScreen");
const resultScreen = document.getElementById("resultScreen");
const answersEl = document.getElementById("answers");
const nextButton = document.getElementById("nextButton");
const questionText = document.getElementById("questionText");
const questionNumber = document.getElementById("questionNumber");
const questionTotal = document.getElementById("questionTotal");
const progressBar = document.getElementById("progressBar");
const timerText = document.getElementById("timerText");
const timerProgress = document.getElementById("timerProgress");
const timer = document.getElementById("timer");

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let timeLeft = 15;
let timerId = null;

questionTotal.textContent = questions.length;

document.getElementById("startButton").addEventListener("click", startQuiz);
document.getElementById("restartButton").addEventListener("click", startQuiz);
nextButton.addEventListener("click", nextQuestion);

function startQuiz() {
  currentQuestion = 0;
  score = 0;
  startScreen.hidden = true;
  resultScreen.hidden = true;
  questionScreen.hidden = false;
  showQuestion();
}

function showQuestion() {
  const question = questions[currentQuestion];
  selectedAnswer = null;
  timeLeft = 15;
  nextButton.disabled = true;
  questionNumber.textContent = currentQuestion + 1;
  questionText.textContent = question.text;
  progressBar.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  answersEl.innerHTML = "";

  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.innerHTML = `<span class="answer-letter">${String.fromCharCode(65 + index)}</span><span>${answer}</span><span class="answer-status"></span>`;
    button.addEventListener("click", () => selectAnswer(index, button));
    answersEl.appendChild(button);
  });

  startTimer();
}

function startTimer() {
  clearInterval(timerId);
  updateTimer();
  timerId = setInterval(() => {
    timeLeft -= 1;
    updateTimer();
    if (timeLeft <= 0) {
      clearInterval(timerId);
      lockAnswers(null);
    }
  }, 1000);
}

function updateTimer() {
  timerText.textContent = timeLeft;
  timerProgress.style.strokeDashoffset = `${113.1 * (1 - timeLeft / 15)}`;
  timer.classList.toggle("warning", timeLeft <= 5);
}

function selectAnswer(index, button) {
  if (selectedAnswer !== null) return;
  selectedAnswer = index;
  clearInterval(timerId);
  lockAnswers(index);
}

function lockAnswers(chosenIndex) {
  const question = questions[currentQuestion];
  const answerButtons = [...answersEl.querySelectorAll(".answer")];

  answerButtons.forEach((button, index) => {
    button.disabled = true;
    if (index === question.correct) {
      button.classList.add("correct");
      button.querySelector(".answer-status").textContent = "✓";
    } else if (index === chosenIndex) {
      button.classList.add("wrong");
      button.querySelector(".answer-status").textContent = "×";
    }
  });

  if (chosenIndex === question.correct) score += 1;
  nextButton.disabled = false;
  nextButton.textContent = currentQuestion === questions.length - 1 ? "See results" : "Next question";
  nextButton.insertAdjacentHTML("beforeend", '<span aria-hidden="true">→</span>');
}

function nextQuestion() {
  if (currentQuestion < questions.length - 1) {
    currentQuestion += 1;
    showQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  clearInterval(timerId);
  questionScreen.hidden = true;
  resultScreen.hidden = false;
  const wrong = questions.length - score;
  const percentage = Math.round((score / questions.length) * 100);

  document.getElementById("scoreValue").textContent = score;
  document.getElementById("correctCount").textContent = score;
  document.getElementById("wrongCount").textContent = wrong;

  const title = document.getElementById("resultTitle");
  const copy = document.getElementById("resultCopy");
  const icon = document.getElementById("resultIcon");

  if (percentage >= 80) {
    title.textContent = "Excellent work!";
    copy.textContent = "You really know your stuff.";
    icon.textContent = "★";
  } else if (percentage >= 50) {
    title.textContent = "Great job!";
    copy.textContent = "You did really well.";
    icon.textContent = "◆";
  } else {
    title.textContent = "Keep learning!";
    copy.textContent = "A little practice goes a long way.";
    icon.textContent = "↗";
  }

  const ring = document.querySelector(".score-ring");
  ring.style.background = `conic-gradient(var(--green) 0 ${percentage}%, #edf0ec ${percentage}% 100%)`;
}
