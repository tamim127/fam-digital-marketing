# FAM Digital Marketing

A responsive React, TypeScript, and Vite redesign of the FAM Digital Marketing website.

## Source audit and redesign

The live homepage already answers what FAM offers through six service summaries. Its detailed services, portfolio, testimonial, and booking flow provide the material a prospect needs before making an inquiry. The redesign brings three original portfolio clips and the client testimonial into the homepage journey. Service cards link to the matching service details, and each “HIRE US” link opens the contact form with that service preselected.

The brand treatment uses the original lightbulb logo and hero video, large Space Grotesk headings, mint accents drawn from the original logo, and a dark background. Scroll entrances, local card hover motion, and a custom media gallery keep the motion near the content it supports. The hero has a pause control and starts paused when the visitor requests reduced motion. The gallery supports keyboard navigation and Escape.

| Path | Content |
| --- | --- |
| / | Original messaging and video, six service summaries, selected work, about, differentiators, review, inquiry form, booking CTA |
| /about | Original agency story, founder profile, team message, photos and differentiators |
| /services | Six original service descriptions, deliverables, images, hiring links and testimonial |
| /our-portfolio | 17 original Wix-hosted videos, with original thumbnails and playback controls |
| /contact | Original contact details, fields, service and referral options, and location map |
| /book-online | Original consultation description, duration, price and live booking link |
| /service-page/initial-consultation | Original consultation contact details |
| /booking-calendar/initial-consultation | Handoff to the live Wix booking calendar |
| /halloween-mini-sessions | Six original gallery photographs |

Business copy and form labels come from the public Wix pages. The redesign adds navigation and accessibility labels where the new interface needs them. Images are optimized WebP copies of the source assets. The logo, hero video, photographs, and gallery posters are bundled. The larger portfolio videos load on demand from their original Wix CDN URLs.

The Wix sitemap also lists older `copy-of-*` and `backup` pages. This project covers the active navigation, seasonal gallery and consultation routes. The main contact page lists 122 S Kansas Ave and the Wix consultation details list 307 North Kansas Avenue. Both are preserved on their source-equivalent pages. Confirm the appointment address before launch.

## Run locally

Requires Node.js 22.12 or later.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Deploy the generated `dist/` directory to a static host and configure its SPA fallback to serve `index.html` for app routes.

## Lead forms and booking

Copy `.env.example` to `.env` if you need to override the integration defaults. Vite reads these variables at build time. Keep private API credentials on the server.

- Set `VITE_LEAD_ENDPOINT` to a first-party lead receiver. The browser sends a JSON POST containing `firstName`, `lastName`, `email`, `phone`, `message`, `services`, `referral`, `source` and either `subject` or `company`. Return a 2xx status after the submission is accepted. The receiver should validate fields, handle spam protection and deliver the lead to the chosen inbox or CRM. Enable CORS for the frontend origin when it differs from the endpoint origin.
- With no endpoint configured, Submit opens a populated email draft and the form also links to the existing Wix contact page. The draft still needs to be sent by the visitor. No test leads were sent to the client.
- “Book Now” links to the active Wix calendar. If the redesign takes over the current custom domain, set `VITE_LEGACY_SITE_URL` to the Wix site's separate public URL that still serves the original form and calendar, or configure the hosting layer to route the existing booking URLs to Wix.
- The existing Wix Chat and Wix submission backend are service-owned integrations. The React project provides the replacement lead UI and the live-site links. Connect the production receiver before expecting form submissions to arrive directly in the CRM.
