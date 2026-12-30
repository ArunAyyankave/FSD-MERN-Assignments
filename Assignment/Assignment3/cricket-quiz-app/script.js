// 1. Create an array of cricket question objects
const questions = [
    {
        question: "How many players are there in one cricket team on the field?",
        options: ["9", "10", "11", "12"],
        answer: "11"
    },
    {
        question: "How many legal balls are there in a standard over?",
        options: ["4", "5", "6", "8"],
        answer: "6"
    },
    {
        question: "What is the name of a score of 100 runs by one batter?",
        options: ["Half-century", "Century", "Double", "Maiden"],
        answer: "Century"
    },
    {
        question: "Which player is allowed to wear gloves and stand behind the stumps?",
        options: ["Bowler", "Wicketkeeper", "Umpire", "Captain"],
        answer: "Wicketkeeper"
    },
    {
        question: "How many runs are awarded when the ball crosses the boundary without bouncing?",
        options: ["2", "3", "4", "6"],
        answer: "6"
    },
    {
        question: "What does LBW stand for in cricket?",
        options: ["Leg Before Wicket", "Long Bat Wicket", "Last Ball Wide", "Leg Behind Wood"],
        answer: "Leg Before Wicket"
    },
    {
        question: "Which format of international cricket is played over five days?",
        options: ["T20 International", "ODI", "Test cricket", "The Hundred"],
        answer: "Test cricket"
    },
    {
        question: "What is it called when a bowler takes three wickets in three consecutive deliveries?",
        options: ["Century", "Hat-trick", "Maiden over", "Run out"],
        answer: "Hat-trick"
    }
];

// 2. Create variables
let currentQuestionIndex = 0;
let score = 0;

// 3. Select HTML elements using DOM methods
const questionNumber = document.getElementById("question-number");
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const feedbackElement = document.getElementById("feedback");
const nextButton = document.getElementById("next-btn");
const quizBox = document.getElementById("quiz-box");
const resultBox = document.getElementById("result-box");
const finalScore = document.getElementById("final-score");
const message = document.getElementById("message");
const restartButton = document.getElementById("restart-btn");

// 4. Function to display the current question
function showQuestion() {
    let currentQuestion = questions[currentQuestionIndex];

    questionNumber.textContent =
        "Question " + (currentQuestionIndex + 1) +
        " of " + questions.length;

    questionElement.textContent = currentQuestion.question;
    optionsElement.innerHTML = "";
    feedbackElement.textContent = "";
    nextButton.disabled = true;

    // Create option buttons using a loop
    for (let i = 0; i < currentQuestion.options.length; i++) {
        let button = document.createElement("button");
        button.textContent = currentQuestion.options[i];
        button.classList.add("option-btn");

        button.addEventListener("click", function() {
            checkAnswer(button, currentQuestion.answer);
        });

        optionsElement.appendChild(button);
    }
}

// 5. Function to check the selected answer
function checkAnswer(selectedButton, correctAnswer) {
    let allButtons = optionsElement.children;

    // Disable all options and highlight the correct answer
    for (let i = 0; i < allButtons.length; i++) {
        allButtons[i].disabled = true;

        if (allButtons[i].textContent === correctAnswer) {
            allButtons[i].classList.add("correct");
        }
    }

    if (selectedButton.textContent === correctAnswer) {
        score++;
        feedbackElement.textContent = "Correct Answer!";
        feedbackElement.style.color = "green";
    } else {
        selectedButton.classList.add("wrong");
        feedbackElement.textContent =
            "Wrong Answer! Correct answer: " + correctAnswer;
        feedbackElement.style.color = "red";
    }

    nextButton.disabled = false;
}

// 6. Next question button event
nextButton.addEventListener("click", function() {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

// 7. Function to display the final result
function showResult() {
    quizBox.style.display = "none";
    resultBox.style.display = "block";

    finalScore.textContent =
        "You scored " + score + " out of " + questions.length;

    if (score >= 7) {
        message.textContent = "Excellent! You are a cricket champion!";
    } else if (score >= 5) {
        message.textContent = "Good job! You know your cricket!";
    } else if (score >= 3) {
        message.textContent = "Not bad! Keep practicing your cricket knowledge.";
    } else {
        message.textContent = "Keep learning and try again!";
    }
}

// 8. Restart quiz button event
restartButton.addEventListener("click", function() {
    currentQuestionIndex = 0;
    score = 0;
    resultBox.style.display = "none";
    quizBox.style.display = "block";
    showQuestion();
});

// 9. Start the quiz
showQuestion();
