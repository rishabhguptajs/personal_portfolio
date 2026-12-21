"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const links = [
  ["/#works", "works"],
  ["/about", "about"],
  ["/thoughts", "thoughts"],
  ["/#contact", "contact"],
];
// home page sections, top to bottom, and the nav item each one lights up
const spied = [
  ["works", "works"],
  ["side-quests", "works"],
  ["path", ""],
  ["wins", ""],
  ["toolbox", ""],
  ["contact", "contact"],
];

export default function SiteNav() {
  const path = usePathname();
  const [active, setActive] = useState("");

  // on the home page, mark whichever section is being read; elsewhere, the current page
  useEffect(() => {
    if (path !== "/") {
      setActive(path.split("/")[1]);
      return;
    }
    const spy = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let current = "";
      for (const [id, label] of spied) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = label;
      }
      setActive(atEnd ? "contact" : current);
    };
    spy();
    window.addEventListener("scroll", spy, { passive: true });
    window.addEventListener("resize", spy);
    return () => {
      window.removeEventListener("scroll", spy);
      window.removeEventListener("resize", spy);
    };
  }, [path]);

  return (
    <nav className="k-nav" aria-label="Main navigation">
      <Link href="/#home" className="k-name">
        Rishabh
      </Link>
      <div>
        {links.map(([href, label]) => (
          <Link key={href} href={href} aria-current={active === label ? "true" : undefined}>
            {label}
          </Link>
        ))}
        <ThemeToggle />
      </div>
    </nav>
  );
}
