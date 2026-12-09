
const questions = [
    {
        question: "Which language is used for web development?",
        options: ["Python", "JavaScript", "C", "SQL"],
        answer: "JavaScript"
    },
    {
        question: "Which keyword is used to declare a variable?",
        options: ["print", "display", "let", "write"],
        answer: "let"
    },
    {
        question: "Which method adds an element to an array?",
        options: ["push()", "pop()", "shift()", "slice()"],
        answer: "push()"
    },
    {
        question: "Which symbol is used for strict equality?",
        options: ["=", "==", "===", "!="],
        answer: "==="
    },
    {
        question: "Which method selects an element by ID?",
        options: [
            "getElementById()",
            "queryAll()",
            "getClass()",
            "getElement()"
        ],
        answer: "getElementById()"
    },
    {
        question: "Which loop runs while a condition is true?",
        options: ["for", "while", "foreach", "switch"],
        answer: "while"
    },
    {
        question: "Which method creates an HTML element?",
        options: [
            "appendChild()",
            "createElement()",
            "innerHTML()",
            "getElement()"
        ],
        answer: "createElement()"
    },
    {
        question: "Which event occurs when a button is clicked?",
        options: ["mouseover", "change", "click", "load"],
        answer: "click"
    }
];

let currentQuestion = 0;
let score = 0;

const quizContainer = document.getElementById("quiz-container");


function showQuestion() {

    
    quizContainer.innerHTML = "";
    let q = questions[currentQuestion];
    let questionText = document.createElement("h2");
    questionText.textContent = q.question;

    quizContainer.appendChild(questionText);


   

    for (let i = 0; i < q.options.length; i++) {

        let optionButton = document.createElement("button");

        optionButton.textContent = q.options[i];

        optionButton.classList.add("option");

        quizContainer.appendChild(optionButton);


    

        optionButton.addEventListener("click", function() {

            checkAnswer(optionButton, q.options[i], q.answer);

        });

    }



    let feedback = document.createElement("p");
    feedback.id = "feedback";

    quizContainer.appendChild(feedback);


   

    let nextButton = document.createElement("button");

    nextButton.textContent = "Next Question";
    nextButton.id = "next-btn";
    nextButton.disabled = true;

    quizContainer.appendChild(nextButton);


    nextButton.addEventListener("click", function() {

        currentQuestion++;

        if (currentQuestion < questions.length) {
            showQuestion();
        } else {
            showResult();
        }

    });

}


function checkAnswer(button, selectedAnswer, correctAnswer) {

    let feedback = document.getElementById("feedback");

    let optionButtons = document.querySelectorAll(".option");

    for (let i = 0; i < optionButtons.length; i++) {
        optionButtons[i].disabled = true;
    }

    if (selectedAnswer === correctAnswer) {

        button.classList.add("correct");

        feedback.textContent = "Correct Answer!";

        score++;

    } else {

        button.classList.add("wrong");

        feedback.textContent = "Wrong Answer! Correct answer is: " + correctAnswer;

        for (let i = 0; i < optionButtons.length; i++) {

            if (optionButtons[i].textContent === correctAnswer) {
                optionButtons[i].classList.add("correct");
            }

        }

    }

    document.getElementById("next-btn").disabled = false;

}

function showResult() {

    quizContainer.innerHTML = "";

    let resultHeading = document.createElement("h2");

    resultHeading.textContent =
        "You scored " + score + " out of " + questions.length;

    quizContainer.appendChild(resultHeading);


    let message = document.createElement("p");

    if (score >= 7) {
        message.textContent = "Excellent! Great job!";
    } else if (score >= 4) {
        message.textContent = "Good effort! Keep practising!";
    } else {
        message.textContent = "Keep learning! You can do better!";
    }

    quizContainer.appendChild(message);

    let restartButton = document.createElement("button");

    restartButton.textContent = "Restart Quiz";
    restartButton.id = "restart-btn";

    quizContainer.appendChild(restartButton);


    restartButton.addEventListener("click", function() {

        currentQuestion = 0;
        score = 0;

        showQuestion();

    });

}




showQuestion();
