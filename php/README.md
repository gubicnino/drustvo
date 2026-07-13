# PD Goričko – Tromeja — PHP JSON API

Zaledni **REST/JSON API** v čistem PHP-ju (brez ogrodij) z **MySQL** bazo in **JWT**
avtentikacijo. Streže podatke za React SPA frontend (mapa [`../web`](../web)).

- Brez ogrodij, brez Composerja. Samo naložiš datoteke + uvoziš bazo.
- Varnost: PDO pripravljene poizvedbe (SQL injection), JWT žetoni (HS256, brez knjižnic),
  bcrypt gesla (cost 12), validacija vnosa, preverjanje MIME pri nalaganju slik, CORS,
  omejevanje hitrosti prijav (brute-force), preklic žetonov ob spremembi gesla,
  varnostne HTTP glave (CSP, X-Frame-Options …), zapora zagona s privzetim JWT_SECRET.

## Zahteve
PHP **8.1+** (`pdo_mysql`, `mbstring`; `fileinfo` priporočeno), MySQL/MariaDB, Apache `mod_rewrite`.

## Endpointi

| Metoda | Pot | Opis | Avtorizacija |
| --- | --- | --- | --- |
| GET | `/society` | Podatki društva | — |
| GET | `/hikes?status=published\|upcoming\|past&difficulty=&sort=` | Seznam pohodov | — |
| GET | `/hikes/{slug}` | Posamezen (objavljen) pohod | — |
| GET | `/gallery` | Slike iz objavljenih pohodov | — |
| POST | `/login` | `{username,password}` → `{token,user}` | — |
| GET | `/me` | Trenutni uporabnik | JWT |
| GET | `/admin/hikes` | Vsi pohodi (z osnutki) | JWT |
| GET | `/admin/hikes/{id}` | Pohod po ID | JWT |
| POST | `/admin/hikes` | Ustvari | JWT |
| PUT | `/admin/hikes/{id}` | Uredi | JWT |
| DELETE | `/admin/hikes/{id}` | Izbriši | JWT |
| POST | `/admin/hikes/{id}/publish` | `{published:bool}` | JWT |
| POST | `/admin/upload` | Večdatotečni `files[]` → `{paths}` | JWT |
| GET / DELETE | `/admin/gallery` | Seznam / izbris slike | JWT |
| PUT | `/admin/society` | Uredi podatke društva | JWT |

Žeton se pošlje v glavi: `Authorization: Bearer <token>`.

## Lokalni razvoj (Docker)

```bash
# v mapi php/
docker compose up -d                 # MySQL + phpMyAdmin (shema se uvozi samodejno)
php -S localhost:8000 serve.php       # API na http://localhost:8000
```

`app/config.local.php` je že nastavljen na Docker bazo. phpMyAdmin: http://localhost:8080 (root/root).
Privzeti skrbnik: **urejevalec / admin123** (po prijavi zamenjaj: `php scripts/create-user.php` —
to takoj prekliče vse obstoječe žetone tega uporabnika).

## Namestitev na cPanel

1. **Baza:** ustvari MySQL bazo + uporabnika, v phpMyAdmin uvozi `sql/schema.sql`.
2. **Datoteke:** vsebino mape `php/` naloži v **`public_html/api/`** (torej
   `public_html/api/index.php`, `public_html/api/app/…`). Vključi vse `.htaccess` datoteke
   (tudi tiste v `app/`, `sql/`, `scripts/`, `uploads/`) — brez njih koda in skrivnosti niso zaščitene.
3. **Slike:** ustvari mapo `public_html/uploads` (zapisljiva, 755).
4. **Konfiguracija:** kopiraj `app/config.local.php.example` → `app/config.local.php` in nastavi:
   - `DB_*` (podatki baze),
   - `JWT_SECRET` — **obvezno** dolg naključen niz (≥ 32 znakov, npr. `openssl rand -base64 32`).
     Strežnik namenoma zavrne zagon (500), če je pri `APP_DEBUG=0` ključ prekratek/privzet.
   - `UPLOAD_DIR` = `/home/UPORABNIK/public_html/uploads`, `UPLOAD_URL` = `/uploads`,
   - `CORS_ORIGINS` — ni potreben, če je SPA na **isti** domeni (priporočeno); sicer vpiši izvor SPA.
5. API je na `https://tvoja-domena/api/...`. Frontend (SPA) gre v `public_html/` (glej `../web`).
6. **Takoj po prvi prijavi zamenjaj privzeto geslo** (`urejevalec` / `admin123`) —
   glej `php scripts/create-user.php` zgoraj. Geslo je javno dokumentirano v tem README-ju.

## Varnost — kaj je vgrajeno in kaj moraš postoriti ročno

Vgrajeno (koda): PDO pripravljene poizvedbe, JWT s HS256 (brez zunanje knjižnice, konstantno-časovna
primerjava podpisa), bcrypt (cost 12), omejevanje hitrosti prijav (8 neuspelih poskusov / 15 min na IP,
tabela `login_attempts`), preklic vseh žetonov ob spremembi gesla (`users.password_changed_at`),
preverjanje resničnega MIME tipa pri nalaganju slik (ne zaupa imenu/pripisu datoteke), varne poti
datotek (brez `../` prečkanja map), varnostne HTTP glave (CSP, X-Frame-Options, itd.) in blokada
neposrednega dostopa do `app/`, `sql/`, `scripts/`.

Tvoja odgovornost pri namestitvi: **HTTPS** (na cPanelu Let's Encrypt v enem kliku — brez tega gre JWT
žeton po žici v čistem besedilu), zamenjava privzetega gesla, `JWT_SECRET` iz koraka 4 zgoraj, in redno
posodabljanje PHP/MySQL različice prek cPanela. Priporočeno (ni nujno za majhno stran): Cloudflare ali
podoben WAF pred stranjo za dodatno zaščito pred DDoS/skeniranjem, redni izvozi baze (backup).
