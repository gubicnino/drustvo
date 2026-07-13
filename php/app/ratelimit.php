<?php
/** Omejevanje hitrosti prijav (brute-force zaščita) na osnovi IP naslova. */

declare(strict_types=1);

const LOGIN_MAX_ATTEMPTS = 8;
const LOGIN_WINDOW_MINUTES = 15;

/** Odjemalčev IP naslov (neposredna povezava — glej opombo v README o proxyjih/CDN). */
function client_ip(): string
{
    return $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
}

/** Zgostitev IP-ja, da ga ne hranimo v čistem besedilu. */
function ip_hash(string $ip): string
{
    return hash('sha256', $ip . '|' . JWT_SECRET);
}

/** True, če je bilo iz tega IP-ja v zadnjih N minutah preveč neuspelih prijav. */
function login_rate_limited(string $ip): bool
{
    $stmt = db()->prepare(
        'SELECT COUNT(*) FROM login_attempts
         WHERE ip_hash = ? AND attempted_at > (NOW() - INTERVAL ' . LOGIN_WINDOW_MINUTES . ' MINUTE)'
    );
    $stmt->execute([ip_hash($ip)]);
    return (int) $stmt->fetchColumn() >= LOGIN_MAX_ATTEMPTS;
}

/** Zabeleži neuspel poskus prijave (+ občasno počisti stare zapise). */
function record_login_attempt(string $ip, string $username): void
{
    $stmt = db()->prepare('INSERT INTO login_attempts (ip_hash, username, attempted_at) VALUES (?, ?, NOW())');
    $stmt->execute([ip_hash($ip), mb_substr($username, 0, 60)]);

    // Oportunistično čiščenje (brez potrebe po cron opravilu): ~5 % zahtev.
    if (random_int(1, 100) <= 5) {
        db()->exec('DELETE FROM login_attempts WHERE attempted_at < (NOW() - INTERVAL 1 DAY)');
    }
}

/** Počisti zgodovino neuspelih poskusov za ta IP (kliči ob uspešni prijavi). */
function clear_login_attempts(string $ip): void
{
    $stmt = db()->prepare('DELETE FROM login_attempts WHERE ip_hash = ?');
    $stmt->execute([ip_hash($ip)]);
}
