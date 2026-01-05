<?php
/**
 * GFA - Global Football Association
 * Hauptseite (index.php)
 */

// 1. Fehleranzeige aktivieren (hilft bei Problemen)
error_reporting(E_ALL);
ini_set('display_errors', 1);

// 2. Datenbankverbindung einbinden
require_once 'includes/db_connect.php';

// 3. Session starten für Login-Prüfung
session_start();

// 4. Serverseitige Login-Prüfung
// KORREKTUR: Wir leiten jetzt zur login.php (nicht mehr .html!)
if (!isset($_SESSION['gfa_user_id'])) {
    header("Location: pages/login.php");
    exit();
}
?>
<!DOCTYPE html>
<html lang="de">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>GFA - Global Football Association</title>

    <link rel="stylesheet" href="css/main.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    
    <style>
        /* Integration deiner spezifischen Design-Vorgaben */
        :root {
            --gfa-orange: #ff9800;
            --text-gray: #b0b0b0;
        }

        body {
            /* Helligkeit auf 0.1 wie gewünscht */ 
            background-color: #000;
            color: #fff;
            margin: 0;
            font-family: Arial, sans-serif;
        }

        .orange-text {
            color: var(--gfa-orange);
        }

        /* Buttons ohne Glow, aber mit weiß-auf-orange Pop-Effekt */
        .login-btn, .logout-btn, .read-more-btn {
            background-color: var(--gfa-orange);
            color: white;
            border: none;
            padding: 8px 15px;
            cursor: pointer;
            text-transform: uppercase;
            font-weight: bold;
            transition: transform 0.2s ease, background-color 0.2s ease;
            box-shadow: none; /* Kein Glow-Effekt */
        }

        .login-btn:hover, .logout-btn:hover {
            transform: scale(1.05); /* Der gewünschte Pop-Effekt */
            background-color: #ffa726;
            color: #ffffff;
        }

        /* Überschriften in Orange wie gewünscht */
        .section-title, .responsive-h1 .orange-text {
            color: var(--gfa-orange) !important;
        }
    </style>
</head>
<body>

    <header class="main-header">
        <div class="navbar-top">
            <div class="nav-left">
                <a href="index.php">
                    <img src="assets/images/logos/GFA-Logo-transparent.png" alt="GFA Logo" class="nav-logo">
                </a>
            </div>

            <div class="nav-center">
                <ul class="main-nav-list">
                    <li><a href="#" class="nav-item"><i class="fas fa-newspaper"></i> NEWS</a></li>
                    <li>
                        <a href="#" id="nav-trigger" class="nav-item ligen-link">
                            <i class="fas fa-trophy"></i>
                            <span class="ligen-label">
                                LIGEN <i class="fas fa-chevron-down" id="arrow-icon"></i>
                            </span>
                        </a>
                    </li>
                    <li><a href="#" class="nav-item"><i class="fas fa-exchange-alt"></i> TRANSFERMARKT</a></li>
                    <li><a href="#" class="nav-item"><i class="fas fa-user-cog"></i> VERBAND</a></li>
                </ul>
            </div>

            <div class="nav-right">
                <div class="user-controls" style="display: flex; gap: 10px; align-items: center;">
                    <button class="login-btn" onclick="window.location.href='pages/konto.php'"><i class="fas fa-user-circle"></i> KONTO</button>
                    <button class="logout-btn" title="Ausloggen" onclick="window.location.href='includes/logout.php'">
                        <i class="fas fa-sign-out-alt"></i> LOGOUT
                    </button>
                </div>
                
                <button id="mobile-menu-btn">
                    <i class="fas fa-bars"></i>
                </button>
            </div>
        </div>

        <div class="megamenu" id="megamenu-panel">
            <div class="megamenu-wrapper">
                <div class="menu-tabs">
                    <button class="tab-btn active" data-tab="Deutschland">Deutschland</button>
                    <button class="tab-btn" data-tab="England">England</button>
                    <button class="tab-btn" data-tab="Spanien">Spanien</button>
                    <button class="tab-btn" data-tab="Frankreich">Frankreich</button>
                    <button class="tab-btn" data-tab="Italien">Italien</button>
                    <div class="tab-spacer"></div>
                    <button class="tab-btn" data-tab="International">International</button>
                    <button class="tab-btn" data-tab="Global">Global</button>
                </div>
                <div class="megamenu-inner">
                    <div class="mega-links-grid" id="dynamic-links"></div>
                    <div class="mega-sub-menu" id="sub-menu">
                        <h4 id="sub-menu-title">KATEGORIE</h4>
                        <ul id="sub-menu-list"></ul>
                    </div>
                    <div class="mega-info-card">
                        <div class="card-image-box" id="card-image"></div>
                        <div class="card-overlay">
                            <div class="card-content-wrapper">
                                <h3 id="card-title">GFA Global</h3>
                                <div class="card-divider"></div>
                                <p id="card-desc">Wähle eine Kategorie aus den Reitern oben aus.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </header>

    <main id="main-content">
        <section class="hero">
            <div class="content">
                <span class="hero-tag">Official Association</span>
                <h1 class="responsive-h1">
                    Professional <span class="orange-text">Football </span> Simulation 
                </h1>
                <p class="hero-text">
                    Das exklusive Netzwerk für die Verwaltung globaler Fußball-Ligen und internationaler Wettbewerbe.
                </p>
            </div>
        </section>

        <section class="news-section">
            <div class="content">
                <div class="section-header">
                    <h2 class="section-title">GFA <span class="orange-text">News</span></h2>
                    <div class="title-line"></div>    
                </div>
                <div class="news-grid" style="display: grid; gap: 30px;">
                    <article class="news-card large">
                        <div class="news-image news-image-hero"></div>
                        <div class="news-content">
                            <span class="news-tag">Wettbewerbe</span>
                            <h3 class="news-title">Champions League: Neue Regularien verabschiedet</h3>
                            <p style="color: var(--text-gray); margin-bottom: 20px;">Das GFA-Präsidium hat heute die strukturellen Anpassungen bekannt gegeben.</p>
                            <a href="#" class="read-more" style="color: #fff; text-decoration: none; font-weight: 700;">Bericht lesen <i class="fas fa-arrow-right" style="margin-left: 10px; color: var(--gfa-orange);"></i></a>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    </main>

    <nav class="mobile-bottom-bar">
        <a href="index.php" class="b-tab active"><i class="fas fa-home"></i><span>Home</span></a>
        <a href="#" class="b-tab"><i class="fas fa-newspaper"></i><span>News</span></a>
        <a href="#" id="b-tab-ligen" class="b-tab"><i class="fas fa-trophy"></i><span>Ligen</span></a>
        <a href="#" class="b-tab"><i class="fas fa-exchange-alt"></i><span>Transfers</span></a>
        <a href="pages/konto.php" class="b-tab"><i class="fas fa-user-circle"></i><span>Konto</span></a>
    </nav>

    <script src="js/script.js"></script>
</body>
</html>