/* ==========================================================
   GFA LOGIN – STATE CONTROLLER
   Controls switches, loading bar, success state
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ===============================
       HARD RESET – LOGIN PAGE
       =============================== */
    localStorage.removeItem("gfa_logged_in");

    const container = document.getElementById("auth-container");
    const loginForm = document.getElementById("login-form");
    const registerForm = document.getElementById("register-form");
    const loadingScreen = document.getElementById("loading-screen");
    const progressFill = document.getElementById("progress-fill");

    /* ===============================
       SAFETY RESET (WICHTIG)
       =============================== */
    if (loadingScreen) {
        loadingScreen.classList.remove("active");
        loadingScreen.setAttribute("aria-hidden", "true");
    }

    // Falls ein Redirect den Body blockiert hat
    document.body.style.overflow = "";

    /* ===============================
       DESKTOP FOKUS FIX  ✅ HIER
       =============================== */
    setTimeout(() => {
        const usernameInput = document.querySelector(
            '.login-page input[name="username"]'
        );
        if (usernameInput) {
            usernameInput.focus();
        }
    }, 150);

    /* ===============================
       SWITCH HANDLING (DESKTOP + MOBILE)
       =============================== */
    document.addEventListener("click", (e) => {
        const switchBtn = e.target.closest("[data-switch]");
        if (!switchBtn || !container) return;

        const target = switchBtn.getAttribute("data-switch");

        if (target === "register") {
            container.classList.add("right-panel-active");
        }

        if (target === "login") {
            container.classList.remove("right-panel-active");
        }
    });

    /* ===============================
       LOGIN SUBMIT
       =============================== */
    if (loginForm) {
        const loginButton = loginForm.querySelector(".primary-btn");
        const errorBox = loginForm.querySelector(".login-error");

        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const username = loginForm.querySelector('input[name="username"]').value.trim();
            const password = loginForm.querySelector('input[name="password"]').value.trim();

            // ❌ Falsche Login-Daten
            if (username !== "admin" || password !== "1234") {
                if (errorBox) errorBox.hidden = false;

                if (loginButton) {
                    loginButton.disabled = false;
                    loginButton.textContent =
                        loginButton.dataset.originalText || "Anmelden";
                }
                return;
            }

            // ✅ Fehler ausblenden
            if (errorBox) errorBox.hidden = true;

            // ✅ Login-State setzen
            localStorage.setItem("gfa_logged_in", "true");

            // ✅ Button sperren
            if (loginButton) {
                loginButton.dataset.originalText = loginButton.textContent;
                loginButton.textContent = "Bitte warten …";
                loginButton.disabled = true;
            }

            // ✅ Lade-Screen
            if (loadingScreen) {
                loadingScreen.classList.add("active");
                loadingScreen.setAttribute("aria-hidden", "false");
            }

            runLoadingBar(() => {
                window.location.href = "../index.html";
            });
        });
    }

    /* ===============================
       REGISTER → SUCCESS MESSAGE
       =============================== */
    if (registerForm) {
        registerForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const successBox = registerForm.querySelector(".success-message");
            if (!successBox) return;

            Array.from(registerForm.children).forEach((el) => {
                if (!el.classList.contains("success-message")) {
                    el.style.display = "none";
                }
            });

            successBox.hidden = false;
            successBox.style.display = "block";
        });
    }

    /* ===============================
       BACK TO LOGIN
       =============================== */
    document.addEventListener("click", (e) => {
        const backBtn = e.target.closest(".back-to-login-btn");
        if (!backBtn || !container) return;

        if (registerForm) {
            registerForm.reset();
            Array.from(registerForm.children).forEach((el) => {
                el.style.display = "";
            });

            const successBox = registerForm.querySelector(".success-message");
            if (successBox) {
                successBox.hidden = true;
                successBox.style.display = "none";
            }
        }

        if (loginForm) {
            loginForm.reset();
        }

        container.classList.remove("right-panel-active");

        // Fokus nach Rückkehr zum Login
        setTimeout(() => {
            const usernameInput = document.querySelector(
                '.login-page input[name="username"]'
            );
            if (usernameInput) usernameInput.focus();
        }, 150);
    });

    /* ===============================
       LOADING BAR
       =============================== */
    function runLoadingBar(callback) {
        let progress = 0;
        if (!progressFill) return;

        progressFill.style.width = "0%";

        const interval = setInterval(() => {
            progress += 1;
            progressFill.style.width = progress + "%";

            if (progress >= 100) {
                clearInterval(interval);
                setTimeout(callback, 300);
            }
        }, 25);
    }
});
