
// ========================================
// INTERACTIVE JAVASCRIPT QUIZ APP
// Assignment No. 3
// ========================================


// STEP 1: Create the questions array

const questions = [

    {
        question: "Which language is used to make web pages interactive?",
        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "SQL"
        ],
        answer: "JavaScript"
    },

    {
        question: "Which keyword is used to declare a variable that cannot be reassigned?",
        options: [
            "var",
            "let",
            "const",
            "function"
        ],
        answer: "const"
    },

    {
        question: "Which method is used to select an element by its ID?",
        options: [
            "getElementById()",
            "getElementsByClass()",
            "queryAll()",
            "selectId()"
        ],
        answer: "getElementById()"
    },

    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        options: [
            "<!-- -->",
            "//",
            "**",
            "##"
        ],
        answer: "//"
    },

    {
        question: "Which method adds an element to the end of an array?",
        options: [
            "pop()",
            "shift()",
            "push()",
            "slice()"
        ],
        answer: "push()"
    },

    {
        question: "Which loop is commonly used to iterate through an array?",
        options: [
            "for loop",
            "if statement",
            "switch statement",
            "try statement"
        ],
        answer: "for loop"
    },

    {
        question: "Which operator is used to compare both value and data type?",
        options: [
            "==",
            "=",
            "===",
            "!="
        ],
        answer: "==="
    },

    {
        question: "Which method is used to display a message in the browser console?",
        options: [
            "alert()",
            "console.log()",
            "document.write()",
            "prompt()"
        ],
        answer: "console.log()"
    }

];


// STEP 2: Declare quiz variables

let currentQuestionIndex = 0;

let score = 0;

let answerSelected = false;


// STEP 3: Select HTML elements using DOM methods

const questionText = document.getElementById("question-text");

const optionsContainer = document.getElementById("options-container");

const questionNumber = document.getElementById("question-number");

const scoreDisplay = document.getElementById("score");

const feedback = document.getElementById("feedback");

const nextButton = document.getElementById("next-button");

const restartButton = document.getElementById("restart-button");

const quizSection = document.getElementById("quiz-section");

const resultSection = document.getElementById("result-section");

const finalScore = document.getElementById("final-score");

const resultFeedback = document.getElementById("result-feedback");

const progressBar = document.getElementById("progress-bar");


// STEP 4: Function to display the current question

function displayQuestion() {

    // Get the current question object

    const currentQuestion = questions[currentQuestionIndex];

    // Display question number

    questionNumber.textContent =
        `Question ${currentQuestionIndex + 1} of ${questions.length}`;

    // Display score

    scoreDisplay.textContent = `Score: ${score}`;

    // Display question text

    questionText.textContent = currentQuestion.question;

    // Update progress bar

    progressBar.style.width =
        `${(currentQuestionIndex / questions.length) * 100}%`;

    // Clear previous options

    optionsContainer.innerHTML = "";

    // Clear previous feedback

    feedback.textContent = "";

    feedback.className = "";

    // Reset answer selection

    answerSelected = false;

    // Disable Next Question button

    nextButton.disabled = true;

    // Create option buttons dynamically

    currentQuestion.options.forEach(function(option) {

        // Create a new button

        const button = document.createElement("button");

        // Add option text

        button.textContent = option;

        // Add CSS class

        button.classList.add("option-button");

        // Add click event

        button.addEventListener("click", function() {

            checkAnswer(button, option);

        });

        // Add button to options container

        optionsContainer.appendChild(button);

    });

}


// STEP 5: Function to check the selected answer

function checkAnswer(selectedButton, selectedOption) {

    // Prevent selecting multiple answers

    if (answerSelected) {
        return;
    }

    answerSelected = true;

    // Get the correct answer

    const correctAnswer = questions[currentQuestionIndex].answer;

    // Get all option buttons

    const allButtons = optionsContainer.querySelectorAll("button");

    // Check whether the selected answer is correct

    if (selectedOption === correctAnswer) {

        // Increase score

        score++;

        // Highlight selected button in green

        selectedButton.classList.add("correct");

        // Display correct feedback

        feedback.textContent = "Correct! Well done.";

        feedback.classList.add("correct-text");

    }

    else {

        // Highlight selected button in red

        selectedButton.classList.add("wrong");

        // Display correct answer

        feedback.textContent =
            `Incorrect! The correct answer is: ${correctAnswer}`;

        feedback.classList.add("wrong-text");

        // Highlight the correct option in green

        allButtons.forEach(function(button) {

            if (button.textContent === correctAnswer) {

                button.classList.add("correct");

            }

        });

    }

    // Disable all option buttons after selection

    allButtons.forEach(function(button) {

        button.disabled = true;

    });

    // Update score display

    scoreDisplay.textContent = `Score: ${score}`;

    // Enable Next Question button

    nextButton.disabled = false;

}


// STEP 6: Function to move to the next question

function nextQuestion() {

    currentQuestionIndex++;

    // Check whether all questions are completed

    if (currentQuestionIndex < questions.length) {

        displayQuestion();

    }

    else {

        showFinalResult();

    }

}


// STEP 7: Function to display the final result

function showFinalResult() {

    // Hide quiz section

    quizSection.hidden = true;

    // Show result section

    resultSection.hidden = false;

    // Display final score

    finalScore.textContent =
        `You scored ${score} out of ${questions.length}`;

    // Display feedback based on score

    if (score === questions.length) {

        resultFeedback.textContent =
            "Excellent! Perfect score. You are a JavaScript expert!";

    }

    else if (score >= 6) {

        resultFeedback.textContent =
            "Great job! You have a good understanding of JavaScript.";

    }

    else if (score >= 4) {

        resultFeedback.textContent =
            "Good effort! Keep practising to improve your knowledge.";

    }

    else {

        resultFeedback.textContent =
            "Keep learning! Revise JavaScript basics and try again.";

    }

}


// STEP 8: Function to restart the quiz

function restartQuiz() {

    // Reset question index

    currentQuestionIndex = 0;

    // Reset score

    score = 0;

    // Reset answer selection

    answerSelected = false;

    // Hide result section

    resultSection.hidden = true;

    // Show quiz section

    quizSection.hidden = false;

    // Display first question again

    displayQuestion();

}


// STEP 9: Add event listeners to buttons

nextButton.addEventListener("click", nextQuestion);

restartButton.addEventListener("click", restartQuiz);


// STEP 10: Start the quiz

displayQuestion();
