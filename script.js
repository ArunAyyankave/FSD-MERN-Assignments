const questions=[
    {
        question:"What does HTML stand for?",
        options:[
            "Hyper Text Markup Language",
            "High Text Markup Language",
            "Hyper Tool Markup Language",
            "Home Text Markup Language"
        ],
        correctAnswer:"Hyper Text Markup Language"
    },
    {
    question: "What does CSS stand for?",
    options: [
        "Computer Style Sheets",
        "Cascading Style Sheets",
        "Creative Style Sheets",
        "Colorful Style Sheets"
    ],
    correctAnswer: "Cascading Style Sheets"
},
{
    question: "Which language is used to make web pages interactive?",
    options: [
        "HTML",
        "CSS",
        "JavaScript",
        "SQL"
    ],
    correctAnswer: "JavaScript"
},
{
    question: "Which keyword is used to declare a variable in JavaScript?",
    options: [
        "var",
        "int",
        "string",
        "define"
    ],
    correctAnswer: "var"
},
{
    question: "Which symbol is used for a single-line comment in JavaScript?",
    options: [
        "<!-- -->",
        "//",
        "**",
        "##"
    ],
    correctAnswer: "//"
},
{
    question: "Which method is used to print something in the browser console?",
    options: [
        "console.log()",
        "print()",
        "document.write()",
        "display()"
    ],
    correctAnswer: "console.log()"
},
{
    question: "Which method adds an element to the end of an array?",
    options: [
        "pop()",
        "shift()",
        "push()",
        "unshift()"
    ],
    correctAnswer: "push()"
},
{
    question: "Which operator checks both value and data type?",
    options: [
        "=",
        "==",
        "===",
        "!="
    ],
    correctAnswer: "==="
}
];
// display the question 
const questionElement=document.getElementById("question");
const optionsContainer=document.getElementById("options-container");
const feedbackElement=document.getElementById("feedback");
const scoreElement=document.getElementById("score");
const nextButton=document.getElementById("next-btn");
const quizBox=document.getElementById("quiz-box");
const resultBox=document.getElementById("result-box");
const finalScoreElement=document.getElementById("final-score");
const restartButton=document.getElementById("restart-btn");

let currentQuestionIndex=0;
let score=0;
function displayQuestion(){
    questionElement.textContent=questions[currentQuestionIndex].question;
    optionsContainer.innerHTML="";
    feedbackElement.textContent="";
    feedbackElement.style.color="#158030";
    nextButton.disabled=true;
//Display the options

questions[currentQuestionIndex].options.forEach((option)=>{
const button=document.createElement("button");
button.textContent=option;
button.classList.add("option-btn");
button.addEventListener("click",()=>{
    
    
    if(option===questions[currentQuestionIndex].correctAnswer){
        
        feedbackElement.textContent="Correct Answer!";
        button.style.backgroundColor= "#16A34A";
        console.log("Correct Answer");
        score++;
        scoreElement.textContent="Score : " +score;
    }else{ 

       

        feedbackElement.textContent="Wrong Answer! Correct Answer is : " +questions[currentQuestionIndex].correctAnswer;
        button.style.backgroundColor="#DC2626";
         feedbackElement.style.color="red";
        console.log("Wrong Answer");
        
    }
    nextButton.disabled=false;
    optionsContainer.querySelectorAll("button").forEach((btn)=>{
        btn.disabled=true;
    })

})
optionsContainer.appendChild(button);
});

}
//Result function
function showResult(){
    quizBox.style.display="none";
    resultBox.style.display="block";

    finalScoreElement.textContent="You scored " + score +" out of " + questions.length;
}

//next button event
nextButton.addEventListener("click", ()=>{
    currentQuestionIndex++;
    if(currentQuestionIndex<questions.length){
        displayQuestion();
    }
    else{
        showResult();
    }
    
});
//Restart button event
restartButton.addEventListener("click",()=>{
    currentQuestionIndex=0;
    score=0;
    scoreElement.textContent="Score: 0";
    quizBox.style.display="block";
    resultBox.style.display="none";
    displayQuestion();
})
displayQuestion();
