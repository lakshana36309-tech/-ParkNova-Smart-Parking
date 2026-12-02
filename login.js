
// =====================================
// PARKNOVA LOGIN SYSTEM
// FRONT-END DEMONSTRATION ONLY
// =====================================

const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

// SHOW / HIDE PASSWORD
togglePassword.addEventListener("click", function () {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        togglePassword.textContent = "Show";
    }
});

// LOGIN FORM
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = passwordInput.value;

    const users = JSON.parse(
        localStorage.getItem("parkNovaUsers") || "[]"
    );

    const account = users.find(function (user) {
        return user.email.toLowerCase() === email.toLowerCase()
            && user.password === password;
    });

    if (!account) {
        loginMessage.textContent =
            "Invalid email or password. Please register first.";

        loginMessage.style.color = "#E7A34B";
        return;
    }

    // CREATE DEMO LOGIN SESSION
    sessionStorage.setItem("parkNovaLoggedIn", "true");
    sessionStorage.setItem("parkNovaUser", account.name);

    loginMessage.textContent = "Login successful! Redirecting...";

    loginMessage.style.color = "#B9F34A";

    setTimeout(function () {
        window.location.href = "index.html";
    }, 1000);
});

// FORGOT PASSWORD
document.getElementById("forgotPassword").addEventListener(
    "click",
    function (event) {
        event.preventDefault();

        loginMessage.textContent =
            "Please register a new demo account if you cannot access your account.";

        loginMessage.style.color = "#E7A34B";
    }
);
