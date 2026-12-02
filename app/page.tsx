import Hero from "@/components/hero";
import Marquee from "@/components/marquee";
import About from "@/components/about";
import Booking from "@/components/booking";
import Faq from "@/components/faq";
import Gallery from "@/components/gallery";
import HowItWorks from "@/components/how-it-works";
import Masters from "@/components/masters";
import Reviews from "@/components/reviews";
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
      <Gallery />
      <HowItWorks />
      <Reviews />
      <Faq />
      <Booking />
    </main>
  );
}
