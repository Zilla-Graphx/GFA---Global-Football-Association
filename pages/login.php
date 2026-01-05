<?php
session_start();
require_once '../includes/db_connect.php';

$error = ""; 

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $user = trim($_POST['username']);
    $pass = trim($_POST['password']);

    $stmt = $conn->prepare("SELECT id, username, password_hash FROM users WHERE username = ?");
    $stmt->bind_param("s", $user);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($row = $result->fetch_assoc()) {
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
    <link rel="stylesheet" href="../css/main.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
</head>
<body class="login-page">
    <div class="page-wrapper">
        <header id="header-area">
            <img src="../assets/images/logos/GFA-Logo-transparent.png" alt="GFA Logo" class="top-logo">
            <h1 class="main-welcome" style="color:white;">Willkommen bei der GFA</h1>
        </header>
        <main class="container" id="auth-container">
            <section class="form-container sign-in-container">
                <form method="POST">
                    <h1 style="color: #ff8c00;">Login</h1>
                    <?php if($error): ?><p style="color:red;"><?php echo $error; ?></p><?php endif; ?>
                    <input type="text" name="username" placeholder="Benutzername" required>
                    <input type="password" name="password" placeholder="Passwort" required>
                    <button type="submit" class="primary-btn">Anmelden</button>
                </form>
            </section>
            <aside class="overlay-container">
                <div class="overlay">
                    <div class="overlay-panel overlay-right">
                        <h1 style="color: #ff8c00;">Neu hier?</h1>
                        <p>Beantragen Sie Ihren Zugang.</p>
                    </div>
                </div>
            </aside>
        </main>
    </div>
    <script src="../js/login.js"></script>
</body>
</html>