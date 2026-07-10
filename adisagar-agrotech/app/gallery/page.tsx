import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Gallery } from "@/components/sections/Gallery";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photos of Adisagar Agrotech's raisins, packaging, and bulk supply — golden and green raisins ready for wholesale distribution.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="A closer look at our product"
        description="Raisins, packaging, and bulk supply — captured as they leave our facility."
        image="/images/raisins-crate.jpeg"
      />
      <Gallery showHeading={false} />
      <CTABanner />
    </>
  );
}
