import type { Society } from "../types";

// Registracijski podatki društva (AJPES). Redko se spreminjajo, zato niso del
// uredljivih polj v admin panelu — če se spremenijo, jih posodobi tukaj.
const MATICNA_STEVILKA = "4056485000";
const DAVCNA_STEVILKA = "81276575";
const DATUM_VPISA = "8. 8. 2013";

function Identiteta({ s }: { s: Society | null }) {
  return (
    <>
      <p>
        <strong>{s?.name ?? "Planinsko društvo Goričko – Tromeja"}</strong>
        <br />
        {s?.address}
        <br />
        Matična številka: {MATICNA_STEVILKA}
        <br />
        Davčna številka: {DAVCNA_STEVILKA} (društvo ni zavezanec za DDV)
        <br />
        Vpisano v register društev: {DATUM_VPISA}
        <br />
        E-pošta: <a href={`mailto:${s?.email ?? ""}`}>{s?.email}</a>
      </p>
    </>
  );
}

export function PrivacyPolicyContent({ s }: { s: Society | null }) {
  return (
    <>
      <h3>Upravljavec osebnih podatkov</h3>
      <Identiteta s={s} />

      <h3>Katere podatke obdelujemo</h3>
      <p>
        Ta spletna stran nima obrazcev za prijavo na pohode ali novice, zato od obiskovalcev ne
        zbira osebnih podatkov samodejno. Osebne podatke obdelujemo le, če nam jih sami posredujete
        — na primer po e-pošti, telefonu ali prek Facebooka — z namenom, da odgovorimo na vaše
        povpraševanje ali vas prijavimo na pohod. Gre praviloma za ime, priimek in kontaktne
        podatke (e-pošta, telefon).
      </p>

      <h3>Skrbniški del strani</h3>
      <p>
        Za urejanje vsebine ima društvo zaščiten skrbniški vmesnik. Ta uporablja lokalno shrambo
        brskalnika (<em>localStorage</em>) izključno za prijavo pooblaščenega urednika vsebine —
        to ni povezano s sledenjem ali profiliranjem obiskovalcev strani.
      </p>

      <h3>Zunanje storitve</h3>
      <p>
        Stran vključuje dve zunanji storitvi podjetja Google:
      </p>
      <ul>
        <li>
          <strong>Google Fonts</strong> — pisave se naložijo z Googlovih strežnikov, kar lahko
          vključuje prenos vašega IP naslova k Googlu.
        </li>
        <li>
          <strong>Google Zemljevidi</strong> — na strani Kontakt je vdelan zemljevid lokacije
          društva. Google lahko ob prikazu zemljevida obdeluje podatke skladno s svojo lastno
          politiko zasebnosti.
        </li>
      </ul>
      <p>
        Za obe storitvi veljajo pravila družbe Google (
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
          policies.google.com/privacy
        </a>
        ), na katera društvo nima vpliva.
      </p>

      <h3>Vaše pravice</h3>
      <p>
        Skladno s Splošno uredbo o varstvu podatkov (GDPR) imate pravico do dostopa, popravka,
        izbrisa ali prenosa svojih osebnih podatkov, ki jih hrani društvo, ter pravico do ugovora
        obdelavi. Zahtevo pošljite na zgoraj navedeni e-naslov.
      </p>

      <h3>Sprememba politike</h3>
      <p>
        To politiko lahko občasno posodobimo, npr. ob spremembi zakonodaje ali delovanja strani.
      </p>
    </>
  );
}

export function CookiePolicyContent({ s }: { s: Society | null }) {
  return (
    <>
      <p>
        Ta spletna stran sama <strong>ne uporablja piškotkov za sledenje ali oglaševanje</strong>{" "}
        in nima vgrajene spletne analitike.
      </p>

      <h3>Kaj dejansko poteka v ozadju</h3>
      <ul>
        <li>
          <strong>localStorage (ni piškotek)</strong> — uporablja se izključno za ohranjanje
          prijave v skrbniškem delu strani (<code>/admin</code>). Javnih obiskovalcev to ne
          zadeva.
        </li>
        <li>
          <strong>Google Zemljevidi</strong> (stran Kontakt) — ko se zemljevid naloži, lahko Google
          na vaš računalnik namesti svoje piškotke, na kar društvo nima vpliva. Zemljevid se naloži
          šele, ko obiščete stran Kontakt.
        </li>
        <li>
          <strong>Google Fonts</strong> — pisave se naložijo z zunanjega strežnika; gre za prenos
          datoteke, ne za piškotek, a vaš brskalnik pri tem Googlu razkrije svoj IP naslov.
        </li>
      </ul>

      <h3>Kako to nadzorujete</h3>
      <p>
        Piškotke lahko kadarkoli izbrišete ali blokirate v nastavitvah svojega brskalnika. Ker
        stran ne postavlja lastnih sledilnih piškotkov, to ne bo vplivalo na osnovno delovanje
        strani (razen morda na prikaz vdelanega zemljevida).
      </p>

      <h3>Vprašanja</h3>
      <p>
        Za vprašanja o zasebnosti nas kontaktiraj na{" "}
        <a href={`mailto:${s?.email ?? ""}`}>{s?.email}</a>.
      </p>
    </>
  );
}

export function TermsContent({ s }: { s: Society | null }) {
  return (
    <>
      <h3>O tej strani</h3>
      <p>
        To spletno mesto upravlja <strong>{s?.name}</strong> in je namenjeno obveščanju o
        dejavnosti društva — pohodih, dogodkih in splošnih informacijah. Vsebina je informativne
        narave.
      </p>

      <h3>Točnost podatkov</h3>
      <p>
        Društvo si prizadeva za točnost in ažurnost objavljenih podatkov (termini pohodov,
        težavnost, dolžina poti ipd.), ne more pa jamčiti za popolno odsotnost napak. Pred udeležbo
        na pohodu priporočamo, da podatke preverite neposredno pri vodniku ali na naših kontaktih.
      </p>

      <h3>Odgovornost pri pohodih</h3>
      <p>
        Udeležba na pohodih in drugih dejavnostih društva je na lastno odgovornost udeleženca.
        Priporočamo ustrezno telesno pripravljenost, opremo in upoštevanje navodil vodnika.
      </p>

      <h3>Avtorske pravice</h3>
      <p>
        Fotografije in besedila na strani so last društva ali so objavljena z dovoljenjem avtorja.
        Njihovo nadaljnje razmnoževanje ali komercialno rabo brez soglasja društva ni dovoljena.
      </p>

      <h3>Povezave do zunanjih strani</h3>
      <p>
        Stran vsebuje povezave do zunanjih storitev (npr. Facebook, Google Zemljevidi). Društvo ne
        odgovarja za vsebino ali delovanje teh zunanjih strani.
      </p>

      <h3>Kontakt</h3>
      <p>
        Za vprašanja v zvezi s temi pogoji nas kontaktiraj na{" "}
        <a href={`mailto:${s?.email ?? ""}`}>{s?.email}</a>.
      </p>
    </>
  );
}
