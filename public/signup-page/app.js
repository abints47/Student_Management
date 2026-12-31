const form = document.getElementById("signupForm");
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const togglePassword = document.getElementById("togglePassword");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmError = document.getElementById("confirmError");
const successMsg = document.getElementById("successMsg");

togglePassword.addEventListener("click", () => {
  const isPassword = password.type === "password";
  password.type = isPassword ? "text" : "password";
  togglePassword.textContent = isPassword ? "Hide" : "Show";
});

// Helper to show/clear errors
function setError(input, errorEl, message) {
  errorEl.textContent = message;
  input.classList.toggle("invalid", Boolean(message));
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  successMsg.textContent = "";
  let isValid = true;

  // Validate Name
  if (fullName.value.trim().length < 2) {
    setError(fullName, nameError, "Please enter your full name.");
    isValid = false;
  } else {
    setError(fullName, nameError, "");
  }

  // Validate Email
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.value.trim())) {
    setError(email, emailError, "Please enter a valid email address.");
    isValid = false;
  } else {
    setError(email, emailError, "");
  }

  // Validate Password
  if (password.value.length < 8) {
    setError(password, passwordError, "Password must be at least 8 characters.");
    isValid = false;
  } else {
    setError(password, passwordError, "");
  }

  // Validate Confirm Password
  if (confirmPassword.value !== password.value || confirmPassword.value === "") {
    setError(confirmPassword, confirmError, "Passwords do not match.");
    isValid = false;
  } else {
    setError(confirmPassword, confirmError, "");
  }

  // Submit if valid
  if (isValid) {
    successMsg.textContent = `Account created for ${fullName.value.trim()}!`;
    form.reset();
    password.type = "password";
    togglePassword.textContent = "Show";
  }
});