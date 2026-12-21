import type { Metadata } from "next";
import { ext, resume } from "../constants/site";

export const metadata: Metadata = { title: "about" };

export default function About() {
  return (
    <main id="main" className="k-main">
      <section className="k-section">
        <h1 className="k-title">about</h1>
        <p className="k-lede">the slightly longer version.</p>
        <p>
          i&apos;m a full stack dev. mostly i make real production stuff: warehouse tools, customer portals, ai workflows.
          i like owning a thing fully, from the ui all the way down to the database.
        </p>
        <p>
          on the side i keep building things around how people and ai work together. earshot is a coding agent,
          toolharness keeps an eye on agents, sparebar makes ugc, recall searches my mac and paisatrack tracks where my
          money disappears. basically if something annoys me enough, i build a thing for it.
        </p>
        <p>
          one thing i care about: knowing when the model should do the work and when plain code should. not everything
          needs ai, tbh.
        </p>
        <p>
          <a href={resume} {...ext}>
            my résumé ↗
          </a>
        </p>
      </section>
    </main>
  );
}
