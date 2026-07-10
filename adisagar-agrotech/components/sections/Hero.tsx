"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/data";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink pt-20">
      <div className="absolute inset-0">
        <Image
          src="/images/raisins-crate.jpeg"
          alt=""
          fill
          priority
          className="object-cover opacity-[0.22]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/95 to-ink" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent" />
      </div>

      <Container className="relative z-10 grid min-h-[86vh] items-center gap-12 py-24 lg:grid-cols-[1.1fr_0.9fr] lg:py-32">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="label-mono mb-6 flex items-center gap-3 text-gold-light"
          >
            <span className="diamond-divider" />
            Domestic B2B Raisins Supply
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[2.6rem] leading-[1.06] tracking-tight text-ivory sm:text-6xl lg:text-[4.2rem]"
          >
            {site.tagline}
            <span className="block text-gold-light">Naturally Grown.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-lg text-lg leading-relaxed text-ivory/70"
          >
            Adisagar Agrotech supplies premium, preservative-free golden and
            green raisins to wholesalers, distributors, retailers, and food
            manufacturers across India — naturally dried, hygienically
            processed, and ready for bulk supply.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-5"
          >
            <a
              href="/contact"
              className="focus-ring group inline-flex items-center gap-2 bg-gold px-8 py-4 text-sm font-medium text-ink transition-colors hover:bg-gold-light"
            >
              Request a Quote
              <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            <a
              href={`tel:+91${site.phone}`}
              className="focus-ring inline-flex items-center gap-2 text-sm font-medium text-ivory/85 transition-colors hover:text-gold-light"
            >
              <Phone size={16} />
              {site.phoneDisplay}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-16 grid max-w-md grid-cols-3 gap-8 border-t border-ivory/10 pt-8"
          >
            {[
              ["100%", "Natural"],
              ["Pan-India", "Distribution"],
              ["Bulk", "Ready Supply"],
            ].map(([a, b]) => (
              <div key={a}>
                <div className="font-display text-2xl text-gold-light">{a}</div>
                <div className="mt-1 text-xs text-ivory/55">{b}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden lg:block"
        >
          <div className="relative aspect-[4/5] w-full">
            <div className="absolute -inset-4 z-0">
              <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
                <rect x="50" y="4" width="64" height="64" transform="rotate(45 50 50)" fill="none" stroke="var(--gold-light)" strokeWidth="0.4" />
              </svg>
            </div>
            <div className="relative h-full w-full overflow-hidden">
              <Image
                src="/images/raisins-plate-1.jpeg"
                alt="Premium golden raisins from Adisagar Agrotech"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
