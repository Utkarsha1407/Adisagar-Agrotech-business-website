import { ArrowUpRight, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/data";

export function CTABanner() {
  return (
    <section className="relative overflow-hidden bg-wine py-20 text-ivory sm:py-24">
      <div className="absolute -right-24 -top-24 h-72 w-72 rotate-45 border border-ivory/10" />
      <div className="absolute -bottom-32 -left-16 h-72 w-72 rotate-45 border border-ivory/10" />
      <Container className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <Reveal className="max-w-xl">
          <div className="label-mono mb-4 flex items-center gap-3 text-gold-light">
            <span className="diamond-divider" />
            Ready to Order in Bulk?
          </div>
          <h2 className="font-display text-3xl leading-tight sm:text-4xl">
            Let&apos;s discuss your raisins requirement today.
          </h2>
        </Reveal>
        <Reveal delay={0.15} className="flex flex-wrap items-center gap-5">
          <a
            href="/contact"
            className="focus-ring group inline-flex items-center gap-2 bg-gold px-8 py-4 text-sm font-medium text-ink transition-colors hover:bg-gold-light"
          >
            Get a Quote
            <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
          <a
            href={`tel:+91${site.phone}`}
            className="focus-ring inline-flex items-center gap-2 text-sm font-medium text-ivory/85 hover:text-gold-light"
          >
            <Phone size={16} />
            {site.phoneDisplay}
          </a>
        </Reveal>
      </Container>
    </section>
  );
}
