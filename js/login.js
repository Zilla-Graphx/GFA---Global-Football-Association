/* ==========================================================
   GFA LOGIN – STATE CONTROLLER (Fixed for PHP Session)
   Controls switches & Register UI only.
   Login is handled by PHP!
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const container = document.getElementById("auth-container");
    const registerForm = document.getElementById("register-form");
    
    // Loading Screen Elemente
    const loadingScreen = document.getElementById("loading-screen");
    
    /* ===============================
       SAFETY RESET
       =============================== */
    if (loadingScreen) {
        loadingScreen.classList.remove("active");
        loadingScreen.setAttribute("aria-hidden", "true");
    }

    // Falls ein Redirect den Body blockiert hat
    document.body.style.overflow = "";

    /* ===============================
       DESKTOP FOKUS FIX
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
       SWITCH HANDLING (Anmeldung <-> Registrierung)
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
       REGISTER → SUCCESS MESSAGE (Nur Visuell für Demo)
       =============================== */
    if (registerForm) {
        registerForm.addEventListener("submit", (e) => {
            // Hier verhindern wir das Absenden, da Register noch nicht fertig ist
            e.preventDefault();

            const successBox = registerForm.querySelector(".success-message");
            if (!successBox) return;

            // Formularfelder ausblenden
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

    /* ===============================
       BACK TO LOGIN (Nach Registrierung)
       =============================== */
    document.addEventListener("click", (e) => {
        const backBtn = e.target.closest(".back-to-login-btn");
        if (!backBtn || !container) return;

        // Reset Register Form
        if (registerForm) {
            registerForm.reset();
            Array.from(registerForm.children).forEach((el) => {
                el.style.display = ""; // Alle Felder wieder anzeigen
            });

            const successBox = registerForm.querySelector(".success-message");
            if (successBox) {
                successBox.hidden = true;
                successBox.style.display = "none";
            }
        }

        // Zurück schieben
        container.classList.remove("right-panel-active");

        // Fokus setzen
        setTimeout(() => {
            const usernameInput = document.querySelector(
                '.login-page input[name="username"]'
            );
            if (usernameInput) usernameInput.focus();
        }, 150);
    });

});