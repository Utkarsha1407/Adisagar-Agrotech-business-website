import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { AboutTeaser } from "@/components/sections/AboutTeaser";
import { ProductsTeaser } from "@/components/sections/ProductsTeaser";
import { Process } from "@/components/sections/Process";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Quality } from "@/components/sections/Quality";
import { Gallery } from "@/components/sections/Gallery";
import { CTABanner } from "@/components/sections/CTABanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <AboutTeaser />
      <ProductsTeaser />
      <Process />
      <WhyChooseUs />
      <Quality />
      <Gallery limit={6} />
      <CTABanner />
    </>
  );
}
