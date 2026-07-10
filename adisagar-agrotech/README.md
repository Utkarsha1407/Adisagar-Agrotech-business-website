# Adisagar Agrotech — Website

Premium B2B informational website for Adisagar Agrotech, a domestic raisins
supplier. Built with Next.js 15 (App Router), TypeScript, Tailwind CSS v4,
and Framer Motion. Fully static — no database, no login, no payments.

## Tech Stack

- **Next.js 15** (App Router, React Server Components)
- **TypeScript**
- **Tailwind CSS v4** (CSS-based theme, no config file needed)
- **Framer Motion** — scroll reveals, micro-interactions
- **lucide-react** — icons
- next/image for optimized, responsive images
- next/font (Google Fonts: Fraunces, Inter, IBM Plex Mono)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **Note:** `next/font` downloads Fraunces, Inter, and IBM Plex Mono from
> Google Fonts at build/dev time. A normal internet connection is required
> the first time you run `npm run dev` or `npm run build`. If you are on a
> restricted network, the site will still work using system fallback fonts.

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
app/                     Route segments (App Router)
  layout.tsx              Root layout — fonts, metadata, Navbar/Footer
  page.tsx                 Home page
  about/page.tsx            About page
  products/page.tsx         Products page
  quality/page.tsx          Quality page
  gallery/page.tsx          Gallery page
  contact/page.tsx          Contact page
  sitemap.ts / robots.ts   SEO metadata routes
  globals.css              Design tokens (Tailwind v4 @theme) + base styles

components/
  layout/                  Navbar, Footer, WhatsAppButton
  ui/                      Reusable primitives: Button, Container,
                           SectionHeading, DiamondFrame, Reveal
  sections/                Page sections: Hero, AboutTeaser, ProductsTeaser,
                           WhyChooseUs, Process, Quality, Gallery, FAQ,
                           ContactForm, ContactSection, CTABanner, PageHero

lib/
  data.ts                  All site content: company info, products, values,
                           stats, process steps, FAQs, gallery images
  utils.ts                  cn() className helper

public/images/             All product, packaging, and logo images
```

## Editing Content

Almost all text content (company info, product details, FAQs, values,
stats) lives in **`lib/data.ts`**. Edit that one file to update copy across
the entire site without touching components.

## Contact Form

There is no backend, database, or email service. The contact form on
`/contact` composes a pre-filled WhatsApp message and opens
`wa.me/<number>` in a new tab when submitted — no data is stored or sent
anywhere else.

If you later want a true backend-free email option instead of/alongside
WhatsApp, EmailJS (https://www.emailjs.com) can be dropped into
`components/sections/ContactForm.tsx` without needing a server.

## Design System

Colors, typography, and the diamond signature motif (from the Adisagar logo
mark) are defined in `app/globals.css` under `:root` and `@theme inline`.

| Token | Hex | Use |
|---|---|---|
| `--ink` | `#1C1A17` | Primary text, dark sections |
| `--ivory` | `#FAF6EE` | Page background |
| `--gold` | `#C08829` | Primary accent, CTAs |
| `--wine` | `#4A1420` | Secondary accent (CTA banner) |
| `--olive` | `#6B7654` | Tertiary accent |

Fonts: **Fraunces** (display/headings), **Inter** (body/UI), **IBM Plex
Mono** (labels, data, nutrition facts).

## Deployment

This is a static/SSR-ready Next.js app and deploys directly to Vercel,
Netlify, or any Node hosting:

```bash
vercel deploy
```

No environment variables are required.

## Updating the Google Maps Embed

The map on `/contact` uses a query-based embed
(`components/sections/ContactSection.tsx`) built from the address in
`lib/data.ts` (`site.mapsQuery`). For a pinpoint-accurate embed, replace the
`src` with an exact Google Maps "Embed a map" iframe URL for your location.
