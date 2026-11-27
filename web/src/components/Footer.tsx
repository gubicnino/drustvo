import { useState } from "react";
import { Link } from "react-router-dom";
import { useSociety } from "../lib/society";
import { Icon } from "./Icon";
import { Modal } from "./Modal";
import { PrivacyPolicyContent, CookiePolicyContent, TermsContent } from "../legal/LegalContent";

const NAV = [
  { to: "/", label: "Domov" },
  { to: "/pohodi", label: "Pohodi" },
  { to: "/galerija", label: "Galerija" },
  { to: "/o-drustvu", label: "O društvu" },
  { to: "/kontakt", label: "Kontakt" },
];

type LegalKey = "zasebnost" | "piskotki" | "pogoji";

const LEGAL_LINKS: { key: LegalKey; label: string }[] = [
  { key: "zasebnost", label: "Politika zasebnosti" },
  { key: "piskotki", label: "Piškotki" },
  { key: "pogoji", label: "Pogoji uporabe" },
];

export function Footer() {
  const s = useSociety();
  const phoneTel = (s?.phone ?? "").replace(/\s+/g, "");
  const [legalOpen, setLegalOpen] = useState<LegalKey | null>(null);

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="logo">
            <img src="/uploads/logo.png" alt="" />
            <span>
              <span className="logo-title">PD Goričko Tromeja</span>
              <span className="logo-sub">Planinsko društvo</span>
            </span>
          </Link>
          <p className="muted mt-4" style={{ maxWidth: "18rem", fontSize: ".9rem" }}>
            {s?.tagline}
          </p>
          {s?.social.facebook && (
            <div className="mt-4">
              <a
                href={s.social.facebook}
                className="social"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <Icon name="facebook" />
              </a>
            </div>
          )}
        </div>

        <nav aria-label="Noga – povezave">
          <h2>Povezave</h2>
          <ul className="muted-list">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2>Kontakt</h2>
          <ul className="muted-list">
            <li>{s?.address}</li>
            <li>
              <a href={`mailto:${s?.email ?? ""}`}>{s?.email}</a>
            </li>
            <li>
              <a href={`tel:${phoneTel}`}>{s?.phone}</a>
            </li>
          </ul>
        </div>

        <div>
          <h2>Društvo</h2>
          <p className="muted mt-4" style={{ fontSize: ".9rem" }}>
            Ustanovljeno leta {s?.founded}. {s?.memberCount} članov, {s?.hikesPerYear} pohodov na
            leto.
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container row">
          <p>
            © {new Date().getFullYear()} {s?.name}. Vse pravice pridržane.
          </p>
          <nav aria-label="Pravne povezave" className="legal-links">
            {LEGAL_LINKS.map((l) => (
              <button key={l.key} type="button" onClick={() => setLegalOpen(l.key)}>
                {l.label}
              </button>
            ))}
          </nav>
          <p>
            <Link to="/admin">Skrbniški dostop</Link>
          </p>
        </div>
      </div>

      {legalOpen === "zasebnost" && (
        <Modal title="Politika zasebnosti" onClose={() => setLegalOpen(null)}>
          <PrivacyPolicyContent s={s} />
        </Modal>
      )}
      {legalOpen === "piskotki" && (
        <Modal title="Piškotki" onClose={() => setLegalOpen(null)}>
          <CookiePolicyContent s={s} />
        </Modal>
      )}
      {legalOpen === "pogoji" && (
        <Modal title="Pogoji uporabe" onClose={() => setLegalOpen(null)}>
          <TermsContent s={s} />
        </Modal>
      )}
    </footer>
  );
}
