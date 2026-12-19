# MARCLINK TECHNOLOGIES

The public website for MARCLINK TECHNOLOGIES — cell, laptop and TV repairs in Mossel Bay, Western Cape.

- Production (Vercel): [https://marclink-technologies-gold.vercel.app/](https://marclink-technologies-gold.vercel.app/)
- Marketing site: [https://www.marclinktechnologies.co.za/](https://www.marclinktechnologies.co.za/)

This branch restored the repository to match the newer `.co.za` build, which had moved ahead of `main`.

## Pages


| Route          | What it does                                                                    |
| -------------- | ------------------------------------------------------------------------------- |
| `/`            | Home page: hero, services, service options, about, directors, contact form      |
| `/shop`        | LCD Shop — 120 replacement screens with search, brand filter and sort           |
| `/cart`        | Cart, quantity editing and order request (emailed to the shop)                  |
| `/repair-form` | Printable repair job card with ticket number, device checklist and photo upload |


A floating "Chat with our AI assistant!" widget sits on every page.

## Tech stack

- Next.js 15 (App Router) + React 19
- Tailwind CSS v4 with shadcn/ui components
- Resend for transactional email
- Deployed on Vercel; `netlify.toml` is also present if you ever move back to Netlify/Afrihost

## Getting started

```bash
pnpm install
pnpm dev
```

The site runs at [http://localhost:3000](http://localhost:3000).

## Environment variables

Copy `.env.example` to `.env.local` and fill in the values. None of these are required to browse the
site — only to receive form or order emails.


| Variable            | Purpose                                                              |
| ------------------- | -------------------------------------------------------------------- |
| `RESEND_API_KEY`    | Resend API key used by the order route                               |
| `RESEND_FROM_EMAIL` | Verified sender, e.g. `orders@marclinktechnologies.co.za`            |
| `ADMIN_EMAIL`       | Where contact and repair form submissions are sent                   |
| `ORDER_EMAIL`       | Where LCD shop order requests are sent (falls back to `ADMIN_EMAIL`) |


If `RESEND_API_KEY` is missing, `/api/order` returns a friendly message asking the customer to phone
079 664 4820 instead of failing silently.

On Vercel, add these under Project → Settings → Environment Variables, then redeploy.

## How to update content

- **LCD prices and stock** — edit `lib/products.ts`. Each line is `["Model name", price]` grouped by brand.
Prices are re-validated on the server in `app/api/order/route.ts`, so the browser can never change them.
The shop grid, search, filters and cart all read from this one file.
- **Chat assistant answers** — edit the `intents` array in `components/chat-widget.tsx`. The first matching
pattern wins, and `fallback` is used otherwise. The widget is deliberately offline and keyword based, so it
never invents a price.
- **Business details** — phone, address and hours appear in `components/header.tsx` and `components/footer.tsx`.

## Known follow-ups

- The home page contact block still shows placeholder details (+27 82 123 4567, Mon-Fri 8AM-6PM) while the
header and footer show 079 664 4820 and Mon-Sat 8AM-8PM. Worth unifying.
- `app/api/send-email/route.ts` still has a Resend API key and admin email address committed in source.
Because this repository is public, that key should be rotated at [https://resend.com/api-keys](https://resend.com/api-keys) and moved to
the `RESEND_API_KEY` environment variable. It was intentionally left working here so the live site's email
does not break before the environment variable is set.
- The chat widget is keyword based, not a live AI model. Swap the `answerFor` logic for a real endpoint when
you are ready.