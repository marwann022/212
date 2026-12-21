# 212°F Franchise Egypt

Code-first redesign of the official 212°F Franchise Egypt website: a premium, responsive B2B experience built around the brand's “extra degree” idea.

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS
- GSAP + `@gsap/react`
- Lucide icons

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Contact form

The home and Contact Us forms send enquiries to `info@212franchise.com` through Resend. Copy `.env.example` to `.env.local` for local development, then set `RESEND_API_KEY` and `RESEND_FROM_EMAIL`. The sender domain must be verified in Resend. Set the same variables in the Vercel preview environment before testing delivery there. `FORM_INBOX` can override the recipient. Without these settings, the form gives a clear delivery error and points visitors to the direct email address.

## Design direction

Official navy `#253C5F`, red `#D0252A`, charcoal `#282828`, and Helvetica-led typography. Motion is purposeful, accessible, and disabled when reduced motion is requested.

## Campaign videos

See [VIDEO_WORKFLOW.md](VIDEO_WORKFLOW.md) for the cinematic reference-first workflow and asset prompt templates. The current mystery teaser reference pack is in [MYSTERY_CINEMATIC_BRIEF.md](MYSTERY_CINEMATIC_BRIEF.md).

## Campaign posters

See [POSTER_DESIGN_SYSTEM.md](POSTER_DESIGN_SYSTEM.md) for the bold editorial direction and the current 212°F poster study.
