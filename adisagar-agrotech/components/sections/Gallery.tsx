"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { galleryImages } from "@/lib/data";

export function Gallery({
  limit,
  showHeading = true,
}: {
  limit?: number;
  showHeading?: boolean;
}) {
  const [active, setActive] = useState<number | null>(null);
  const images = limit ? galleryImages.slice(0, limit) : galleryImages;

  return (
    <section className="bg-ivory py-24 sm:py-32">
      <Container>
        {showHeading && (
          <SectionHeading
            eyebrow="Gallery"
            title="Our raisins, our process, our packaging"
            description="A closer look at the product, packaging, and bulk supply behind Adisagar Agrotech."
          />
        )}

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3">
          {images.map((img, i) => (
            <Reveal key={img.src + i} delay={(i % 6) * 0.06}>
              <button
                onClick={() => setActive(i)}
                className="focus-ring group relative block aspect-square w-full overflow-hidden bg-ivory-deep"
                aria-label={`View larger image: ${img.alt}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, 45vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/20" />
              </button>
            </Reveal>
          ))}
        </div>
      </Container>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-6"
            onClick={() => setActive(null)}
          >
            <button
              aria-label="Close preview"
              className="focus-ring absolute right-6 top-6 text-ivory/70 hover:text-ivory"
              onClick={() => setActive(null)}
            >
              <X size={28} />
            </button>
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative aspect-[4/3] w-full max-w-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={images[active].src}
                alt={images[active].alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
