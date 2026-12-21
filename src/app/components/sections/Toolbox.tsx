import { languages } from "../../constants/data";

const kit: [string, string][] = [
  ["ai", "ai agents, llm tool-calling, generative ai, copilotkit, openai api, pgvector"],
  ["frontend", "react, next.js, typescript, tailwind css, shadcn/ui, zustand, tanstack query"],
  ["backend", "node.js, express, laravel, postgresql, mysql, mongodb, redis, supabase, docker"],
  ["speaks", languages.join(", ").toLowerCase()],
  ["daily stuff", "git and github, github actions, postman, docker compose, claude code, cursor"],
];

export default function Toolbox() {
  return (
    <section id="toolbox" className="k-section">
      <h2 className="k-title">field kit</h2>
      <ul className="k-log">
        {kit.map(([label, items]) => (
          <li key={label}>
            <h3>{label}</h3>
            <p>{items}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
