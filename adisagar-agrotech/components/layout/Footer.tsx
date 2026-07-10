import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, MessageCircle } from "lucide-react";
import { site, navLinks } from "@/lib/data";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="relative bg-ink text-ivory">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <span className="relative h-11 w-11 overflow-hidden rounded-full ring-1 ring-ivory/20">
                <Image src="/images/logo.jpeg" alt={`${site.name} logo`} fill className="object-cover" />
              </span>
              <span className="font-display text-lg">
                Adisagar
                <span className="block text-[0.65rem] font-sans font-medium tracking-[0.2em] text-ivory/50">
                  AGROTECH
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/60">
              {site.tagline}. Premium, preservative-free raisins supplied to
              wholesalers, distributors, and manufacturers across India.
            </p>
          </div>

          <div>
            <h3 className="label-mono text-ivory/50">Navigate</h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="focus-ring text-sm text-ivory/75 transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="label-mono text-ivory/50">Products</h3>
            <ul className="mt-5 space-y-3 text-sm text-ivory/75">
              <li>Golden Raisins</li>
              <li>Green Raisins</li>
              <li>Grade A &amp; AA (Premium)</li>
              <li>Bulk &amp; Retail Packaging</li>
            </ul>
          </div>

          <div>
            <h3 className="label-mono text-ivory/50">Get in Touch</h3>
            <ul className="mt-5 space-y-4 text-sm text-ivory/75">
              <li className="flex gap-3">
                <MapPin size={17} className="mt-0.5 shrink-0 text-gold-light" />
                <span>
                  {site.address.line1}, {site.address.line2},<br />
                  {site.address.city}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone size={17} className="mt-0.5 shrink-0 text-gold-light" />
                <a href={`tel:+91${site.phone}`} className="focus-ring hover:text-gold-light">
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <MessageCircle size={17} className="mt-0.5 shrink-0 text-gold-light" />
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring hover:text-gold-light"
                >
                  WhatsApp Enquiry
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-ivory/10 pt-8 text-xs text-ivory/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="font-mono tracking-wide">GST: {site.gst}</p>
        </div>
      </Container>
    </footer>
  );
}
