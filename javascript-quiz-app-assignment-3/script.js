// =====================================================
// 1. QUESTIONS ARRAY (8 objects, 4 options each)
// =====================================================
var questions = [
  {
    question: "What does typeof 42 return in JavaScript?",
    options: ["number", "string", "integer", "undefined"],
    answer: "number"
  },
  {
    question: "Which array method removes the FIRST item of an array?",
    options: ["pop()", "push()", "shift()", "concat()"],
    answer: "shift()"
  },
  {
    question: "What is the index of the first item in an array?",
    options: ["0", "1", "-1", "first"],
    answer: "0"
  },
  {
    question: "Which statement repeats code a set number of times?",
    options: ["if statement", "for loop", "return statement", "comment"],
    answer: "for loop"
  },
  {
    question: "Which property changes the text inside an element?",
    options: ["textColor", "changeText", "innerText", "contentValue"],
    answer: "innerText"
  },
  {
    question: "What does the === operator do?",
    options: [
      "Assigns a value",
      "Compares value and type",
      "Adds two numbers",
      "Declares a variable"
    ],
    answer: "Compares value and type"
  },
  {
    question: "Which method adds a child element to a parent element?",
    options: ["addElement()", "pushChild()", "insertText()", "appendChild()"],
    answer: "appendChild()"
  },
  {
    question: "What does 10 % 3 return?",
    options: ["3", "1", "0", "3.33"],
    answer: "1"
  }
];

// =====================================================
// 2. VARIABLES THAT TRACK THE QUIZ
// =====================================================
var questionIndex = 0;                     // which question we are on
var score = 0;                             // correct answers so far
var answerLocked = false;                  // true after the user has answered
var letters = ["A", "B", "C", "D"];        // badges shown on the buttons

// =====================================================
// 3. GET THE HTML ELEMENTS
// =====================================================
var questionCounter = document.getElementById("question-counter");
var scoreBoard = document.getElementById("score-board");
var progressFill = document.getElementById("progress-fill");
var quizScreen = document.getElementById("quiz-screen");
var resultScreen = document.getElementById("result-screen");
var questionTitle = document.getElementById("question-title");
var answerList = document.getElementById("answer-list");
var messageBox = document.getElementById("message-box");
var nextButton = document.getElementById("next-button");
var resultText = document.getElementById("result-text");
var resultPercent = document.getElementById("result-percent");
var resultMessage = document.getElementById("result-message");
var restartButton = document.getElementById("restart-button");

// =====================================================
// 4. LOAD ONE QUESTION ON THE SCREEN
// =====================================================
function loadQuestion() {
  var current = questions[questionIndex];

  // Reset for the new question
  answerLocked = false;
  nextButton.disabled = true;
  messageBox.innerText = "";
  messageBox.className = "";
  answerList.innerHTML = "";

  // The button text changes on the last question
  if (questionIndex === questions.length - 1) {
    nextButton.innerText = "See Results";
  } else {
    nextButton.innerText = "Next Question";
  }

  // Top bar: counter, score and progress
  questionCounter.innerText = "Question " + (questionIndex + 1) + " of " + questions.length;
  scoreBoard.innerText = "Score: " + score;
  progressFill.style.width = ((questionIndex + 1) / questions.length) * 100 + "%";

  // Question text
  questionTitle.innerText = current.question;

  // Create one answer button per option
  for (var i = 0; i < current.options.length; i++) {
    var button = createAnswerButton(current.options[i], letters[i]);
    answerList.appendChild(button);
  }
}

// =====================================================
// 5. CREATE ONE ANSWER BUTTON
// (A separate function so every button remembers its own text)
// =====================================================
function createAnswerButton(optionText, letter) {
  var button = document.createElement("button");
  button.className = "answer-btn";
  button.setAttribute("data-answer", optionText);   // store the pure answer text

  var letterBadge = document.createElement("span");
  letterBadge.className = "letter";
  letterBadge.innerText = letter;

  var textSpan = document.createElement("span");
  textSpan.innerText = optionText;

  button.appendChild(letterBadge);
  button.appendChild(textSpan);

  button.addEventListener("click", function () {
    handleAnswer(button, optionText);
  });

  return button;
}

// =====================================================
// 6. WHAT HAPPENS WHEN AN OPTION IS CLICKED
// =====================================================
function handleAnswer(clickedButton, chosenText) {
  // Only the first click counts
  if (answerLocked === true) {
    return;
  }
  answerLocked = true;

  var correctText = questions[questionIndex].answer;

  if (chosenText === correctText) {
    clickedButton.classList.add("correct");
    score = score + 1;
    messageBox.innerText = "Correct! Nice work.";
    messageBox.className = "message-correct";
  } else {
    clickedButton.classList.add("wrong");
    highlightCorrect(correctText);
    messageBox.innerText = "Oops! The correct answer is: " + correctText;
    messageBox.className = "message-wrong";
  }

  lockButtons();
  scoreBoard.innerText = "Score: " + score;
  nextButton.disabled = false;
}

// Turn the correct button green
function highlightCorrect(correctText) {
  var buttons = answerList.children;
  for (var i = 0; i < buttons.length; i++) {
    if (buttons[i].getAttribute("data-answer") === correctText) {
      buttons[i].classList.add("correct");
    }
  }
}

// Disable every answer button
function lockButtons() {
  var buttons = answerList.children;
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].disabled = true;
  }
}

// =====================================================
// 7. NEXT BUTTON
// =====================================================
function goNext() {
  questionIndex = questionIndex + 1;

  if (questionIndex < questions.length) {
    loadQuestion();
  } else {
    showResults();
  }
}

// =====================================================
// 8. RESULT SCREEN
// =====================================================
// Returns a message for the given score
function getRatingMessage(finalScore) {
  if (finalScore >= 7) {
    return "Excellent! You are a Quiz Champion!";
  } else if (finalScore >= 5) {
    return "Great job! Keep learning!";
  } else if (finalScore >= 3) {
    return "Good effort! Practice makes perfect!";
  } else {
    return "Keep trying! You can do better!";
  }
}

function showResults() {
  quizScreen.classList.add("d-none");         // hide the questions
  resultScreen.classList.remove("d-none");    // show the results

  var percent = Math.round((score / questions.length) * 100);

  questionCounter.innerText = "Finished";
  progressFill.style.width = "100%";
  resultText.innerText = "You scored " + score + " out of " + questions.length + "!";
  resultPercent.innerText = "That is " + percent + "%";
  resultMessage.innerText = getRatingMessage(score);
}

// =====================================================
// 9. RESTART
// =====================================================
function restartQuiz() {
  questionIndex = 0;
  score = 0;
  answerLocked = false;

  resultScreen.classList.add("d-none");
  quizScreen.classList.remove("d-none");

  loadQuestion();
}

// =====================================================
// 10. CONNECT BUTTONS AND START
// =====================================================
nextButton.addEventListener("click", goNext);
restartButton.addEventListener("click", restartQuiz);

loadQuestion();