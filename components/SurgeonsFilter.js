"use client";
import { useState } from "react";

function handleGlow(e) {
  const card = e.target.closest(".doctor");
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty("--x", `${e.clientX - r.left}px`);
  card.style.setProperty("--y", `${e.clientY - r.top}px`);
}

export default function SurgeonsFilter({ cities, children }) {
  const [city, setCity] = useState("All");

  return (
    <div className="surgeons-filter-scope" data-active-city={city}>
      <div className="filter" role="group" aria-label="Filter surgeons by city">
        {cities.map((c) => (
          <button
            key={c}
            type="button"
            className={city === c ? "btn solid" : "btn"}
            aria-pressed={city === c}
            onClick={() => setCity(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid" onPointerMove={handleGlow}>
        {children}
      </div>
    </div>
  );
}
