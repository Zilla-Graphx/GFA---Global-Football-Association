<?php
session_start();
require_once '../includes/db_connect.php';

$error = ""; 

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $user = trim($_POST['username']);
    $pass = trim($_POST['password']);

    // Assuming table name is 'users' and columns 'username' and 'password_hash' exist as per original code
    $stmt = $conn->prepare("SELECT id, username, password_hash FROM users WHERE username = ?");
    $stmt->bind_param("s", $user);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($row = $result->fetch_assoc()) {
        // Direct comparison as per original code (might want to suggest password_verify later but sticking to original logic for now)
        if ($pass === $row['password_hash']) {
            $_SESSION['gfa_user_id'] = $row['id'];
            $_SESSION['gfa_username'] = $row['username'];
            
            echo '<script>
                localStorage.setItem("gfa_auth", "true");
                localStorage.setItem("gfa_logged_in", "true");
                window.location.href = "../index.php";
            </script>';
            exit();
        } else { $error = "Passwort falsch."; }
    } else { $error = "Benutzer nicht gefunden."; }
}
?>
<!DOCTYPE html>
<html lang="de">
<head>
    <meta charset="UTF-8">
    <title>GFA – Login</title>
    <!-- CSS Links -->
    <link rel="stylesheet" href="../css/main.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
</head>
<body class="login-page">

    <!-- Background -->
    <div class="login-bg"></div>

    <div class="page-wrapper">
        <header id="header-area">
            <img src="../assets/images/logos/GFA-Logo-transparent.png" alt="GFA Logo" class="top-logo">
            <h1 class="main-welcome">Willkommen bei der GFA</h1>
        </header>

        <main class="container" id="auth-container">

            <!-- Sign Up Container (Registration) -->
            <section class="form-container sign-up-container">
                <form id="register-form" action="#">
                    <h1 class="orange-heading">Konto erstellen</h1>
                    <span>Nutzen Sie Ihre E-Mail zur Registrierung</span>
                    <input type="text" placeholder="Name" required />
                    <input type="email" placeholder="E-Mail" required />
                    <input type="password" placeholder="Passwort" required />

                    <button class="primary-btn">Registrieren</button>

                    <div class="success-message" style="display:none;" hidden>
                        Registrierung erfolgreich! (Demo)
                        <button type="button" class="back-to-login-btn ghost-btn" style="margin-top:10px; border-color:white; width:100%;">Zum Login</button>
                    </div>

                    <!-- Mobile Switch -->
                    <button type="button" class="mobile-switch-btn" data-switch="login">
                        Bereits registriert? Zum Login
                    </button>
                </form>
            </section>

            <!-- Sign In Container (Login) -->
            <section class="form-container sign-in-container">
                <form method="POST">
                    <h1 class="orange-heading">Login</h1>

                    <?php if($error): ?>
                        <div class="login-error"><?php echo htmlspecialchars($error); ?></div>
                    <?php endif; ?>

                    <span>oder nutzen Sie Ihren Account</span>

                    <input type="text" name="username" placeholder="Benutzername" required>
                    <input type="password" name="password" placeholder="Passwort" required>

                    <div class="remember-me">
                        <label><input type="checkbox" name="remember"> Angemeldet bleiben</label>
                    </div>

                    <a href="#" class="forgot-link">Passwort vergessen?</a>

                    <button type="submit" class="primary-btn">Anmelden</button>

                    <!-- Mobile Switch -->
                    <button type="button" class="mobile-switch-btn" data-switch="register">
                        Neu hier? Registrieren
                    </button>
                </form>
            </section>

            <!-- Overlay Container -->
            <aside class="overlay-container">
                <div class="overlay">
                    <div class="overlay-panel overlay-left">
                        <h1>Willkommen zurück!</h1>
                        <p>Um mit uns verbunden zu bleiben, melden Sie sich bitte an.</p>
                        <button class="ghost-btn" data-switch="login">Zum Login</button>
                    </div>
                    <div class="overlay-panel overlay-right">
                        <h1>Neu hier?</h1>
                        <p>Geben Sie Ihre persönlichen Daten ein und starten Sie Ihre Reise mit uns.</p>
                        <button class="ghost-btn" data-switch="register">Registrieren</button>
                    </div>
                </div>
            </aside>
        </main>
    </div>

    <!-- Script -->
    <script src="../js/login.js"></script>
</body>
</html>
