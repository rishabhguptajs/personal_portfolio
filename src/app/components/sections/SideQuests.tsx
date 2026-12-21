import { funProjects } from "../../constants/data";
import { ext } from "../../constants/site";

export default function SideQuests() {
  return (
    <section id="side-quests" className="k-section">
      <h2 className="k-title">loose pages</h2>
      <p className="k-lede">built these bc i got curious and couldn&apos;t stop.</p>
      <ul className="k-log">
        {funProjects.map((p) => (
          <li key={p.name}>
            <h3>
              <a href={p.github} {...ext}>
                {p.name}
              </a>
            </h3>
            <div>
            <p>{p.desc}</p>
            <p className="k-meta k-gap">
              <span>{p.tech.join(" / ").toLowerCase()}</span>
              {p.live && (
                <a href={p.live} {...ext}>
                  live ↗
                </a>
              )}
            </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
