"use client";

import { useCallback, useEffect, useState } from "react";

type Resource = "vehicles" | "procedures" | "sources" | "documents";
type Row = { id: string; url: string; title: string; properties: Record<string, string | number | boolean | null> };
type ResponseData = { results: Row[]; error?: string };

const tabs: { id: Resource; label: string; description: string }[] = [
  { id: "vehicles", label: "Pojazdy", description: "Warianty silników i generacje" },
  { id: "procedures", label: "Procedury", description: "Instrukcje i weryfikacja" },
  { id: "sources", label: "Źródła", description: "Licencje i uprawnienia" },
  { id: "documents", label: "Dokumenty", description: "Indeks dokumentacji" },
];

export default function TechdataBrowser() {
  const [resource, setResource] = useState<Resource>("procedures");
  const [data, setData] = useState<ResponseData | null>(null);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async (selected: Resource) => {
    setLoading(true);
    try {
      const response = await fetch(`/api/techdata?resource=${selected}`, { cache: "no-store" });
      const result = await response.json() as ResponseData;
      setData(response.ok ? result : { results: [], error: result.error ?? "Błąd odczytu." });
    } catch {
      setData({ results: [], error: "Brak połączenia z API TECHDATA." });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(resource); }, [resource, load]);

  return (
    <section className="workspace" aria-label="Biblioteka TECHDATA">
      <nav className="tabs" aria-label="Moduły biblioteki">
        {tabs.map((tab) => (
          <button key={tab.id} type="button" className={resource === tab.id ? "tab active" : "tab"} onClick={() => setResource(tab.id)}>
            <strong>{tab.label}</strong><span>{tab.description}</span>
          </button>
        ))}
      </nav>
      <div className="resultsHead">
        <div><p className="eyebrow">BAZA NOTION / {resource.toUpperCase()}</p><h3>{tabs.find((tab) => tab.id === resource)?.label}</h3></div>
        <button className="refresh" type="button" onClick={() => void load(resource)} disabled={loading}>{loading ? "Ładowanie…" : "Odśwież"}</button>
      </div>
      {loading && <p className="notice">Pobieranie danych z Notion…</p>}
      {!loading && data?.error && <p className="notice warning">{data.error}</p>}
      {!loading && data && !data.error && data.results.length === 0 && <p className="notice">Brak rekordów. Dodaj pierwszą zweryfikowaną pozycję w odpowiedniej bazie Notion.</p>}
      {!loading && data && !data.error && data.results.length > 0 && (
        <div className="recordList">
          {data.results.map((row) => (
            <article className="record" key={row.id}>
              <div><h4>{row.title}</h4><p>{Object.entries(row.properties).filter(([key, value]) => key !== tabs.find((tab) => tab.id === resource)?.label && value !== null && value !== "").slice(0, 4).map(([key, value]) => `${key}: ${String(value)}`).join(" · ")}</p></div>
              {row.url && <a href={row.url} target="_blank" rel="noreferrer">Otwórz w Notion ↗</a>}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
