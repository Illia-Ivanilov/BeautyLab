import Hero from "@/components/hero";
import Marquee from "@/components/marquee";
import About from "@/components/about";
import Ask from "@/components/ask";
import Booking from "@/components/booking";
import Faq from "@/components/faq";
import Gallery from "@/components/gallery";
import HowItWorks from "@/components/how-it-works";
import Masters from "@/components/masters";
import Quiz from "@/components/quiz";
import Reviews from "@/components/reviews";
import Services from "@/components/services";
import Signature from "@/components/signature";
import Stats from "@/components/stats";
import { BookingProvider } from "@/components/booking-context";
import { settings as salon } from "@/data/salon";
import { seo, siteUrl } from "@/data/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: salon.name,
  description: seo.description,
  url: siteUrl,
  image: `${siteUrl}/images/hero-1.jpg`,
  telephone: salon.telephone,
  priceRange: salon.priceRange,
  address: { "@type": "PostalAddress", streetAddress: salon.street, addressLocality: salon.city, addressCountry: salon.country },
  openingHoursSpecification: salon.hours.map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
};

export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      {/* Escaping "<" keeps the JSON from ever closing the script tag. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <BookingProvider>
      <Hero />
      <Marquee />
      <Stats />
      <About />
      <Quiz />
      <Services />
      <Signature />
      <Masters />
      <Gallery />
      <HowItWorks />
      <Reviews />
      <Faq />
      <Ask />
      <Booking />
      </BookingProvider>
    </main>
  );
}
