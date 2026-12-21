"use client";
import { useState } from "react";
import { projects } from "../constants/data";
import { ext } from "../constants/site";

const types = Array.from(new Set(projects.map((p) => p.type)));
const filters = ["all", ...types];
const FIRST = 6;

// little pixel figures for the first few specimens; the rest share a plain one
const FIGURES: Record<string, string[]> = {
  Sparebar: ["..ppp..", "..ppp..", "...p...", ".ggggg.", "ggggggg", "ggggggg"],
  Recall: ["..ggg....", ".g...g...", "g.....g..", "g.....g..", ".g...g...", "..gggkk..", ".......kk"],
  slm: ["p.......", ".p......", "..p.....", "...p....", "gggggggg"],
  Earshot: ["gggggggg", "g......g", "g.k....g", "g..k...g", "g.k..kkg", "g......g", "gggggggg"],
  PaisaTrack: ["..yyyy..", ".yykkyy.", "yyykyyyy", "yykkkyyy", "yyykyyyy", ".ykkkyy.", "..yyyy.."],
  toolharness: [".......g", "......gg", "g....gg.", "gg..gg..", ".gggg...", "..gg...."],
};
const PLAIN = ["kkkkk..", "k...kk.", "k.g..k.", "k....k.", "k.gg.k.", "kkkkkk."];
const INK: Record<string, string> = { g: "var(--green)", p: "#e9849e", k: "var(--ink)", y: "#e8b93a" };

function Figure({ art }: { art: string[] }) {
  return (
    <svg className="k-figure" viewBox={`0 0 ${art[0].length} ${art.length}`} height={art.length * 7} aria-hidden="true">
      {art.flatMap((row, y) =>
        row.split("").map((c, x) => (INK[c] ? <rect key={`${x}-${y}`} x={x} y={y} width="0.86" height="0.86" fill={INK[c]} /> : null)),
      )}
    </svg>
  );
}

export default function WorksList() {
  const [filter, setFilter] = useState("all");
  const [all, setAll] = useState(false);
  const matching = projects.filter((p) => filter === "all" || p.type === filter);
  const shown = filter === "all" && !all ? matching.slice(0, FIRST) : matching;

  return (
    <>
      <div className="k-chips" role="group" aria-label="Filter works">
        {filters.map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>

      <ol className="k-cards">
        {shown.map((p, i) => (
          <li key={p.id} id={p.id} className="k-card">
            <p className="k-card-head">
              <span>specimen no. {String(i + 1).padStart(2, "0")}</span>
              <span>{p.type.toLowerCase()}</span>
            </p>
            <Figure art={FIGURES[p.name] ?? PLAIN} />
            <h3 className="k-name-hand">{p.name}</h3>
            <p>{p.summary}</p>
            <details>
              <summary>more notes</summary>
              <p>{p.desc}</p>
              <p className="k-meta">
                {p.tech.join(" / ").toLowerCase()} · {p.status.toLowerCase()}
              </p>
            </details>
            <p className="k-gap">
              {p.live && (
                <a href={p.live} {...ext}>
                  live ↗
                </a>
              )}
              {p.github && (
                <a href={p.github} {...ext}>
                  code ↗
                </a>
              )}
            </p>
          </li>
        ))}
      </ol>

      {filter === "all" && matching.length > FIRST && (
        <button type="button" className="k-more" aria-expanded={all} onClick={() => setAll(!all)}>
          {all ? "show fewer" : `show all ${matching.length}`}
        </button>
      )}
    </>
  );
}
