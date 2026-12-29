const questions = [
    {
        question: "Which array method adds one or more elements to the end of an array and returns the new length?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        answer: "push()"
    },
    {
        question: "How do you access the value of the title property on an object named course using dot notation?",
        options: ["course.title", "course['title']", "course->title", "course:title"],
        answer: "course.title"
    },
    {
        question: "Which loop is best suited when you want to iterate over a known number of items using an index counter i?",
        options: ["for loop", "while loop", "do-while loop", "for-in loop"],
        answer: "for loop"
    },
    {
        question: "Which method attaches an event listener function to a DOM element without overwriting existing listeners?",
        options: ["addEventListener()", "attachEvent()", "bind()", "on()"],
        answer: "addEventListener()"
    },
    {
        question: "Which DOM method creates a new HTML element node in memory that you can later append to the page?",
        options: ["createElement()", "createDocumentFragment()", "cloneNode()", "insertAdjacentElement()"],
        answer: "createElement()"
    },
    {
        question: "Which array method removes and returns the first element of an array, shifting remaining elements left?",
        options: ["shift()", "pop()", "unshift()", "splice()"],
        answer: "shift()"
    },
    {
        question: "What does the filter() method do in JavaScript?",
        options: [
            "It removes elements from an array",
            "It creates a new array with elements that pass a test",
            "It sorts the elements of an array",
            "It reduces the elements of an array to a single value"
        ],
        answer: "It creates a new array with elements that pass a test"
    },
    {
        question: "Which DOM method is used to select an element by its ID?",
        options: ["getElementById()", "getElementsByClassName()", "getElementsByTagName()", "querySelector()"],
        answer: "getElementById()"
    }
];

const quizCard = document.getElementsByClassName("quiz-card")[0];

let currentQuestionIndex = 0;
let score = 0;

function displayQuestion() {

    quizCard.textContent ="";
    const currentQuestion = questions[currentQuestionIndex];

    // Create top header container
    const quizHeader = document.createElement("div");
    quizHeader.classList.add("quiz-header");

    // Create question count
    const questionCount = document.createElement("span");
    questionCount.textContent =
        `Question ${currentQuestionIndex + 1} of ${questions.length}`;
    questionCount.classList.add("question-count");

    // Create score display
    const scoreDisplay = document.createElement("span");
    scoreDisplay.id = "score-display";
    scoreDisplay.textContent = `Score: ${score}`;

    // Append both elements to header
    quizHeader.appendChild(questionCount);
    quizHeader.appendChild(scoreDisplay);

    // Append header to quiz container
    quizCard.appendChild(quizHeader);

    const questionElement = document.createElement("h2");
    questionElement.textContent =`Question ${currentQuestionIndex + 1}: ${currentQuestion.question}`;
    quizCard.appendChild(questionElement);

    // Create options
    currentQuestion.options.forEach((option) => {
        const optionButton = document.createElement("button");
        optionButton.textContent = option;
        optionButton.classList.add("option-btn");

        optionButton.addEventListener("click", function () {
            checkAnswer(optionButton, option);
        });
        quizCard.appendChild(optionButton);
    });


    // Create feedback element
    const feedback = document.createElement("p");
    feedback.id = "feedback";
    feedback.textContent = "Choose an option to move to the next question.";
    feedback.style.color = "gray";
    quizCard.appendChild(feedback);

    // Create Next Question button
    const nextButton = document.createElement("button");
    nextButton.id = "next-btn";
    nextButton.textContent = "Next Question";
    nextButton.disabled = true;
    quizCard.appendChild(nextButton);


    // Next question event
    nextButton.addEventListener("click", function () {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            displayQuestion();
        } else {

            showFinalScore();
        }
    });
}


function checkAnswer(selectedButton, selectedOption) {
    const currentQuestion = questions[currentQuestionIndex];
    const optionButtons = document.querySelectorAll(".option-btn");
    const feedback = document.getElementById("feedback");
    const nextButton = document.getElementById("next-btn");

    // Disable all option buttons
    optionButtons.forEach((button) => {
        button.disabled = true;
    });

    // Check selected answer
    if (selectedOption === currentQuestion.answer) {
        selectedButton.classList.add("correct");
        feedback.textContent = "Correct Answer!";
        feedback.style.color = "green";
        score++;
    } else {
        selectedButton.classList.add("wrong");
        feedback.textContent =
            `Wrong Answer!`;
        feedback.style.color = "red";
        // Highlight the correct option
        optionButtons.forEach((button) => {
            if (button.textContent === currentQuestion.answer) {
                button.classList.add("correct");
            }
        });
    }
    // Enable Next Question button
    nextButton.disabled = false;
}

function showFinalScore() {
    quizCard.textContent = "";
    const finalScoreHeading = document.createElement("h3");
    finalScoreHeading.textContent = "Quiz Completed!";
    quizCard.appendChild(finalScoreHeading);
    const resultHeading = document.createElement("h2");

    let message = "";

    if (score >= 7) {
        message = "Excellent! Great job!";
    } else if (score >= 5) {
        message = "Good work! Keep practicing.";
    } else if (score >= 3) {
        message = "Not bad! Keep learning.";
    } else {
        message = "Keep practicing, Good Luck!";
    }

    resultHeading.textContent =
        `You scored ${score} out of ${questions.length} — ${message}`;
    quizCard.appendChild(resultHeading);


    // Create Restart button
    const restartButton = document.createElement("button");
    restartButton.id = "restart-btn";
    restartButton.textContent = "Restart Quiz";
    quizCard.appendChild(restartButton);


    // Restart event
    restartButton.addEventListener("click", function () {       
        currentQuestionIndex = 0;
        score = 0;
        displayQuestion();
    });

}
displayQuestion();