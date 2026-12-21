import type { Metadata } from "next";
import { Caveat, Courier_Prime } from "next/font/google";
import SiteNav from "./components/SiteNav";
import "./globals.css";

const mono = Courier_Prime({ subsets: ["latin"], weight: ["400", "700"], variable: "--mono" });
const hand = Caveat({ subsets: ["latin"], weight: ["700"], variable: "--hand" });

export const metadata: Metadata = {
  title: { default: "rishabh", template: "%s · rishabh" },
  description:
    "full stack dev from shahjahanpur, india. i build ai agents and apps.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${mono.variable} ${hand.variable}`} suppressHydrationWarning>
      <head>
        {/* pick day/night before first paint: saved choice, else day */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(!t)t="day";document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body>
        <a href="#main" className="k-skip">
          Skip to content
        </a>
        <SiteNav />
        {children}
      </body>
    </html>
  );
}
