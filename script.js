document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Stop form submit

  // Input values
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();

  // Error message elements
  let nameError = document.getElementById("nameError");
  let emailError = document.getElementById("emailError");
  let messageError = document.getElementById("messageError");
  let successMessage = document.getElementById("successMessage");

  // Reset messages
  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";
  successMessage.textContent = "";

  let isValid = true;

// Name validation (only letters allowed)
let namePattern = /^[A-Za-z\s]+$/;  // only alphabets and spaces
if (name === "") {
  nameError.textContent = "Name is required";
  isValid = false;
} else if (!namePattern.test(name)) {
  nameError.textContent = "Name must contain only letters";
  isValid = false;
}


  // Email validation using Regex
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (email === "") {
    emailError.textContent = "Email is required";
    isValid = false;
  } else if (!emailPattern.test(email)) {
    emailError.textContent = "Enter a valid email";
    isValid = false;
  }

  // Message validation
  if (message === "") {
    messageError.textContent = "Message is required";
    isValid = false;
  }

  // If all valid
  if (isValid) {
    successMessage.textContent = "Form submitted successfully!";
    document.getElementById("contactForm").reset();
  }
});
