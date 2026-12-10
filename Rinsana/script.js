
const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Language",
            "Home Tool Markup Language"
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "Which language is used for web page styling?",
        options: [
            "JavaScript",
            "Python",
            "CSS",
            "Java"
        ],
        answer: "CSS"
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        options: [
            "int",
            "let",
            "define",
            "string"
        ],
        answer: "let"
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        options: [
            "<!-- -->",
            "**",
            "//",
            "##"
        ],
        answer: "//"
    },
    {
        question: "Which method adds an element to the end of an array?",
        options: [
            "pop()",
            "push()",
            "shift()",
            "remove()"
        ],
        answer: "push()"
    },
    {
        question: "Which method selects an element by its ID?",
        options: [
            "getElementById()",
            "getElementsByClass()",
            "queryAll()",
            "getElement()"
        ],
        answer: "getElementById()"
    },
    {
        question: "Which event occurs when a user clicks a button?",
        options: [
            "mouseover",
            "change",
            "click",
            "submit"
        ],
        answer: "click"
    },
    {
        question: "Which keyword creates a constant in JavaScript?",
        options: [
            "var",
            "let",
            "const",
            "static"
        ],
        answer: "const"
    },
    {
        question: "Which loop is commonly used to iterate through an array?",
        options: [
            "for",
            "if",
            "switch",
            "break"
        ],
        answer: "for"
    },
    {
        question: "Which method adds an HTML element dynamically to another element?",
        options: [
            "removeChild()",
            "appendChild()",
            "getElementById()",
            "innerText()"
        ],
        answer: "appendChild()"
    }
];


// Variables
let currentQuestionIndex = 0;
let score = 0;


// Select HTML elements
const questionContainer = document.getElementById("question-container");
const optionsContainer = document.getElementById("options-container");
const nextButton = document.getElementById("next-btn");
const scoreDisplay = document.getElementById("score");
const resultContainer = document.getElementById("result-container");


// Display question
function displayQuestion() {

    let currentQuestion = questions[currentQuestionIndex];

    questionContainer.innerText = currentQuestion.question;

    optionsContainer.innerHTML = "";

    for (let i = 0; i < 4; i++) {

        let button = document.createElement("button");

        button.innerText = currentQuestion.options[i];

        button.onclick = function() {
            checkAnswer(currentQuestion.options[i], button);
        };

        optionsContainer.appendChild(button);
    }

}


// Check answer
function checkAnswer(selectedAnswer, button) {

    let currentQuestion = questions[currentQuestionIndex];

    if (selectedAnswer === currentQuestion.answer) {

        button.style.backgroundColor = "green";

        score++;

        scoreDisplay.innerText = "Score: " + score;

    } else {

        button.style.backgroundColor = "red";

        questionContainer.innerText =
            currentQuestion.question +
            "\nCorrect Answer: " + currentQuestion.answer;

        for (let i = 0; i < optionsContainer.children.length; i++) {

            if (optionsContainer.children[i].innerText === currentQuestion.answer) {

                optionsContainer.children[i].style.backgroundColor = "green";

            }
        }
    }

    // Disable all options
    for (let i = 0; i < optionsContainer.children.length; i++) {

        optionsContainer.children[i].disabled = true;

    }

    nextButton.disabled = false;

}


// Move to next question
function nextQuestion() {

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {

        displayQuestion();

        nextButton.disabled = true;

    } else {

        showResult();

    }

}


// Show final result
function showResult() {

    questionContainer.innerText = "Quiz Completed!";

    optionsContainer.innerHTML = "";

    nextButton.style.display = "none";

    let message = "";

    if (score >= 8) {

        message = "Excellent! Great job!";

    } else if (score >= 5) {

        message = "Good effort! Keep practising.";

    } else {

        message = "Keep learning! You can improve.";

    }

    resultContainer.innerHTML =
        "You scored " + score + " out of " + questions.length +
        "<br>" + message;

    let restartButton = document.createElement("button");

    restartButton.innerText = "Restart Quiz";

    restartButton.onclick = restartQuiz;

    resultContainer.appendChild(restartButton);

}


// Restart quiz
function restartQuiz() {

    currentQuestionIndex = 0;

    score = 0;

    scoreDisplay.innerText = "Score: 0";

    resultContainer.innerHTML = "";

    nextButton.style.display = "inline-block";

    nextButton.disabled = true;

    displayQuestion();

}


// Next button click event
nextButton.onclick = nextQuestion;


// Start quiz
displayQuestion();
