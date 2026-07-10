import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Quality } from "@/components/sections/Quality";
import { Process } from "@/components/sections/Process";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Quality Commitment",
  description:
    "Naturally dried, hygienically processed, preservative-free raisins — see the standards and process behind every Adisagar Agrotech batch.",
};

export default function QualityPage() {
  return (
    <>
      <PageHero
        eyebrow="Quality Commitment"
        title="Quality you can verify, batch after batch"
        description="No preservatives. No artificial additives. Just naturally dried raisins, hygienically processed and consistently graded."
        image="/images/raisins-plate-2.jpeg"
      />
      <Quality />
      <Process />
      <WhyChooseUs />
      <CTABanner />
    </>
  );
}
