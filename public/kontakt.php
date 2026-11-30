<?php
// Kontaktformular für camboapps.de
// Läuft auf jedem Webspace mit PHP (z. B. ALL-INKL, IONOS, Strato, netcup) – keine Datenbank nötig.
// Spamschutz: verstecktes Feld, Mindest-Ausfüllzeit, Längenprüfung. Es wird nichts gespeichert,
// die Nachricht geht nur per E-Mail an EMPFAENGER.

// ======= Einstellungen =======
const EMPFAENGER = 'camboapps@gmx.de';          // wohin die Anfragen gehen
const ABSENDER   = 'kontakt@camboapps.de';      // muss eine Adresse Ihrer Domain sein (beim Hoster anlegen)
const BETREFF    = 'Neue Anfrage über camboapps.de';
// =============================

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function antwort(int $code, array $daten): void {
    http_response_code($code);
    echo json_encode($daten, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    antwort(405, ['ok' => false, 'error' => 'Nur POST erlaubt.']);
}

// Hilfsfunktion: Text säubern, Steuerzeichen entfernen, Länge begrenzen
function feld(string $name, int $max, bool $mehrzeilig = false): string {
    $wert = trim((string)($_POST[$name] ?? ''));
    $wert = $mehrzeilig
        ? preg_replace('/[^\P{C}\n\t]/u', '', $wert)
        : preg_replace('/[\p{C}]/u', '', $wert);
    return mb_substr($wert ?? '', 0, $max);
}

// 1) Spamschutz
if (!empty($_POST['website'])) {
    antwort(200, ['ok' => true]); // Bot: so tun, als hätte es geklappt
}
$dauer = (int)($_POST['elapsed'] ?? 0);
if ($dauer < 3) {
    antwort(400, ['ok' => false, 'error' => 'Das ging etwas zu schnell. Bitte versuchen Sie es noch einmal.']);
}

// 2) Felder
$name      = feld('name', 100);
$firma     = feld('company', 120);
$email     = feld('email', 150);
$telefon   = feld('phone', 40);
$thema     = feld('topic', 80);
$nachricht = feld('message', 5000, true);
$start     = !empty($_POST['startoffer']) ? 'ja' : 'nein';

if ($name === '' || $nachricht === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    antwort(422, ['ok' => false, 'error' => 'Bitte Name, eine gültige E-Mail-Adresse und Ihre Nachricht angeben.']);
}
// Mehr als 5 Links sind fast immer Spam
if (preg_match_all('~https?://~i', $nachricht) > 5) {
    antwort(422, ['ok' => false, 'error' => 'Bitte weniger Links verwenden.']);
}

// 3) E-Mail zusammenbauen
$text  = "Neue Anfrage über das Kontaktformular\n";
$text .= "=====================================\n\n";
$text .= "Name:        $name\n";
$text .= "Betrieb:     " . ($firma !== '' ? $firma : '–') . "\n";
$text .= "E-Mail:      $email\n";
$text .= "Telefon:     " . ($telefon !== '' ? $telefon : '–') . "\n";
$text .= "Thema:       $thema\n";
$text .= "Startangebot: $start\n\n";
$text .= "Nachricht:\n$nachricht\n";

$betreff = '=?UTF-8?B?' . base64_encode(BETREFF . ($thema !== '' ? " – $thema" : '')) . '?=';
$kopf = [
    'From: Cambo Apps Website <' . ABSENDER . '>',
    'Reply-To: ' . $email, // per filter_var geprüft, enthält keine Zeilenumbrüche
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
];

$ok = @mail(EMPFAENGER, $betreff, $text, implode("\r\n", $kopf), '-f' . ABSENDER);

if (!$ok) {
    antwort(500, ['ok' => false, 'error' => 'Die Nachricht konnte gerade nicht versendet werden.']);
}
antwort(200, ['ok' => true]);
