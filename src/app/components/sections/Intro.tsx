import Image from "next/image";
import { ext, resume, socials } from "../../constants/site";

export default function Intro() {
  return (
    <header id="home" className="k-hero">
      <div>
        <p className="k-meta">field notes, shahjahanpur, india</p>
        <h1 className="k-headline">namaste, i&apos;m rishabh.</h1>
        <p>i build stuff. ai agents, apps, the whole full stack thing. and i actually try to ship it, not just talk about it.</p>
        <p>have built real production stuff for startups in logistics, healthtech and ai. also have way too many side projects, but that&apos;s fine ig.</p>
        <p className="k-buttons">
          {socials.map(([label, href]) => (
            <a key={href} href={href} {...ext}>
              {label}
            </a>
          ))}
          <a href={resume} {...ext}>
            résumé
          </a>
        </p>
        {/* temporary, for the new year. to remove: delete this link and .k-wrapped in globals.css */}
        <a href="/wrapped" className="k-wrapped">
          <svg viewBox="0 0 40 40" aria-hidden="true">
            <circle cx="20" cy="20" r="18" fill="#f7ecd4" />
            <circle cx="20" cy="22" r="10" fill="#2a4bd0" />
            <circle cx="20" cy="22" r="5" fill="#151515" />
            <path d="M2 20a18 18 0 0 1 36 0q-18-11-36 0z" fill="#d8321f" />
          </svg>
          see my 2026 wrapped
        </a>
      </div>
      <figure className="k-photo">
        <Image src="/rishabh.jpg" alt="rishabh in glasses and a white shirt, with trees behind" width={792} height={990} priority />
      </figure>
    </header>
  );
}
