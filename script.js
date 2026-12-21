
/* =====================================
   STEP 1: CREATE QUESTIONS ARRAY
===================================== */

// Create an array containing 8 question objects

const questions = [

    // Question 1
    {
        question: "Which HTML tag is used to create a hyperlink?",

        options: [
            "<link>",
            "<a>",
            "<href>",
            "<url>"
        ],

        answer: "<a>"
    },


    // Question 2
    {
        question: "Which CSS property is used to change text color?",

        options: [
            "font-style",
            "background-color",
            "color",
            "text-align"
        ],

        answer: "color"
    },


    // Question 3
    {
        question: "Which JavaScript keyword is used to declare a variable that can be reassigned?",

        options: [
            "const",
            "let",
            "static",
            "fixed"
        ],

        answer: "let"
    },


    // Question 4
    {
        question: "Which DOM method selects an HTML element using its ID?",

        options: [
            "getElementById()",
            "getElementsByClassName()",
            "createElement()",
            "appendChild()"
        ],

        answer: "getElementById()"
    },


    // Question 5
    {
        question: "Which JavaScript method adds an item to the end of an array?",

        options: [
            "pop()",
            "shift()",
            "push()",
            "slice()"
        ],

        answer: "push()"
    },


    // Question 6
    {
        question: "Which method is commonly used to loop through array items?",

        options: [
            "if()",
            "forEach()",
            "switch()",
            "break()"
        ],

        answer: "forEach()"
    },


    // Question 7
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


    // Question 8
    {
        question: "Which CSS property creates space inside an element?",

        options: [
            "margin",
            "padding",
            "border",
            "outline"
        ],

        answer: "padding"
    }

];


/* =====================================
   STEP 2: CREATE VARIABLES
===================================== */

// Store the current question index
let currentQuestionIndex = 0;

// Store the user's score
let score = 0;

// Check whether an answer is selected
let answerSelected = false;


/* =====================================
   STEP 3: SELECT HTML ELEMENTS
===================================== */

// Select HTML elements using DOM methods

const questionNumber = document.getElementById("question-number");

const questionText = document.getElementById("question");

const optionsContainer = document.getElementById("options-container");

const feedback = document.getElementById("feedback");

const nextButton = document.getElementById("next-btn");

const resultContainer = document.getElementById("result-container");


/* =====================================
   STEP 4: DISPLAY QUESTION
===================================== */

function showQuestion() {

    // Reset answer selection
    answerSelected = false;

    // Clear previous options
    optionsContainer.innerHTML = "";

    // Clear previous feedback
    feedback.textContent = "";

    // Disable next button
    nextButton.disabled = true;

    // Get the current question object
    const currentQuestion = questions[currentQuestionIndex];

    // Display question number
    questionNumber.textContent =
        "Question " + (currentQuestionIndex + 1) +
        " of " + questions.length;

    // Display question text
    questionText.textContent = currentQuestion.question;


    // Loop through each option
    currentQuestion.options.forEach(function(option) {

        // Create a new button
        const button = document.createElement("button");

        // Add option text
        button.textContent = option;

        // Add CSS class
        button.classList.add("option-btn");

        // Add click event
        button.addEventListener("click", function() {

            // Check the selected answer
            checkAnswer(option, button);

        });

        // Add button to the HTML container
        optionsContainer.appendChild(button);

    });

}


/* =====================================
   STEP 5: CHECK ANSWER
===================================== */

function checkAnswer(selectedAnswer, selectedButton) {

    // Prevent selecting multiple answers
    if (answerSelected === true) {

        return;

    }

    // Mark answer as selected
    answerSelected = true;

    // Get current question
    const currentQuestion = questions[currentQuestionIndex];

    // Get all option buttons
    const allButtons = document.querySelectorAll(".option-btn");


    // Check if selected answer is correct
    if (selectedAnswer === currentQuestion.answer) {

        // Increase score by 1
        score++;

        // Add green class
        selectedButton.classList.add("correct");

        // Display success message
        feedback.textContent = "Correct Answer! Well Done!";

    }

    else {

        // Add red class
        selectedButton.classList.add("wrong");

        // Display correct answer
        feedback.textContent =
            "Wrong Answer! Correct answer is: " +
            currentQuestion.answer;


        // Highlight the correct answer in green
        allButtons.forEach(function(button) {

            if (button.textContent === currentQuestion.answer) {

                button.classList.add("correct");

            }

        });

    }


    // Disable all option buttons
    allButtons.forEach(function(button) {

        button.disabled = true;

    });

    // Enable next question button
    nextButton.disabled = false;

}


/* =====================================
   STEP 6: NEXT QUESTION
===================================== */

// Add click event to Next Question button

nextButton.addEventListener("click", function() {

    // Increase question index
    currentQuestionIndex++;

    // Check if questions are remaining
    if (currentQuestionIndex < questions.length) {

        // Display next question
        showQuestion();

    }

    else {

        // Display final result
        showResult();

    }

});


/* =====================================
   STEP 7: SHOW FINAL SCORE
===================================== */

function showResult() {

    // Hide question elements
    questionNumber.style.display = "none";

    questionText.style.display = "none";

    optionsContainer.style.display = "none";

    feedback.style.display = "none";

    nextButton.style.display = "none";


    // Create feedback message based on score
    let message;

    if (score === 8) {

        message = "Excellent! Perfect Score!";

    }

    else if (score >= 6) {

        message = "Great Job! You have good development knowledge!";

    }

    else if (score >= 4) {

        message = "Good Try! Keep Practicing!";

    }

    else {

        message = "Keep Learning! Practice makes you better!";

    }


    // Display final score and feedback
    resultContainer.innerHTML =

        "<h2>You scored " + score +
        " out of " + questions.length + "</h2>" +

        "<p>" + message + "</p>" +

        "<button id='restart-btn'>Restart Quiz</button>";


    // Select restart button
    const restartButton = document.getElementById("restart-btn");

    // Add click event to restart button
    restartButton.addEventListener("click", restartQuiz);

}


/* =====================================
   STEP 8: RESTART QUIZ
===================================== */

function restartQuiz() {

    // Reset question index
    currentQuestionIndex = 0;

    // Reset score
    score = 0;

    // Reset answer selection
    answerSelected = false;

    // Show question elements again
    questionNumber.style.display = "block";

    questionText.style.display = "block";

    optionsContainer.style.display = "flex";

    feedback.style.display = "block";

    nextButton.style.display = "inline-block";

    // Clear previous result
    resultContainer.innerHTML = "";

    // Display first question again
    showQuestion();

}


/* =====================================
   STEP 9: START QUIZ
===================================== */

// Display first question when page loads
showQuestion();
