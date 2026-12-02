
// =====================================
// PARKNOVA REGISTRATION SYSTEM
// FRONT-END DEMONSTRATION ONLY
// =====================================

const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const message = document.getElementById("registerMessage");

    if (!name || !email || !password || !confirmPassword) {
        message.textContent = "Please fill in all fields.";
        message.style.color = "#E7A34B";
        return;
    }

    if (password.length < 8) {
        message.textContent = "Password must contain at least 8 characters.";
        message.style.color = "#E7A34B";
        return;
    }

    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match.";
        message.style.color = "#E7A34B";
        return;
    }

    // GET EXISTING DEMO ACCOUNTS
    const users = JSON.parse(
        localStorage.getItem("parkNovaUsers") || "[]"
    );

    // CHECK DUPLICATE EMAIL
    const existingUser = users.find(function (user) {
        return user.email.toLowerCase() === email.toLowerCase();
    });

    if (existingUser) {
        message.textContent = "This email is already registered. Please login.";
        message.style.color = "#E7A34B";
        return;
    }

    // SAVE DEMO ACCOUNT
    const newUser = {
        name: name,
        email: email,
        password: password
    };

    users.push(newUser);

    localStorage.setItem("parkNovaUsers", JSON.stringify(users));

    message.textContent =
        "Account created successfully! Redirecting to Login...";

    message.style.color = "#B9F34A";

    registerForm.reset();

    setTimeout(function () {
        window.location.href = "login.html";
    }, 1500);
});
