/* ==========================================================
   GFA LOGIN – STATE CONTROLLER
   Controls switches, loading bar, success state
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const container = document.getElementById("auth-container");

    /* -------------------------------
       SWITCH HANDLING (Desktop & Mobile)
       ------------------------------- */
    document.addEventListener("click", (e) => {
        const switchBtn = e.target.closest("[data-switch]");
        if (!switchBtn) return;

        const target = switchBtn.getAttribute("data-switch");

        if (target === "register") {
            container.classList.add("right-panel-active");
        }

        if (target === "login") {
            container.classList.remove("right-panel-active");
        }
    });

    /* -------------------------------
       LOGIN SUBMIT → LOADING SCREEN
       ------------------------------- */
    const loginForm = document.getElementById("login-form");
    const loadingScreen = document.getElementById("loading-screen");
    const progressFill = document.getElementById("progress-fill");

    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();

            // --- NEU: AUTH STATUS SPEICHERN ---
            // Dies verhindert, dass dich die index.html sofort wieder rauswirft
            localStorage.setItem("gfa_logged_in", "true");

            // Lade-Bildschirm aktivieren
            loadingScreen.classList.add("active");
            loadingScreen.setAttribute("aria-hidden", "false");

            runLoadingBar(() => {
                // Redirect zur Startseite (index.html)
                // ../ da die login.html im /pages/ Ordner liegt
                window.location.href = "../index.html";
            });
        });
    }

    /* -------------------------------
       REGISTER SUBMIT → SUCCESS MESSAGE
       ------------------------------- */
    const registerForm = document.getElementById("register-form");

    if (registerForm) {
        registerForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const successBox = registerForm.querySelector(".success-message");
            if (!successBox) return;

            // Alle Formular-Elemente ausblenden, außer der Erfolgsmeldung
            Array.from(registerForm.children).forEach((el) => {
                if (!el.classList.contains("success-message")) {
                    el.style.display = "none";
                }
            });

            // Erfolgsmeldung anzeigen
            successBox.hidden = false;
            successBox.style.display = "block";
        });
    }

    /* -------------------------------
       BACK TO LOGIN (AFTER REGISTER)
       ------------------------------- */
    document.addEventListener("click", (e) => {
        const backBtn = e.target.closest(".back-to-login-btn");
        if (!backBtn) return;

        // Reset Register Formular
        if (registerForm) {
            registerForm.reset();

            // Alle versteckten Elemente wieder anzeigen
            Array.from(registerForm.children).forEach((el) => {
                el.style.display = "";
            });

            const successBox = registerForm.querySelector(".success-message");
            if (successBox) {
                successBox.hidden = true;
                successBox.style.display = "none";
            }
        }

        // Zurück zum Login-Panel sliden
        container.classList.remove("right-panel-active");
    });

    /* -------------------------------
       LOADING BAR FUNCTION
       ------------------------------- */
    function runLoadingBar(callback) {
        let progress = 0;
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