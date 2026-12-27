  // Demo only: no real accounts are checked or created.
  const $ = id => document.getElementById(id);
  const email = $("email"), password = $("password");
  let signUp = false;

  // Show or clear an inline error
  function setError(input, text) {
    $(input.id + "Error").textContent = text;
    input.setAttribute("aria-invalid", text ? "true" : "false");
  }
  function checkEmail() {
    const value = email.value.trim();
    const text = !value ? "Email is required."
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "Enter a valid email address." : "";
    setError(email, text);
    return !text;
  }
  function checkPassword() {
    const text = password.value ? "" : "Password is required.";
    setError(password, text);
    return !text;
  }
  email.addEventListener("input", () => setError(email, ""));
  password.addEventListener("input", () => setError(password, ""));

  // Show / hide password
  $("toggle").addEventListener("click", () => {
    const show = password.type === "password";
    password.type = show ? "text" : "password";
    $("toggle").textContent = show ? "Hide" : "Show";
    $("toggle").setAttribute("aria-label", show ? "Hide password" : "Show password");
  });

  // Remember only the email, never the password
  try {
    const saved = localStorage.getItem("email");
    if (saved) { email.value = saved; $("remember").checked = true; }
  } catch (e) {}

  // Submit (the Enter key works automatically)
  $("form").addEventListener("submit", e => {
    e.preventDefault();
    $("status").textContent = "";
    const emailOk = checkEmail(), passwordOk = checkPassword();
    if (!emailOk) return email.focus();
    if (!passwordOk) return password.focus();

    $("submit").disabled = true;
    $("spinner").hidden = false;
    $("submitText").textContent = "Please wait...";

    setTimeout(() => {           // pretend to contact a server
      $("submit").disabled = false;
      $("spinner").hidden = true;
      $("submitText").textContent = signUp ? "Create account" : "Sign in";
      try {
        if (!signUp && $("remember").checked) localStorage.setItem("email", email.value.trim());
        else if (!signUp) localStorage.removeItem("email");
      } catch (err) {}
      $("status").textContent = signUp ? "Demo: account form is valid." : "Demo: sign in successful.";
    }, 1500);
  });

  $("forgot").addEventListener("click", () => {
    if (!checkEmail()) return email.focus();
    $("status").textContent = "Demo: no reset email is actually sent.";
  });
  document.querySelectorAll(".social").forEach(button =>
    button.addEventListener("click", () => {
      $("status").textContent = "Demo: " + button.dataset.provider + " login is not connected.";
    }));

  // Switch between Sign in and Create account
  $("switch").addEventListener("click", () => {
    signUp = !signUp;
    $("subtitle").textContent = signUp ? "Create your account." : "Welcome back! Please sign in.";
    $("submitText").textContent = signUp ? "Create account" : "Sign in";
    $("footerText").textContent = signUp ? "Already have an account?" : "New here?";
    $("switch").textContent = signUp ? "Sign in" : "Create an account";
    $("options").style.display = signUp ? "none" : "flex";
    password.autocomplete = signUp ? "new-password" : "current-password";
    password.value = "";
    setError(email, ""); setError(password, ""); $("status").textContent = "";
  });
