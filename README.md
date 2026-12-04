# Skymirror Home, Unawatuna

A responsive Next.js villa website using the owner's 11 photographs. Includes a filtered gallery, full-screen photo viewer, local attraction map links, amenities, property disclosures, and date-based stay enquiries.

## Local Development

Requires Node.js 22.13+ and npm. Run from this directory:

```sh
npm install
npm run dev
```

Open http://localhost:3000. On Windows, use `npm.cmd` if PowerShell blocks `npm.ps1`.

```sh
npm run lint
npm test
npm run build
```

## Enable Host Enquiries

Create `.env.local` using `.env.example` as the template. Configure these values locally and in Vercel's environment settings:

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key, kept server-side |
| `ENQUIRY_TO_EMAIL` | The host's inbox |
| `ENQUIRY_FROM_EMAIL` | Sender on a verified Resend domain, e.g. `Skymirror Home <stays@yourdomain.com>` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Optional. Host WhatsApp in international format, e.g. `+94771234567`. Shows a floating chat button with dates prefilled |
| `NEXT_PUBLIC_MAP_URL` | Optional. Exact Google Maps share link (https only), shown as "Get directions to the villa" |

Verify your sending domain in Resend, restart the local server after setting variables, and send a test enquiry. Guest email is used as Reply-To. No guest data is stored in this app; enquiries are delivered to the host via Resend. Without configuration the form reports that no enquiry was sent. Delivery and success states should be tested with your own credentials before launch.

This is an enquiry workflow, not live availability, payment processing, or automatic reservation confirmation. The host confirms dates, quote, check-in times, cancellation terms, and payment details. Capacity is set by `MAX_GUESTS` in `src/lib/enquiry.ts` (currently 25).

## Deploy on Vercel

1. Push your project to a Git provider and import it into Vercel.
2. Set **Root Directory** to `skymirror` if the repository contains the parent photo folder. If you upload this directory alone, leave Root Directory at its default.
3. Use Vercel's detected **Next.js** preset and default build settings.
4. Add the three enquiry environment variables, then deploy.
5. Test a real enquiry, add your domain, and enable Vercel Firewall rate limiting for `POST /api/enquiry` to protect the email endpoint from abuse. The app includes input validation and a honeypot, but these do not replace distributed rate limiting.

## Before Launch

- Confirm the permitted guest capacity, rates, host contact method, and stay terms.
- Add the exact property map pin when available. Current links show the general area and named attractions, not an invented property address.
- Confirm upper-floor access restrictions and CCTV locations with the host. The site discloses unfinished upper floors and designated-area CCTV prominently.
- Optionally set `NEXT_PUBLIC_SITE_URL` to your full production URL, such as `https://yourdomain.com`, for social sharing metadata. Vercel's production domain is used automatically when available.
- Review privacy obligations for collecting guest names, email addresses, travel dates, and messages. The form provides a short disclosure; add any locally required policy before launch.

## Content

- `src/components/villa.tsx`: page content, gallery, FAQs, and enquiry dialog.
- `src/app/site.css`: responsive styling.
- `src/lib/enquiry.ts`: shared validation with dates based on Sri Lanka time.
- `src/app/api/enquiry/route.ts`: server-only email delivery.
- `public/images/villa-1.jpg` through `villa-11.jpg`: converted copies of original owner-supplied AVIF photos. Originals are untouched in the parent directory.

Google Fonts are loaded as an optional external stylesheet with local fallback fonts. Attraction links open Google Maps. No stock photographs, invented reviews, rates, or availability claims are used.
