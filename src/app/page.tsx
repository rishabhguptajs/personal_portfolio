import Contact from "./components/sections/Contact";
import Intro from "./components/sections/Intro";
import Path from "./components/sections/Path";
import SideQuests from "./components/sections/SideQuests";
import Toolbox from "./components/sections/Toolbox";
import Wins from "./components/sections/Wins";
import Works from "./components/sections/Works";

export default function Home() {
  return (
    <main id="main" className="k-main">
      <Intro />
      <Works />
      <SideQuests />
      <Path />
      <Wins />
      <Toolbox />
      <Contact />
    </main>
  );
}
