const loginForm = document.querySelector('.login_form');
const email = document.querySelector('#email');
const pwd = document.querySelector('#password');
const emailError = document.querySelector('.email_error');
const passwordError = document.querySelector('.password_error');
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

loginForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const userEmail = email.value.trim().toLowerCase();
    const userPassword = pwd.value;

    let isValid = true;

    // Email validation
    if (userEmail === "") {
        emailError.textContent = "Email is required";
        isValid = false;
    }
    else if (!emailPattern.test(userEmail)) {
        emailError.textContent = "Please enter a valid email";
        isValid = false;
    }
    else {
        emailError.textContent = "";
    }

    // Password validation
    if (userPassword === "") {
        passwordError.textContent = "Password is required";
        isValid = false;
    }
    else if (userPassword.length < 6) {
        passwordError.textContent = "Password must be at least 6 characters";
        isValid = false;
    }
    else {
        passwordError.textContent = "";
    }

    if (!isValid) {
        return;
    }

    // Get registered users
    const users = JSON.parse(localStorage.getItem('users')) || [];

    // Find matching email
    const existingUser = users.find(function(user) {
        return user.email === userEmail;
    });

    if (!existingUser) {
        emailError.textContent = "Email is not registered";
        return;
    }

    // Check password
    if (existingUser.password !== userPassword) {
        passwordError.textContent = "Incorrect password";
        return;
    }

    // Save logged-in user details
    const loggedInUser = {
        name: existingUser.name,
        email: existingUser.email,
        phone: existingUser.phone
    };

    localStorage.setItem('loggedInUser', JSON.stringify(loggedInUser));

    alert("Login successful!");
    window.location.href = "./index.html";
});

email.addEventListener('input',function(){
    console.log(email.value)
    const emailUser = email.value.trim();
    if(emailUser === ""){
        emailError.textContent = 'Email is required';
    }else if(!emailPattern.test(emailUser)){
        emailError.textContent = "Please enter a valid email";
    }
    else{
        emailError.textContent = ""; 
    }
});

pwd.addEventListener('input',function(){
    const userPassword = pwd.value.trim();
    if(userPassword === ""){
        passwordError.textContent='Password is required'
    }
    else if (userPassword.length < 6) {
        passwordError.textContent = "Password must be at least 6 characters";
    }
    else{
        passwordError.textContent = "";  
    }
})