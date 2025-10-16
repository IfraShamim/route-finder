import React, { useState, useEffect, useMemo } from "react";
import "./App.css";

export default function App() {
  const [routes, setRoutes] = useState([]);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch("/routes.json")
      .then((res) => res.json())
      .then((data) => setRoutes(data))
      .catch((err) => console.error("Error loading routes:", err));
  }, []);

  const filtered = useMemo(() => {
    if (!query) return routes;
    const q = query.toLowerCase();
    return routes.filter((r) =>
      Object.values(r).some((v) => String(v).toLowerCase().includes(q))
    );
  }, [query, routes]);

  return (
    <div className="app">
      <header>
        <h1>🚌 Route Finder</h1>
        <p>Search by Route Number, Name, Stop, or Coordinator</p>
      </header>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search route, stop, or area..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={() => setQuery("")}>Clear</button>
      </div>

      <div className="main">
        <div className="list">
          <h3>Routes ({filtered.length})</h3>
          <ul>
            {filtered.map((r, idx) => (
              <li
                key={idx}
                onClick={() => setSelected(r)}
                className={selected === r ? "active" : ""}
              >
                <strong>{r["Route #"] ?? r.id ?? ("R" + (idx+1))}</strong> - {r.PickupPoints ?? r["Route Name"] ?? ""}
              </li>
            ))}
          </ul>
        </div>

        <div className="details">
          {selected ? (
            <>
              <h3>Route Details</h3>
              <p><b>Route #:</b> {selected["Route#"] ?? selected.id}</p>
              <p><b>Pickup Points:</b> {selected.PickupPoints ?? selected["Route Name"]}</p>
              <p><b>Coordinator 1:</b> {selected.Coordinator1 ?? selected["Coordinator Number"] ?? "N/A"}</p>
              <p><b>Coordinator 2:</b> {selected.Coordinator2 ?? selected["Coordinator Number"] ?? "N/A"}</p>
            </>
          ) : (
            <p>Select a route to view details</p>
          )}
        </div>
      </div>
    </div>
  );
}