const questions = [
    {
        question: "What is JavaScript?",
        options: ["Programming Language", "Database", "Operating System", "Browser"],
        answer: "Programming Language"
    },
    {
        question: "Which keyword declares a variable?",
        options: ["print", "let", "display", "write"],
        answer: "let"
    },
    {
        question: "Which method adds an element to the DOM?",
        options: ["appendChild()", "console.log()", "forEach()", "return"],
        answer: "appendChild()"
    },

{
    question: "Which method is used to select an HTML element by ID?",
    options: ["querySelectorAll()", "getElementById()", "createElement()", "appendChild()"],
    answer: "getElementById()"
},
{
    question: "Which keyword is used to declare a constant?",
    options: ["var", "let", "const", "static"],
    answer: "const"
},
{
    question: "Which method converts JSON data into a JavaScript object?",
    options: ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.object()"],
    answer: "JSON.parse()"
},
{
    question: "Which event occurs when a user clicks a button?",
    options: ["change", "submit", "mouseover", "click"],
    answer: "click"
},
{
    question: "Which property is used to change the text inside an HTML element?",
    options: ["innerHTML", "textContent", "style", "classList"],
    answer: "textContent"
}

];

let currentquestionindex= 0;
let score = 0;


document.getElementById("feedback").textContent="";

const nextButton = document.getElementById("next-btn")
nextButton.disabled=true;


function renderquestion(){
    let answered = false;
    nextButton.disabled = true;

    document.getElementById("feedback").textContent = "";

    document.getElementById("question-number").textContent="Question" +" "+ (currentquestionindex +1)+" "+ "of"+ " "+questions.length

    document.getElementById("score-display").textContent = "Score: " + score;

    const currentquestion=questions[currentquestionindex]

    const progress =((currentquestionindex +1)/questions.length)*100;
    document.getElementById("progress-bar").style.width =progress +"%"

    document.getElementById("question-text").textContent=currentquestion.question;

    const optionContainer =document.getElementById("option-container");
    optionContainer.innerHTML="";

    currentquestion.options.forEach(function(option){
        const optionButton =document.createElement("button")
        optionButton.textContent=option;

        optionContainer.appendChild(optionButton)

        optionButton.addEventListener("click",function(){
            if(answered){
                return
            }
            answered=true
            nextButton.disabled = false;

            const feedback = document.getElementById("feedback")

            if(option===currentquestion.answer){
                score++;   
                document.getElementById("score-display").textContent = "Score: " + score;
                optionButton.style.backgroundColor="green"
                feedback.textContent="Correct Answer"


            }else{
                optionButton.style.backgroundColor="red"
                feedback.textContent="Correct Answer is :"+" "+currentquestion.answer
                
                const buttons = optionContainer.querySelectorAll("button")

                buttons.forEach(function(button){
                    if(button.textContent===currentquestion.answer){
                        button.style.backgroundColor="green"
                    }
                })
            }
        })

    })

}

nextButton.addEventListener("click",function(){
    if(currentquestionindex < questions.length-1){
        currentquestionindex++;
        renderquestion()
    }else{
        document.getElementById("quiz-screen").classList.add("hidden");
        const resultScreen = document.getElementById("result-screen");
        resultScreen.classList.remove("hidden");

        resultScreen.innerHTML=`<h2>You Scored ${score} Out Of ${questions.length}</h2>
        <button id="restart-btn">Restart Quiz</button>`;

        let restartbtn =document.getElementById("restart-btn");
        restartbtn.addEventListener("click", function(){
            currentquestionindex=0;
            score=0
            document.getElementById("score-display").textContent = "Score: 0";

            document.getElementById("quiz-screen").classList.remove("hidden");
             resultScreen.classList.add("hidden");

            renderquestion()
        })
    }
})

renderquestion()





// console.log(Question1.question);
// console.log(Question1.answer);

// // 

// let score = 0;
// let answerd=false;

// const optioncontainer =document.getElementById("option-container")

// const feedback = document.getElementById("feedback")

// Question1.Options.forEach(function(option){
    
// const optionButton = document.createElement("button")

// optionButton.textContent=option


// optioncontainer.appendChild(optionButton)

// optionButton.addEventListener("click",function(){

//      if(answerd){
//          return
//      }
//      answerd=true;
//     if(option===Question1.answer){
//         score++;
//         feedback.textContent="Correct Answer";
//         optionButton.style.backgroundColor="green"
        
//         console.log(score);
//         document.getElementById("score-display").textContent=score;
        
        
//     }else{
//        feedback.textContent="Correct Answer is :"+Question1.answer
//        optionButton.style.backgroundColor="red"
        
//     }
// })


    

// })


// // const aaa =document.getElementById("question-text");
// // aaa.textContent="QUIZ APP"

// // const optioncontainer =document.getElementById("option-container")

// // const optionButton = document.createElement("button")

// // optionButton.textContent="Programming language"

// // optioncontainer.appendChild(optionButton)