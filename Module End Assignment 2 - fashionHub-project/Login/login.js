const form = document.querySelector(".login-form");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// form.addEventListener("submit", (event)=>{
//     event.preventDefault();

//     const emailInput = document.getElementById("email");
//     const email = document.getElementById("email").value.trim();
//     const password = document.getElementById("password").value;
//     const emailError = document.getElementById("emailError");
//     const passwordError = document.getElementById("passwordError");

//     // Clear previous error messages
//     emailError.textContent = "";
//     passwordError.textContent = "";

//     // Initially assume the form is valid
//     let isValid = true;

//     if(email === ""){
//         emailError.textContent = "Please enter your email";
//         emailError.style.color = "red";
//         isValid = false;
//     } else if(!emailPattern.test(email)) {
//         emailError.textContent = "Please enter a valid email";
//         emailError.style.color = "red";
//         isValid = false;
//     }

//     if(password === ""){
//         passwordError.textContent = "Please enter your password";
//         passwordError.style.color = "red";
//         isValid = false;
//     }

//     if (isValid) {
//         alert("Your details are valid!");
//         window.location.href = "../Home/home.html";
//     }
// })

const emailInput = document.getElementById("email");
const emailError = document.getElementById("emailError");
const passwordInput = document.getElementById("password");
const passwordError = document.getElementById("passwordError");

// REAL-TIME VALIDATION

form.addEventListener("input", (event) => {

    // EMAIL VALIDATION

    if (event.target === emailInput) {

        const email = emailInput.value.trim();

        if (email === "") {
            emailError.textContent = "Please enter your email";
            emailError.style.color = "red";
        }
        else if (!emailPattern.test(email)) {
            emailError.textContent = "Please enter a valid email";
            emailError.style.color = "red";
        }
        else {
            emailError.textContent = "";
        }

    }


    // PASSWORD VALIDATION

    if (event.target === passwordInput) {

        const password = passwordInput.value;

        if (password === "") {
            passwordError.textContent = "Please enter your password";
            passwordError.style.color = "red";
        }
        else {
            passwordError.textContent = "";
        }

    }

});


// FORM SUBMISSION VALIDATION

form.addEventListener("submit", (event) => {

    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    // Clear previous error messages
    emailError.textContent = "";
    passwordError.textContent = "";

    // Initially assume the form is valid
    let isValid = true;


    // EMAIL VALIDATION

    if (email === "") {
        emailError.textContent = "Please enter your email";
        emailError.style.color = "red";
        isValid = false;
    }
    else if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email";
        emailError.style.color = "red";
        isValid = false;
    }


    // PASSWORD VALIDATION

    if (password === "") {
        passwordError.textContent = "Please enter your password";
        passwordError.style.color = "red";
        isValid = false;
    }


    // NAVIGATION

    if (isValid) {
        alert("Your details are valid!");
        window.location.href = "../Home/home.html";
    }

});