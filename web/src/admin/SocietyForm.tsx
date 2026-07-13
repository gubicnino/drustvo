import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { api } from "../lib/api";
import { Icon } from "../components/Icon";
import { Loading } from "../components/Loading";
import { useToast } from "../components/Toast";
import type { Society } from "../types";

/** Majhno pojasnilo pod poljem: kje na strani se ta podatek prikaže. */
function Hint({ children }: { children: ReactNode }) {
  return (
    <p className="muted mt-2" style={{ fontSize: ".78rem", lineHeight: 1.4 }}>
      {children}
    </p>
  );
}

export function SocietyForm() {
  const { toast } = useToast();
  const [s, setS] = useState<Society | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.getSociety().then(setS).catch((e) => toast(e.message, "error"));
  }, [toast]);

  if (!s) return <Loading />;

  const set = (patch: Partial<Society>) => setS((cur) => (cur ? { ...cur, ...patch } : cur));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const updated = await api.updateSociety(s);
      setS(updated);
      toast("Podatki društva so shranjeni.");
    } catch (err) {
      toast(err instanceof Error ? err.message : "Napaka", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} style={{ maxWidth: "48rem" }}>
      <div className="panel" style={{ padding: "1.5rem" }}>
        <h2 style={{ fontSize: "1.15rem" }}>Uvodni del (hero) — Domov</h2>
        <p className="muted mt-2" style={{ fontSize: ".85rem" }}>
          To besedilo se prikaže na vrhu domače strani, prek gorske slike.
        </p>

        <div className="field mt-4">
          <label className="label" htmlFor="heroEyebrow">Napis nad naslovom</label>
          <input className="input" id="heroEyebrow" value={s.heroEyebrow} onChange={(e) => set({ heroEyebrow: e.target.value })} placeholder="Planinsko društvo na tromeji treh dežel" />
          <Hint>Majhna oznaka s piko nad glavnim naslovom v uvodnem delu Domov strani.</Hint>
        </div>

        <div className="field">
          <label className="label" htmlFor="heroTitle">Glavni naslov</label>
          <input className="input" id="heroTitle" value={s.heroTitle} onChange={(e) => set({ heroTitle: e.target.value })} required placeholder="Skupaj odkrivamo lepote gora in narave." />
          <Hint>Največji naslov na vrhu Domov strani. Ne sme biti prazen.</Hint>
        </div>

        <div className="field" style={{ marginBottom: 0 }}>
          <label className="label" htmlFor="heroLead">Besedilo pod naslovom</label>
          <textarea className="textarea" id="heroLead" rows={3} value={s.heroLead} onChange={(e) => set({ heroLead: e.target.value })} placeholder="Vodeni pohodi, izleti in družabni dogodki za vse generacije …" />
          <Hint>Krajši odstavek pod glavnim naslovom v uvodnem delu Domov strani.</Hint>
        </div>
      </div>

      <div className="panel mt-6" style={{ padding: "1.5rem" }}>
        <h2 style={{ fontSize: "1.15rem" }}>Osnovno</h2>

        <div className="field mt-4">
          <label className="label" htmlFor="name">Ime društva</label>
          <input className="input" id="name" value={s.name} onChange={(e) => set({ name: e.target.value })} required />
          <Hint>Naslov zavihka v brskalniku, besedilo avtorskih pravic v nogi strani ter podatki za iskalnike (JSON-LD).</Hint>
        </div>

        <div className="form-row cols-2">
          <div className="field">
            <label className="label" htmlFor="shortName">Kratko ime</label>
            <input className="input" id="shortName" value={s.shortName} onChange={(e) => set({ shortName: e.target.value })} />
            <Hint>Trenutno se še ne prikazuje na strani — rezervirano za prihodnjo uporabo.</Hint>
          </div>
          <div className="field">
            <label className="label" htmlFor="tagline">Slogan</label>
            <input className="input" id="tagline" value={s.tagline} onChange={(e) => set({ tagline: e.target.value })} />
            <Hint>Opis strani za iskalnike (Domov) in besedilo pod logotipom v nogi strani.</Hint>
          </div>
        </div>

        <div className="field">
          <label className="label" htmlFor="about">O društvu</label>
          <textarea className="textarea" id="about" rows={4} value={s.about} onChange={(e) => set({ about: e.target.value })} />
          <Hint>Razdelek »O društvu« na Domov strani (predogled) in glavno besedilo na strani O društvu.</Hint>
        </div>

        <div className="field" style={{ marginBottom: 0 }}>
          <label className="label" htmlFor="mission">Poslanstvo</label>
          <textarea className="textarea" id="mission" rows={3} value={s.mission} onChange={(e) => set({ mission: e.target.value })} />
          <Hint>Drugi odstavek na strani O društvu, pod besedilom »Naša zgodba«.</Hint>
        </div>
      </div>

      <div className="panel mt-6" style={{ padding: "1.5rem" }}>
        <h2 style={{ fontSize: "1.15rem" }}>Številke</h2>
        <div className="form-row cols-3 mt-4">
          <div className="field" style={{ marginBottom: 0 }}>
            <label className="label" htmlFor="founded">Leto ustanovitve</label>
            <input className="input" id="founded" value={s.founded} onChange={(e) => set({ founded: e.target.value })} />
            <Hint>Statistika »Leto ustanovitve« na Domov in O društvu ter besedilo »Ustanovljeno leta …« v nogi strani.</Hint>
          </div>
          <div className="field" style={{ marginBottom: 0 }}>
            <label className="label" htmlFor="memberCount">Število članov</label>
            <input className="input" id="memberCount" value={s.memberCount} onChange={(e) => set({ memberCount: e.target.value })} />
            <Hint>Statistika »Članov« na Domov, »Aktivnih članov« na O društvu in v nogi strani.</Hint>
          </div>
          <div className="field" style={{ marginBottom: 0 }}>
            <label className="label" htmlFor="hikesPerYear">Pohodov na leto</label>
            <input className="input" id="hikesPerYear" value={s.hikesPerYear} onChange={(e) => set({ hikesPerYear: e.target.value })} />
            <Hint>Statistika »Pohodov letno« na Domov, O društvu in v nogi strani.</Hint>
          </div>
        </div>
      </div>

      <div className="panel mt-6" style={{ padding: "1.5rem" }}>
        <h2 style={{ fontSize: "1.15rem" }}>Kontakt</h2>
        <div className="form-row cols-2 mt-4">
          <div className="field">
            <label className="label" htmlFor="email">E-pošta</label>
            <input className="input" id="email" type="email" value={s.email} onChange={(e) => set({ email: e.target.value })} />
            <Hint>Noga strani, kontaktna kartica na Domov in stran Kontakt (klikljiva mailto povezava).</Hint>
          </div>
          <div className="field">
            <label className="label" htmlFor="phone">Telefon</label>
            <input className="input" id="phone" value={s.phone} onChange={(e) => set({ phone: e.target.value })} />
            <Hint>Noga strani, kontaktna kartica na Domov in stran Kontakt (klikljiva tel: povezava).</Hint>
          </div>
        </div>
        <div className="field">
          <label className="label" htmlFor="address">Naslov</label>
          <input className="input" id="address" value={s.address} onChange={(e) => set({ address: e.target.value })} />
          <Hint>Noga strani, kontaktna kartica na Domov ter stran Kontakt (poleg zemljevida Google Maps).</Hint>
        </div>
        <div className="field" style={{ marginBottom: 0 }}>
          <label className="label" htmlFor="facebook">Facebook povezava</label>
          <input className="input" id="facebook" value={s.social.facebook} onChange={(e) => set({ social: { facebook: e.target.value } })} placeholder="https://www.facebook.com/..." />
          <Hint>Ikona Facebook v nogi strani in na strani Kontakt.</Hint>
        </div>
      </div>

      <div className="mt-6" style={{ display: "flex", justifyContent: "flex-end" }}>
        <button type="submit" className="btn btn-primary" disabled={saving}>
          <Icon name="check" /> {saving ? "Shranjevanje…" : "Shrani spremembe"}
        </button>
      </div>
    </form>
  );
}
