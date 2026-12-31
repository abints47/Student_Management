const form = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const rememberMe = document.getElementById("rememberMe");

const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const successMsg = document.getElementById("successMsg");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const savedEmail = localStorage.getItem("rememberedEmail");
if (savedEmail) {
  email.value = savedEmail;
  rememberMe.checked = true;
}

// Toggle password visibility
togglePassword.addEventListener("click", () => {
  const isHidden = password.type === "password";
  password.type = isHidden ? "text" : "password";
  togglePassword.textContent = isHidden ? "Hide" : "Show";
});

function setError(input, errorEl, message) {
  errorEl.textContent = message;
  input.classList.toggle("invalid", Boolean(message));
}

// Clear errors as the user types
email.addEventListener("input", () => setError(email, emailError, ""));
password.addEventListener("input", () => setError(password, passwordError, ""));

form.addEventListener("submit", (e) => {
  e.preventDefault();
  successMsg.textContent = "";

  const emailValue = email.value.trim();
  const passwordValue = password.value;
  let isValid = true;

  if (!emailPattern.test(emailValue)) {
    setError(email, emailError, "Please enter a valid email address.");
    isValid = false;
  } else {
    setError(email, emailError, "");
  }

  if (passwordValue.length < 8) {
    setError(password, passwordError, "Password must be at least 8 characters.");
    isValid = false;
  } else {
    setError(password, passwordError, "");
  }

  if (!isValid) return;

  // Handle "Remember me"
  if (rememberMe.checked) {
    localStorage.setItem("rememberedEmail", emailValue);
  } else {
    localStorage.removeItem("rememberedEmail");
  }

  successMsg.textContent = `Welcome back, ${emailValue}!`;
  password.value = "";
  password.type = "password";
  togglePassword.textContent = "Show";
});