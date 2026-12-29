import Hero from "@/components/sections/Hero";
import Ticker from "@/components/ui/Ticker";
import About from "@/components/sections/About";
import Powers from "@/components/sections/Powers";
import Projects from "@/components/sections/Projects";
import Journey from "@/components/sections/Journey";
import Haki from "@/components/sections/Haki";
import Contact from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Ticker />
      <About />
      <Powers />
      <Projects />
      <Journey />
      <Haki />
      <Contact />
    </>
  );
}
