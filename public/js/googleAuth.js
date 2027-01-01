(function () {
  const successMsg = document.getElementById("successMsg");

  function showMessage(message, type = "error") {
    if (!successMsg) return;
    successMsg.textContent = message;
    successMsg.classList.toggle("error", type === "error");
  }

  async function handleCredential(response) {
    showMessage("");

    try {
      const res = await fetch("/api/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credential: response.credential })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Google sign-in failed.");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      window.location.href = data.user.role === "admin" ? "/admin" : "/student";
    } catch (error) {
      showMessage(error.message || "Google sign-in failed.");
    }
  }

  function initGoogleButton() {
    const googleBtn = document.getElementById("googleBtn");
    if (!googleBtn || !window.google || !window.google.accounts) {
      return false;
    }

    fetch("/api/auth/google/config")
      .then((res) => res.json())
      .then((config) => {
        if (!config.clientId) {
          googleBtn.innerHTML = '<p class="google-unavailable">Google sign-in is not configured.</p>';
          return;
        }

        google.accounts.id.initialize({
          client_id: config.clientId,
          callback: handleCredential
        });

        google.accounts.id.renderButton(googleBtn, {
          theme: "outline",
          size: "large",
          width: 320,
          text: "continue_with"
        });
      })
      .catch(() => {
        googleBtn.innerHTML = '<p class="google-unavailable">Google sign-in is unavailable right now.</p>';
      });

    return true;
  }

  function start() {
    if (initGoogleButton()) return;

    // The Google script is loaded asynchronously, so retry briefly until it is ready
    let tries = 0;
    const timer = setInterval(() => {
      tries += 1;
      if (initGoogleButton() || tries >= 40) {
        clearInterval(timer);
      }
    }, 150);
  }

  if (document.readyState === "complete") {
    start();
  } else {
    window.addEventListener("load", start);
  }
})();
