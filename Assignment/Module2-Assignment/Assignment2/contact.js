const contactForm = document.querySelector("#contact-form");
const contactFormMessage = document.querySelector("#contact-form-message");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  contactFormMessage.textContent = "Your message is valid, but sending is not connected in this sample.";
});
