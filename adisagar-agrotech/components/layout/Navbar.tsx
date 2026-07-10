"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { navLinks, site } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        scrolled || open
          ? "bg-ivory/95 shadow-[0_1px_0_0_var(--line)] backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <Container>
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-3 focus-ring">
            <span className="relative h-11 w-11 overflow-hidden rounded-full ring-1 ring-ink/10">
              <Image src="/images/logo.jpeg" alt={`${site.name} logo`} fill className="object-cover" />
            </span>
            <span className="font-display text-lg leading-tight text-ink">
              Adisagar
              <span className="block text-[0.65rem] font-sans font-medium tracking-[0.2em] text-ink-soft/70">
                AGROTECH
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-9 lg:flex">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "focus-ring relative text-sm font-medium transition-colors",
                    active ? "text-gold-dark" : "text-ink/75 hover:text-ink"
                  )}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute -bottom-1.5 left-0 right-0 h-px bg-gold-dark"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <a
              href={`tel:+91${site.phone}`}
              className="focus-ring flex items-center gap-2 text-sm font-medium text-ink/80 hover:text-gold-dark"
            >
              <Phone size={15} strokeWidth={2} />
              {site.phoneDisplay}
            </a>
            <Link
              href="/contact"
              className="focus-ring bg-ink px-6 py-3 text-sm font-medium text-ivory transition-colors hover:bg-gold-dark"
            >
              Get a Quote
            </Link>
          </div>

          <button
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="focus-ring text-ink lg:hidden"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line bg-ivory lg:hidden"
          >
            <Container className="flex flex-col gap-1 py-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "focus-ring py-3 text-lg font-display",
                    pathname === link.href ? "text-gold-dark" : "text-ink"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={`tel:+91${site.phone}`}
                className="focus-ring mt-2 flex items-center gap-2 py-3 text-sm font-medium text-ink-soft"
              >
                <Phone size={15} /> {site.phoneDisplay}
              </a>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
