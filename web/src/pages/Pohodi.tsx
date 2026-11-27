import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { api } from "../lib/api";
import { useFetch } from "../lib/useFetch";
import { useTitle } from "../lib/useTitle";
import { HikeCard } from "../components/HikeCard";
import { Loading } from "../components/Loading";
import { Icon } from "../components/Icon";
import type { Hike } from "../types";

type Tab = "prihodnji" | "pretekli";

const DIFFS: Record<string, string> = { all: "Vse", easy: "Lahko", medium: "Srednje", hard: "Zahtevno" };

// Privzeti vrstni red: najbližji datum najprej (prihodnji naraščajoče, pretekli padajoče).
const SORT_LABELS: Record<Tab, { normal: string; reversed: string }> = {
  prihodnji: { normal: "Najbližji najprej", reversed: "Najkasnejši najprej" },
  pretekli: { normal: "Najnovejši najprej", reversed: "Najstarejši najprej" },
};

export function Pohodi() {
  useTitle("Pohodi", "Prihajajoči in pretekli pohodi PD Goričko – Tromeja.");
  const [params, setParams] = useSearchParams();

  // Oba seznama naložimo enkrat; filtriranje in razvrščanje sta na odjemalcu.
  const upcoming = useFetch(() => api.getHikes({ status: "upcoming" }), []);
  const past = useFetch(() => api.getHikes({ status: "past" }), []);
  const loading = upcoming.loading || past.loading;
  const up = upcoming.data ?? [];
  const pa = past.data ?? [];

  const tabParam = params.get("cas");
  // Brez izrecne izbire: prihodnji, če obstajajo, sicer pretekli.
  const tab: Tab = tabParam === "prihodnji" || tabParam === "pretekli" ? tabParam : up.length > 0 ? "prihodnji" : "pretekli";

  const difficulty = ["easy", "medium", "hard"].includes(params.get("tezavnost") ?? "") ? (params.get("tezavnost") as string) : "all";
  const reversed = params.get("razvrsti") === "obratno";

  const update = (changes: Record<string, string | null>) => {
    const next = new URLSearchParams(params);
    for (const [k, v] of Object.entries(changes)) {
      if (v === null) next.delete(k);
      else next.set(k, v);
    }
    setParams(next, { replace: true });
  };

  const source = tab === "prihodnji" ? up : pa;
  const list = sortHikes(
    difficulty === "all" ? source : source.filter((h) => h.difficulty === difficulty),
    tab === "prihodnji" ? (reversed ? "desc" : "asc") : reversed ? "asc" : "desc",
  );

  const activeFilters = (difficulty !== "all" ? 1 : 0) + (reversed ? 1 : 0);
  const resetFilters = () => update({ tezavnost: null, razvrsti: null });

  return (
    <>
      <header className="page-head">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Pohodi</span>
            <h2>Naši pohodi in izleti</h2>
            <p>Od lahkih družinskih sprehodov do zahtevnih visokogorskih vzponov. Izberi pohod, ki ti ustreza, in se nam pridruži.</p>
          </div>
        </div>
      </header>

      <div className="container section" style={{ paddingBlock: "3rem" }}>
        <div className="hikes-toolbar">
          <div className="segmented" role="group" aria-label="Prikaži pohode">
            <button type="button" aria-pressed={tab === "prihodnji"} onClick={() => update({ cas: "prihodnji" })}>
              Prihodnji{!loading && <span className="count">{up.length}</span>}
            </button>
            <button type="button" aria-pressed={tab === "pretekli"} onClick={() => update({ cas: "pretekli" })}>
              Pretekli{!loading && <span className="count">{pa.length}</span>}
            </button>
          </div>

          <FilterMenu activeCount={activeFilters} onReset={resetFilters}>
            <div className="filter-group">
              <div className="filter-label" id="f-diff">Težavnost</div>
              <div className="chips" role="group" aria-labelledby="f-diff">
                {Object.entries(DIFFS).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    className={`chip-link${difficulty === key ? " active" : ""}`}
                    aria-pressed={difficulty === key}
                    onClick={() => update({ tezavnost: key === "all" ? null : key })}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div className="filter-group">
              <div className="filter-label" id="f-sort">Razvrsti</div>
              <div className="chips" role="group" aria-labelledby="f-sort">
                <button type="button" className={`chip-link${!reversed ? " active" : ""}`} aria-pressed={!reversed} onClick={() => update({ razvrsti: null })}>
                  {SORT_LABELS[tab].normal}
                </button>
                <button type="button" className={`chip-link${reversed ? " active" : ""}`} aria-pressed={reversed} onClick={() => update({ razvrsti: "obratno" })}>
                  {SORT_LABELS[tab].reversed}
                </button>
              </div>
            </div>
          </FilterMenu>
        </div>

        {loading ? (
          <Loading />
        ) : list.length > 0 ? (
          <section className="mt-8" aria-label={tab === "prihodnji" ? "Prihodnji pohodi" : "Pretekli pohodi"}>
            <div className="grid grid-3">
              {list.map((h) => (
                <HikeCard key={h.id} hike={h} />
              ))}
            </div>
          </section>
        ) : (
          <div className="empty">
            {source.length > 0 ? (
              <>
                Za izbrano težavnost ni pohodov.{" "}
                <button type="button" className="linklike" onClick={resetFilters}>Počisti filtre</button>
              </>
            ) : tab === "prihodnji" ? (
              <>
                Trenutno ni razpisanih pohodov. Spremljaj nas za nove termine ali poglej{" "}
                <button type="button" className="linklike" onClick={() => update({ cas: "pretekli" })}>pretekle pohode</button>.
              </>
            ) : (
              "Še ni preteklih pohodov."
            )}
          </div>
        )}

        <p className="mt-8">
          <Link to="/" className="muted">
            ← Domov
          </Link>
        </p>
      </div>
    </>
  );
}

function sortHikes(list: Hike[], dir: "asc" | "desc"): Hike[] {
  const sorted = [...list].sort((a, b) => a.date.localeCompare(b.date));
  return dir === "asc" ? sorted : sorted.reverse();
}

/** Gumb s klasično ikono filtra, ki odpre plavajoči meni z dodatnimi filtri. */
function FilterMenu({ activeCount, onReset, children }: { activeCount: number; onReset: () => void; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="filter-menu" ref={wrapRef}>
      <button
        ref={btnRef}
        type="button"
        className={`filter-trigger${activeCount > 0 ? " has-active" : ""}`}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
      >
        <Icon name="filter" />
        <span>Filtri</span>
        {activeCount > 0 && (
          <span className="badge-dot" aria-label={`${activeCount} aktivnih`}>{activeCount}</span>
        )}
      </button>

      {open && (
        <div className="filter-panel" id={panelId} role="region" aria-label="Filtri pohodov">
          {children}
          <div className="filter-panel-foot">
            <button type="button" className="linklike" onClick={onReset} disabled={activeCount === 0}>
              Počisti
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => { setOpen(false); btnRef.current?.focus(); }}>
              Prikaži
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
