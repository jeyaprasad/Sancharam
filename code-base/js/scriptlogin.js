document.getElementById("signup-link").addEventListener("click", function() {
    document.getElementById("login-form").parentElement.classList.add("hidden");
    document.getElementById("signup-form").classList.remove("hidden");
});

document.getElementById("login-link").addEventListener("click", function() {
    document.getElementById("signup-form").classList.add("hidden");
    document.getElementById("login-form").parentElement.classList.remove("hidden");
});

// Toggle Password Visibility
function togglePassword() {
    let password = document.getElementById("password");
    let icon = document.getElementById("eye-icon-login");
    if (password.type === "password") {
        password.type = "text";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
    } else {
        password.type = "password";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
    }
}

function toggleSignupPassword() {
    let password = document.getElementById("signup-password");
    let icon = document.getElementById("eye-icon-signup");
    if (password.type === "password") {
        password.type = "text";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
    } else {
        password.type = "password";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
    }
}

// Handle Form Submission (Redirect to Home Page directly without alert)
document.getElementById("login-form").addEventListener("submit", function(event) {
    event.preventDefault();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    
    if (email === "demo@sancharam.com" && password === "demo123") {
        // Direct seamless redirect to code-base/html/home.html
        const target = window.location.pathname.includes("/code-base/html/") ? "home.html" : "code-base/html/home.html";
        window.location.href = target;
    } else {
        let errBox = document.getElementById("login-error-msg");
        if (!errBox) {
            errBox = document.createElement("div");
            errBox.id = "login-error-msg";
            errBox.style.cssText = "color: #FF6B6B; background: rgba(230, 57, 70, 0.15); border: 1px solid rgba(230, 57, 70, 0.4); padding: 10px; border-radius: 8px; font-size: 0.9em; margin-bottom: 12px; text-align: center;";
            this.prepend(errBox);
        }
        errBox.innerText = "Invalid credentials. Please use demo@sancharam.com / demo123";
    }
});

document.getElementById("register-form").addEventListener("submit", function(event) {
    event.preventDefault();
    const target = window.location.pathname.includes("/code-base/html/") ? "home.html" : "code-base/html/home.html";
    window.location.href = target;
});
