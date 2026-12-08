# Shalom Home Cleaning Services

The official website for **Shalom Home Cleaning Services**. It is a colourful single-page site that presents the business's cleaning services, a photo gallery and customer reviews, and lets visitors send a booking request, call or message on WhatsApp.

## Sections

- **Hero**: headline, call-to-action buttons and key stats over a photo of a sparkling living room
- **About**: who Shalom is and what sets it apart
- **Services**: eight service cards (home deep cleaning, kitchen, bathroom, sofa & carpet, office, windows, floor polishing, pest control)
- **Why Choose Us**: four reasons to book
- **Gallery**: photo grid with a full-screen lightbox
- **Reviews**: customer testimonials
- **Contact & Booking**: contact details plus a booking form handled by Netlify Forms
- Floating call and WhatsApp buttons on every screen

## Tech

- [TanStack Start](https://tanstack.com/start) + React 19
- Tailwind CSS v4. Brand colours from the logo (blue, orange, green) are defined in `src/styles.css`
- Netlify Forms for booking requests (submissions appear in the Netlify dashboard under **Forms → booking**)
- Netlify Image CDN to serve optimised WebP versions of the photos in `public/img/`

## Run locally

```bash
pnpm install
netlify dev   # or: pnpm dev
```

Form submissions only work on a deployed Netlify site.

## Editing content

All text, the phone number, services, stats, gallery items and testimonials are in `src/data/site.ts`.
The testimonials and stats are sample content. Replace them with real reviews and figures.
