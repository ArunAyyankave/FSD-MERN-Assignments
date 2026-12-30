const loginForm = document.querySelector("#login-form");
const loginMessage = document.querySelector("#login-message");

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  loginMessage.textContent = "Your details are valid, but sign-in is not connected in this sample.";
});
