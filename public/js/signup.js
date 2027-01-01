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

function showMessage(message, type = "success") {
  successMsg.textContent = message;
  successMsg.classList.toggle("error", type === "error");
}

fullName.addEventListener("input", () => setError(fullName, nameError, ""));
email.addEventListener("input", () => setError(email, emailError, ""));
password.addEventListener("input", () => setError(password, passwordError, ""));
confirmPassword.addEventListener("input", () => setError(confirmPassword, confirmError, ""));

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  showMessage("");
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

  if (!isValid) return;

  const submitBtn = form.querySelector(".submit-btn");
  submitBtn.disabled = true;
  submitBtn.textContent = "Creating account...";

  try {
    const res = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: fullName.value.trim(),
        email: email.value.trim(),
        password: password.value
      })
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || "Failed to create account.");
    }

    // Store the JWT and user so the student dashboard can authenticate its API calls
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    showMessage(`Account created for ${data.user.fullName}!`, "success");
    form.reset();
    password.type = "password";
    togglePassword.textContent = "Show";

    // New accounts are students, so go to the student profile dashboard
    window.location.href = data.user.role === "admin" ? "/admin" : "/student";
  } catch (error) {
    showMessage(error.message, "error");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Sign Up";
  }
});
