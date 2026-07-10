"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { faqs } from "@/lib/data";
import { cn } from "@/lib/utils";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-ivory-deep py-24 sm:py-32">
      <Container className="grid gap-14 lg:grid-cols-[0.9fr_1.4fr]">
        <SectionHeading
          eyebrow="FAQ"
          title="Common questions from our B2B partners"
          description="Can't find what you're looking for? Reach out directly over call or WhatsApp."
        />

        <div className="divide-y divide-line border-t border-line">
          {faqs.map((item, i) => {
            const open = openIndex === i;
            return (
              <Reveal key={item.q} delay={i * 0.05}>
                <div>
                  <button
                    onClick={() => setOpenIndex(open ? null : i)}
                    className="focus-ring flex w-full items-center justify-between gap-6 py-6 text-left"
                    aria-expanded={open}
                  >
                    <span className="font-display text-lg text-ink sm:text-xl">
                      {item.q}
                    </span>
                    <Plus
                      size={20}
                      className={cn(
                        "shrink-0 text-gold-dark transition-transform duration-300",
                        open && "rotate-45"
                      )}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-8 text-sm leading-relaxed text-ink-soft/80 sm:text-base">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
