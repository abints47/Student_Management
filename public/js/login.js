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

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  successMsg.textContent = "";
  successMsg.classList.remove("error");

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

  const submitBtn = form.querySelector(".submit-btn");
  submitBtn.disabled = true;
  submitBtn.textContent = "Logging in...";

  try {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: emailValue, password: passwordValue })
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || "Failed to log in.");
    }

    
    // Store the JWT so the student page can authenticate its API calls
    localStorage.setItem("token", data.token);

    if (rememberMe.checked) {
      localStorage.setItem("rememberedEmail", emailValue);
    } else {
      localStorage.removeItem("rememberedEmail");
    }

    successMsg.textContent = `Welcome back, ${data.user.fullName}!`;
    password.value = "";
    password.type = "password";
    togglePassword.textContent = "Show";

    // Redirect to the main student management page
    window.location.href = "/";
  } catch (error) {
    successMsg.textContent = error.message;
    successMsg.classList.add("error");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Log In";
  }
});