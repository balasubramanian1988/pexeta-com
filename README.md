# pexeta.com

Global site for Pexeta: Amazon account management and advertising for sellers on Amazon US, UK, EU, UAE and Noon, and Amazon Global Selling for Indian exporters. Prices in USD.

Next.js (App Router) + Tailwind. Copied from the pexeta.in codebase (pexeta-website repo) in December 2026, without the blog, white papers, quick-commerce and Sell Your Brand sections.

## Setup

- `npm install`, then `npm run dev`.
- Environment variables: see `.env.example` (Supabase for leads; Resend and Google Chat for alerts).
- Analytics: add the pexeta.com GA4 and Clarity IDs in `src/app/analytics.tsx`.
