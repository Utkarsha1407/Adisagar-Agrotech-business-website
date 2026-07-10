import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { products } from "@/lib/data";

export function ProductsTeaser() {
  return (
    <section className="bg-ivory-deep py-24 sm:py-32">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Our Products"
            title="Two grades of nature's own sweetness"
            description="Golden and green raisins, each available in Grade A and Grade AA (Premium) — supplied loose in bulk or in retail-ready pouches for your business."
          />
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {products.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.12}>
              <Link
                href={`/products#${p.id}`}
                className="focus-ring group relative block overflow-hidden bg-paper"
              >
                <div className="relative aspect-[5/4] w-full overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(min-width: 768px) 45vw, 90vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/0 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="label-mono text-gold-light">{p.localName}</span>
                    <h3 className="mt-1 font-display text-2xl text-ivory">{p.name}</h3>
                  </div>
                </div>
                <div className="border border-t-0 border-line p-6">
                  <p className="text-sm leading-relaxed text-ink-soft/80">
                    {p.desc.slice(0, 120)}…
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.grades.map((g) => (
                      <span
                        key={g}
                        className="label-mono border border-line px-2.5 py-1 text-[0.6rem] text-ink-soft/70"
                      >
                        {g}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex items-center gap-2 text-sm font-medium text-gold-dark">
                    View Details
                    <ArrowUpRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <div className="mt-12">
            <Button href="/products" variant="primary" size="lg" icon={<ArrowUpRight size={16} />}>
              View All Products
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
