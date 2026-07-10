import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ContactSection } from "@/components/sections/ContactSection";
import { FAQ } from "@/components/sections/FAQ";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Adisagar Agrotech for bulk raisins enquiries — call, WhatsApp, or send us your requirement directly.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's talk business"
        description="Reach out with your requirement — our team responds to every enquiry within 24 hours."
        image="/images/pack-navy.jpeg"
      />
      <ContactSection />
      <FAQ />
    </>
  );
}
