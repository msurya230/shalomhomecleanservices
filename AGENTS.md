# AGENTS.md: Shalom Home Cleaning Services

A single-page marketing site for a home cleaning business, built with TanStack Start (React 19) and Tailwind CSS v4 and deployed on Netlify.

## Architecture

- `src/routes/__root.tsx`: HTML shell, meta tags, favicon (the logo via the Image CDN) and Google Fonts (Poppins and Baloo 2).
- `src/routes/index.tsx`: renders `MarketingPage`. It is the only content route.
- `src/components/MarketingPage.tsx`: every page section (Header, Hero, About, Services, WhyUs, Gallery with lightbox, Reviews, Contact, Footer, FloatingButtons) plus the `useReveal` scroll-animation hook.
- `src/components/EnquiryForm.tsx`: the booking form. It POSTs URL-encoded data to `/__forms.html`.
- `src/data/site.ts`: **single source of all content** (phone, hours, services, stats, gallery, testimonials, property types) and the `img()` helper that builds Netlify Image CDN URLs.
- `public/__forms.html`: static registration for the Netlify form `booking`. Its fields must match `EnquiryForm.tsx` exactly (name, phone, service, property, date, message, bot-field).
- `public/img/`: the logo (`logo.jpeg`, supplied by the owner) and AI-generated cleaning photos.

## Conventions

- Brand colours are Tailwind theme tokens in `src/styles.css`: `brand-blue`, `brand-blue-dark`, `brand-orange`, `brand-orange-light`, `brand-yellow` (light yellow, used by the back-to-top button), `brand-green`, `brand-ink` and `brand-cream`. Shared classes are `.btn-primary`, `.btn-outline`, `.badge`, `.section-title` and `.splash`.
- Always reference images through `img(file, width)`. Never link the full-resolution PNGs directly.
- Elements with `data-reveal` fade in on scroll. The class is added only after hydration, so SSR content is never hidden.
- Respect `prefers-reduced-motion` for any new animation.

## Notes

- Netlify form detection has been enabled for the site. The form POSTs to the static file, not `/`, because the SSR catch-all handles `/`.
- Testimonials and stats are sample placeholders until the owner provides real ones. No street address or email is shown because none was provided.
