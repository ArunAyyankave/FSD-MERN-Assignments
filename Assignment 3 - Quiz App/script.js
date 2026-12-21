const questions = [
    {
        question: "Which loop is used to iterate directly over the values of an array?",
        options: ["for...in", "for...of", "while", "do...while"],
        answer: "for...of"
    },
    {
        question: "Which operator is commonly used to create a shallow copy of an object?",
        options: ["Rest operator", "Spread operator", "Assignment operator", "Comparison operator"],
        answer: "Spread operator"
    },
    {
        question: "What is a callback function in JavaScript?",
        options: [
            "A function that calls itself",
            "A function passed as an argument to another function",
            "A function that returns an array",
            "A function used only inside objects"
        ],
        answer: "A function passed as an argument to another function"
    },
    {
        question: "Which method returns all elements matching a CSS selector?",
        options: [
            "getElementById()",
            "querySelector()",
            "querySelectorAll()",
            "createElement()"
        ],
        answer: "querySelectorAll()"
    },
    {
        question: "Which method prevents a form from submitting and reloading the page by default?",
        options: [
            "stopPropagation()",
            "preventDefault()",
            "addEventListener()",
            "removeEventListener()"
        ],
        answer: "preventDefault()"
    },
    {
        question: "What are the three states of a JavaScript Promise?",
        options: [
            "Start, Stop, Finish",
            "Pending, Fulfilled, Rejected",
            "Loading, Success, Complete",
            "Open, Closed, Failed"
        ],
        answer: "Pending, Fulfilled, Rejected"
    },
    {
        question: "What is the output of the following code? console.log('A'); setTimeout(() => { console.log('B'); }, 0); console.log('C');",
        options: ["A B C", "B A C", "A C B", "C B A"],
        answer: "A C B"
    },
    {
        question: "Which method converts a Fetch API response body into JSON data?",
        options: [
            "JSON.stringify()",
            "JSON.parse()",
            "response.json()",
            "fetch.json()"
        ],
        answer: "response.json()"
    }
]

const question = document.getElementById("question");
const options = document.getElementById("options");
const feedback = document.getElementById("feedback");
const score = document.getElementById("score");
const nextButton = document.getElementById("next-btn");
const restartButton = document.getElementById("restart-btn");

let questionIndex = 0;
console.log(questions[0].question);
let scoreValue = 0;

//Display question
// question.textContent = questions[questionIndex].question;
const displayQuestions = ()=>{
    question.textContent = questions[questionIndex].question;
}
displayQuestions();

//Display options
const displayOptions = ()=>{
    options.innerHTML = "";

    // options.textContent = questions[questionIndex].options;
    questions[questionIndex].options.forEach(option => {
        const button = document.createElement("button");
        button.textContent = option;

        // Click event for each option
        button.addEventListener("click", () => {
            
            // We will check the selected answer here
            const correctAnswer = questions[questionIndex].answer;

            if (option === correctAnswer) {
                button.style.backgroundColor = "green";
                feedback.textContent = "Correct Answer!";
                feedback.style.color = "green"
                scoreValue++;

            } else {
                button.style.backgroundColor = "red";
                feedback.textContent = "Wrong Answer! Correct answer: " + correctAnswer;
                feedback.style.color = "red"

                // Highlight the correct answer
                const allButtons = options.querySelectorAll("button");

                allButtons.forEach(btn => {
                    if (btn.textContent === correctAnswer) {
                        btn.style.backgroundColor = "green";
                    }
                });
            }

            // Update score after checking the answer
            score.textContent = `Score: ${scoreValue} / ${questions.length}`;

            // Disable all options after selection
            const allButtons = options.querySelectorAll("button");

            allButtons.forEach(btn => {
                btn.disabled = true;
            });

            nextButton.disabled = false;

        });

        //Adding button to the option container
        options.appendChild(button);
    });
}
displayOptions();

nextButton.addEventListener("click", () => {
    questionIndex++;
    // console.log(questionIndex);

    feedback.textContent = "";
    nextButton.disabled = true;

    if(questionIndex < questions.length) {
        displayQuestions();
        displayOptions();
    } else {
        question.textContent = "Quiz Completed!";
        options.innerHTML = "";
         let message = "";

         //Feedback based on mark
        if (scoreValue >= 7) {
            message = "Excellent! Great job!";
        } else if (scoreValue >= 5) {
            message = "Good effort! Keep practising.";
        } else if (scoreValue >= 3) {
            message = "Not bad! You can improve.";
        } else {
            message = "Keep learning and try again!";
        }

        feedback.textContent = `You scored ${scoreValue} out of ${questions.length}. ${message}`;
        nextButton.style.display = "none";
    }
});


restartButton.addEventListener("click", () => {

    questionIndex = 0;
    scoreValue = 0;
    
    score.textContent = `Score: ${scoreValue} / ${questions.length}`;
    feedback.textContent = "";

    nextButton.disabled = true;
    nextButton.style.display = "inline-block";

    displayQuestions();
    displayOptions();
});
