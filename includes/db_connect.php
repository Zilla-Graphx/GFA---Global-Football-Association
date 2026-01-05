<?php
/* GFA - Global Football Association 
   Zentrale Datenbank-Verbindung
*/

$servername = "localhost";
$username   = "root";      // Standard-Benutzer in XAMPP
$password   = "";          // Standardmäßig kein Passwort in XAMPP
$dbname     = "gfa_database";

// Verbindung erstellen
$conn = new mysqli($servername, $username, $password, $dbname);

// Verbindung prüfen
if ($conn->connect_error) {
    die("Verbindung zur GFA-Datenbank fehlgeschlagen: " . $conn->connect_error);
}

// Zeichensatz auf UTF-8 setzen (wichtig für Umlaute)
$conn->set_charset("utf8");

// Diese Datei wird in andere Seiten eingebunden (z.B. Login oder Benutzerkonto)
?>