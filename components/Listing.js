"use client";
import { useMemo, useState } from "react";
import { VehicleCard, PartCard } from "./Cards";

export default function Listing({ items, type, makes, categories = [], initial = {} }) {
  const [make, setMake] = useState(initial.make || "");
  const [cat, setCat] = useState(initial.category || "");
  const [q, setQ] = useState(initial.q || "");
  const [body, setBody] = useState(initial.body || "");
  const bodies = useMemo(() => [...new Set(items.map((i) => i.body).filter(Boolean))].sort(), [items]);

  const filtered = useMemo(() => {
    return items.filter((i) => {
      if (make && i.make !== make) return false;
      if (cat && i.category !== cat) return false;
      if (body && i.body !== body) return false;
      if (q && !(i.title + " " + i.model).toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [items, make, cat, q, body]);

  return (
    <>
      <div className="filters">
        <input placeholder="Search..." value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={make} onChange={(e) => setMake(e.target.value)}>
          <option value="">All makes</option>
          {makes.map((m) => <option key={m}>{m}</option>)}
        </select>
        {type === "vehicle" && (
          <select value={body} onChange={(e) => setBody(e.target.value)}>
            <option value="">All body types</option>
            {bodies.map((b) => <option key={b}>{b}</option>)}
          </select>
        )}
        {type === "part" && (
          <select value={cat} onChange={(e) => setCat(e.target.value)}>
            <option value="">All categories</option>
            {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
          </select>
        )}
      </div>
      {filtered.length === 0 ? (
        <div className="empty">No results. Call us — we may still have it in the yard!</div>
      ) : (
        <div className="grid">
          {filtered.map((i) =>
            type === "vehicle" ? <VehicleCard key={i.slug} v={i} /> : <PartCard key={i.slug} p={i} />
          )}
        </div>
      )}
    </>
  );
}
