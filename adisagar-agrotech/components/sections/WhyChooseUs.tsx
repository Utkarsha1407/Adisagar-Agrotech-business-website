import {
  Package,
  IndianRupee,
  ShieldCheck,
  Truck,
  Boxes,
  FileCheck2,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { whyChooseUs } from "@/lib/data";

const icons = [Boxes, IndianRupee, ShieldCheck, Truck, Package, FileCheck2];

export function WhyChooseUs() {
  return (
    <section className="bg-ink py-24 text-ivory sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Why Business Partners Choose Us"
          title="Built for wholesale. Backed by trust."
          description="We understand what B2B buyers need — consistent stock, fair pricing, and dependable delivery. Here's what sets Adisagar Agrotech apart."
          tone="ivory"
        />

        <div className="mt-14 grid gap-px overflow-hidden border border-ivory/10 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={item.title} delay={i * 0.06}>
                <div className="group h-full border border-ivory/10 bg-ink p-8 transition-colors duration-300 hover:bg-ivory/[0.04]">
                  <Icon size={26} className="text-gold-light" strokeWidth={1.5} />
                  <h3 className="mt-5 font-display text-xl text-ivory">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/60">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
