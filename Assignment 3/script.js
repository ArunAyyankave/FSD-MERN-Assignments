
const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks and Text Markup Language",
            "Home Tool Markup Language"
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        options: ["link", "a", "href", "url"],
        answer: "a"
    },
    {
        question: "Which CSS property is used to change the text color?",
        options: ["font-color", "text-color", "color", "background-color"],
        answer: "color"
    },
    {
        question: "Which CSS property is used to create space inside an element?",
        options: ["margin", "padding", "border", "spacing"],
        answer: "padding"
    },
    {
        question: "Which keyword is used to declare a block-scoped variable in JavaScript?",
        options: ["var", "let", "define", "static"],
        answer: "let"
    },
    {
        question: "Which JavaScript array method creates a new array by transforming each element?",
        options: ["forEach()", "push()", "map()", "pop()"],
        answer: "map()"
    },
    {
        question: "Which DOM method is used to select an element by its ID?",
        options: [
            "document.querySelectorAll()",
            "document.getElementById()",
            "document.getElementsByClassName()",
            "document.createElement()"
        ],
        answer: "document.getElementById()"
    },
    {
        question: "Which JavaScript method is used to attach an event handler to an element?",
        options: [
            "addEventListener()",
            "createEvent()",
            "setAttribute()",
            "appendChild()"
        ],
        answer: "addEventListener()"
    }
];

const quizContainer = document.getElementById("quiz-container");

let currentQuestionIndex = 0;
let score = 0;

// Display the current question
function renderQuestion() {

    const currentQuestion = questions[currentQuestionIndex];

    quizContainer.innerHTML = "";

    const questionNumber = document.createElement("p");
    questionNumber.classList.add("question-number");
    questionNumber.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;

    const questionTitle = document.createElement("h3");
    questionTitle.classList.add("question");
    questionTitle.textContent = currentQuestion.question;

    const optionsContainer = document.createElement("div");
    optionsContainer.classList.add("options");

    currentQuestion.options.forEach((option) => {

        const optionButton = document.createElement("button");
        optionButton.classList.add("option");
        optionButton.textContent = option;

        optionButton.addEventListener("click", () => {
            checkAnswer(optionButton, option);
        });

        optionsContainer.appendChild(optionButton);
    });

    const feedback = document.createElement("p");
    feedback.classList.add("feedback");

    const nextButton = document.createElement("button");
    nextButton.classList.add("next-btn");
    nextButton.textContent = "Next Question";
    nextButton.disabled = true;

    nextButton.addEventListener("click", nextQuestion);

    quizContainer.appendChild(questionNumber);
    quizContainer.appendChild(questionTitle);
    quizContainer.appendChild(optionsContainer);
    quizContainer.appendChild(feedback);
    quizContainer.appendChild(nextButton);
}


// Check the selected answer
function checkAnswer(selectedButton, selectedOption) {

    const currentQuestion = questions[currentQuestionIndex];

    const optionButtons = document.querySelectorAll(".option");
    const feedback = document.querySelector(".feedback");
    const nextButton = document.querySelector(".next-btn");

    optionButtons.forEach((button) => {
        button.disabled = true;
    });

    if (selectedOption === currentQuestion.answer) {

        selectedButton.classList.add("correct");

        feedback.textContent = "Correct! Well done.";
        feedback.classList.add("correct-text");

        score++;

    } else {

        selectedButton.classList.add("wrong");

        feedback.textContent = `Wrong! Correct answer: ${currentQuestion.answer}`;
        feedback.classList.add("wrong-text");

        optionButtons.forEach((button) => {
            if (button.textContent === currentQuestion.answer) {
                button.classList.add("correct");
            }
        });
    }

    nextButton.disabled = false;
}


// Move to the next question
function nextQuestion() {

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        renderQuestion();
    } else {
        showResult();
    }
}


// Display final score
function showResult() {

    quizContainer.innerHTML = "";

    let message;

    if (score === 8) {
        message = "Excellent! You're a Web Development Pro!";
    } else if (score >= 6) {
        message = "Great job! You have a good understanding!";
    } else if (score >= 4) {
        message = "Good effort! Keep practicing!";
    } else {
        message = "Don't give up! Keep learning and try again!";
    }

    const resultScreen = document.createElement("div");
    resultScreen.classList.add("result-screen");

    resultScreen.innerHTML = `
        <h2>Quiz Completed!</h2>
        <p class="score">You scored ${score} out of ${questions.length}</p>
        <p>${message}</p>
    `;

    const restartButton = document.createElement("button");
    restartButton.classList.add("restart-btn");
    restartButton.textContent = "Restart Quiz";

    restartButton.addEventListener("click", restartQuiz);

    resultScreen.appendChild(restartButton);

    quizContainer.appendChild(resultScreen);
}


// Restart the quiz
function restartQuiz() {

    currentQuestionIndex = 0;
    score = 0;

    renderQuestion();
}


// Start the quiz
renderQuestion();
