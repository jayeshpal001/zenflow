import Hero from "@/components/Hero";

import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";
import FeatureCardsGrid from "@/components/FeatureCardsGrid";

export default function Home() {
  return (
    <main>
      <Hero />
      <FeatureCardsGrid/>
      <Testimonials />
      <Pricing />
      <Footer />
    </main>
  );
}
