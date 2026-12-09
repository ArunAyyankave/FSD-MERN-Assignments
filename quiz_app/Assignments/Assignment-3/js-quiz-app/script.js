// ----- Questions array (8 questions) -----
const questions = [
  {
    question: "Which keyword declares a variable that cannot be reassigned?",
    options: ["var", "let", "const", "static"],
    answer: "const"
  },
  {
    question: "What does typeof null return in JavaScript?",
    options: ["null", "object", "undefined", "number"],
    answer: "object"
  },
  {
    question: "Which array method adds an element to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: "push()"
  },
  {
    question: "Which DOM method selects the first element matching a CSS selector?",
    options: ["getElementsByClassName()", "querySelector()", "getElementById()", "querySelectorAll()"],
    answer: "querySelector()"
  },
  {
    question: "What is the result of 2 + '2' in JavaScript?",
    options: ["4", "22", "NaN", "Error"],
    answer: "22"
  },
  {
    question: "Which operator checks both value and type for equality?",
    options: ["==", "=", "===", "!="],
    answer: "==="
  },
  {
    question: "Which method creates a new array by applying a function to every element?",
    options: ["forEach()", "filter()", "reduce()", "map()"],
    answer: "map()"
  },
  {
    question: "Which method attaches an event handler to an element?",
    options: ["addEventListener()", "attachHandler()", "onEvent()", "bindEvent()"],
    answer: "addEventListener()"
  }
];

// ----- Variables to track the quiz -----
let currentIndex = 0;   // which question we are on
let score = 0;          // how many answers are correct
let answered = false;   // has the user picked an option yet?

// ----- Get elements from the page -----
const quizBox = document.getElementById("quiz");
const resultBox = document.getElementById("result");
const progressText = document.getElementById("progress");
const scoreText = document.getElementById("score");
const questionText = document.getElementById("question");
const optionsBox = document.getElementById("options");
const feedbackText = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");

// ----- Show the current question and its 4 options -----
function showQuestion() {
  let q = questions[currentIndex];
  answered = false;

  progressText.textContent = "Question " + (currentIndex + 1) + " of " + questions.length;
  scoreText.textContent = "Score: " + score;
  questionText.textContent = q.question;

  // clear old feedback and old options
  feedbackText.textContent = "";
  feedbackText.className = "feedback";
  optionsBox.innerHTML = "";

  // Next button is disabled until an option is clicked
  nextBtn.disabled = true;
  if (currentIndex === questions.length - 1) {
    nextBtn.textContent = "See Results";
  } else {
    nextBtn.textContent = "Next Question";
  }

  // create one button for each option
  for (let i = 0; i < q.options.length; i++) {
    let button = document.createElement("button");
    button.textContent = q.options[i];
    button.className = "option";
    button.addEventListener("click", checkAnswer);
    optionsBox.appendChild(button);
  }
}

// ----- Runs when an option is clicked -----
function checkAnswer(event) {
  // do nothing if already answered
  if (answered === true) {
    return;
  }
  answered = true;

  let clickedButton = event.target;
  let correctAnswer = questions[currentIndex].answer;

  if (clickedButton.textContent === correctAnswer) {
    // correct
    score = score + 1;
    clickedButton.classList.add("correct");
    feedbackText.textContent = "Correct!";
    feedbackText.classList.add("good");
  } else {
    // wrong
    clickedButton.classList.add("wrong");
    feedbackText.textContent = "Wrong. The correct answer is: " + correctAnswer;
    feedbackText.classList.add("bad");

    // find the correct button and turn it green
    let allButtons = optionsBox.children;
    for (let i = 0; i < allButtons.length; i++) {
      if (allButtons[i].textContent === correctAnswer) {
        allButtons[i].classList.add("correct");
      }
    }
  }

  // disable all option buttons so the user can't click again
  let buttons = optionsBox.children;
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].disabled = true;
  }

  scoreText.textContent = "Score: " + score;
  nextBtn.disabled = false;
}

// ----- Next button: go to the next question -----
nextBtn.addEventListener("click", function () {
  currentIndex = currentIndex + 1;

  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

// ----- Final score screen -----
function showResult() {
  quizBox.hidden = true;
  resultBox.hidden = false;
  resultBox.innerHTML = "";

  // choose a feedback message based on the score
  let message = "";
  if (score === 8) {
    message = "Perfect score! Excellent work.";
  } else if (score >= 6) {
    message = "Great job! You know your JavaScript.";
  } else if (score >= 4) {
    message = "Good effort. Keep practicing.";
  } else {
    message = "Keep learning and try again.";
  }

  let heading = document.createElement("h2");
  heading.className = "result-heading";
  heading.textContent = "You scored " + score + " out of " + questions.length + " — " + message;

  let restartBtn = document.createElement("button");
  restartBtn.className = "main-btn";
  restartBtn.textContent = "Restart Quiz";
  restartBtn.addEventListener("click", restartQuiz);

  resultBox.appendChild(heading);
  resultBox.appendChild(restartBtn);
}

// ----- Restart: reset everything and show question 1 -----
function restartQuiz() {
  currentIndex = 0;
  score = 0;
  resultBox.hidden = true;
  quizBox.hidden = false;
  showQuestion();
}

// ----- Start the quiz when the page loads -----
showQuestion();