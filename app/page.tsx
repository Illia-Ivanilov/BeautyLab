import Hero from "@/components/hero";
import Marquee from "@/components/marquee";
import About from "@/components/about";
import Masters from "@/components/masters";
import Services from "@/components/services";
import Signature from "@/components/signature";
import Stats from "@/components/stats";

export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee />
      <Stats />
      <About />
      <Services />
      <Signature />
      <Masters />
    </main>
  );
}
