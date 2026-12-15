
const passwordInput = document.getElementById("password");
const checkButton = document.getElementById("checkButton");
const toggleButton = document.getElementById("togglePassword");

const strengthText = document.getElementById("strengthText");
const strengthFill = document.getElementById("strengthFill");
const suggestions = document.getElementById("suggestions");

// Show or hide password
toggleButton.addEventListener("click", function () {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggleButton.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        toggleButton.textContent = "Show";
    }
});

// Check password strength
checkButton.addEventListener("click", function () {

    const password = passwordInput.value;

    if (password.length === 0) {
        strengthText.textContent = "Please enter a password.";
        strengthFill.style.width = "0%";
        suggestions.textContent = "Enter a sample password to check its strength.";
        return;
    }

    let score = 0;
    let tips = [];

    if (password.length >= 12) {
        score++;
    } else {
        tips.push("Use at least 12 characters.");
    }

    if (/[A-Z]/.test(password)) {
        score++;
    } else {
        tips.push("Add an uppercase letter.");
    }

    if (/[a-z]/.test(password)) {
        score++;
    } else {
        tips.push("Add a lowercase letter.");
    }

    if (/[0-9]/.test(password)) {
        score++;
    } else {
        tips.push("Add a number.");
    }

    if (/[^A-Za-z0-9]/.test(password)) {
        score++;
    } else {
        tips.push("Add a special character.");
    }

    if (score <= 2) {
        strengthText.textContent = "Password Strength: Weak";
        strengthFill.style.width = "30%";
        strengthFill.style.backgroundColor = "#e74c3c";
    } else if (score <= 4) {
        strengthText.textContent = "Password Strength: Medium";
        strengthFill.style.width = "65%";
        strengthFill.style.backgroundColor = "#f39c12";
    } else {
        strengthText.textContent = "Password Strength: Strong";
        strengthFill.style.width = "100%";
        strengthFill.style.backgroundColor = "#27ae60";
    }

    if (tips.length === 0) {
        suggestions.textContent =
            "Great! Your password meets all the basic checks.";
    } else {
        suggestions.innerHTML =
            "<strong>Suggestions:</strong><ul>" +
            tips.map(tip => "<li>" + tip + "</li>").join("") +
            "</ul>";
    }
});
