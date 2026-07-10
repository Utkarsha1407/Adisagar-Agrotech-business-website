import { MapPin, Phone, MessageCircle, Clock, FileText, User } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { site } from "@/lib/data";

const infoCards = [
  {
    icon: MapPin,
    label: "Office Address",
    value: `${site.address.line1}, ${site.address.line2}, ${site.address.city}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: site.phoneDisplay,
    href: `tel:+91${site.phone}`,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: site.phoneDisplay,
    href: `https://wa.me/${site.whatsapp}`,
  },
  {
    icon: User,
    label: "Proprietor",
    value: site.owner,
  },
  {
    icon: FileText,
    label: "GST Number",
    value: site.gst,
    mono: true,
  },
  {
    icon: Clock,
    label: "Enquiries",
    value: "Response within 24 hours, all days",
  },
];

export function ContactSection() {
  return (
    <section className="bg-ivory py-24 sm:py-32">
      <Container className="grid gap-16 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <Reveal>
            <h2 className="font-display text-2xl text-ink">Contact Details</h2>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {infoCards.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.05}>
                <div className="flex gap-4 border border-line bg-paper p-5">
                  <c.icon size={19} className="mt-0.5 shrink-0 text-gold-dark" strokeWidth={1.6} />
                  <div>
                    <div className="text-xs uppercase tracking-wide text-ink-soft/55">
                      {c.label}
                    </div>
                    {c.href ? (
                      <a
                        href={c.href}
                        target={c.href.startsWith("http") ? "_blank" : undefined}
                        rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className={`focus-ring mt-1 block text-sm font-medium text-ink hover:text-gold-dark ${c.mono ? "font-mono" : ""}`}
                      >
                        {c.value}
                      </a>
                    ) : (
                      <div className={`mt-1 text-sm font-medium text-ink ${c.mono ? "font-mono" : ""}`}>
                        {c.value}
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <div className="mt-6 aspect-[4/3] w-full overflow-hidden border border-line">
              <iframe
  title="Adisagar Agrotech location map"
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3817.893608963504!2d74.66874435512894!3d16.881156688631307!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc123003780b749%3A0x78e75623a81ea481!2sADISAGAR%20AGROTECH!5e0!3m2!1sen!2sin!4v1783487411965!5m2!1sen!2sin"
  width="100%"
  height="450"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="strict-origin-when-cross-origin"
/>
                
              
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="border border-line bg-paper p-8 sm:p-10">
            <h2 className="font-display text-2xl text-ink">Send an Enquiry</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft/70">
              Fill in your requirement and we&apos;ll respond via WhatsApp with pricing and availability.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
