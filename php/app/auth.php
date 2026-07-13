<?php
/** Avtentikacija za API: preveri poverilnice (bcrypt). Žeton izda endpoint (JWT). */

declare(strict_types=1);

// Veljaven (a neuporabljen) bcrypt niz — samo za časovno-varno lažno preverjanje
// spodaj, da prijava z neobstoječim uporabniškim imenom traja enako dolgo kot
// prijava z napačnim geslom (prepreči ugotavljanje veljavnih uporabniških imen
// po odzivnem času).
const DUMMY_BCRYPT_HASH = '$2y$12$usmqYh8ArI96CMz2/5EguO3v3Q9y0aG4qFJHPPPnrKzD9rL5T6zUu';

/**
 * Preveri uporabniško ime + geslo.
 * @return array|null Javni podatki uporabnika (vključno s `pwdAt`) ob uspehu, sicer null.
 */
function verify_credentials(string $username, string $password): ?array
{
    $stmt = db()->prepare('SELECT * FROM users WHERE username = ? LIMIT 1');
    $stmt->execute([$username]);
    $user = $stmt->fetch();

    if (!$user) {
        password_verify($password, DUMMY_BCRYPT_HASH); // časovno-varna lažna primerjava
        return null;
    }
    if (!password_verify($password, $user['password_hash'])) {
        return null;
    }
    return [
        'id'       => $user['id'],
        'username' => $user['username'],
        'role'     => $user['role'],
        'pwdAt'    => strtotime($user['password_changed_at']) ?: 0,
    ];
}
