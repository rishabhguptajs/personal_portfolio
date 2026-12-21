import { path } from "../../constants/path";

export default function Path() {
  return (
    <section id="path" className="k-section">
      <h2 className="k-title">expedition log</h2>
      <p className="k-lede">where i&apos;ve been so far.</p>
      <ol className="k-log">
        {path.map((job) => (
          <li key={job.company}>
            <div>
              <p>{job.when}</p>
              <p className="k-meta">{job.role}</p>
            </div>
            <div>
              <h3 className="k-name-hand">{job.company}</h3>
              <p>{job.intro}</p>
              <dl>
                {job.points.map(([label, text]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
