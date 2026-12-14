import { useState } from "react";

export function ProjectList({ projects, types }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");

  const results = projects.filter((p) => {
    const inGroup = type === "All" || p.type === type;
    const name = p.name.toLowerCase();
    return inGroup && name.includes(query.trim().toLowerCase());
  });

  return (
    <section>
      <input
        aria-label="React search"
        placeholder="Search projects"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <select
        aria-label="React category"
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        {types.map((t) => (
          <option key={t}>{t}</option>
        ))}
      </select>
      <output>{results.length} found</output>
      {results.map((p) => (
        <p key={p.id}>{p.name}</p>
      ))}
    </section>
  );
}
