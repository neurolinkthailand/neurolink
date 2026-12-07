import Hero from "@/sections/home/Hero";
import About from "@/sections/home/About";
import Solutions from "@/sections/home/Solutions";
import Insights from "@/sections/home/Insights";
import Contact from "@/sections/home/Contact";
import News from "@/sections/home/News";

export default function Home() {
  return (
    <main>
      <Hero />
      <Solutions />
      <About />
      <News/>
      <Insights />
      <Contact />
    </main>
  );
}
