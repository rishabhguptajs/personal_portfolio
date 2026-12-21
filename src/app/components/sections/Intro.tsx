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
      </div>
      <figure className="k-photo">
        <Image src="/rishabh.jpg" alt="rishabh in glasses and a white shirt, with trees behind" width={792} height={990} priority />
      </figure>
    </header>
  );
}
