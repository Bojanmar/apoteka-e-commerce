This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Production env vars

Core ecommerce settings:

```bash
DELIVERY_PRICE=390
ORDER_DELIVERY_DAYS="1-3 radna dana"
PAYSPOT_ENABLED=false
```

Payspot UPC test integration:

```bash
PAYSPOT_ENV=test
PAYSPOT_COMPANY_ID=<provided-by-payspot>
PAYSPOT_SECRET_KEY=<submit-hash-secret>
PAYSPOT_CALLBACK_SECRET=<callback-hash-secret>
PAYSPOT_TERMINAL_ID=<provided-by-payspot-if-required>
NEXT_PUBLIC_SITE_URL=https://apoteka-e-commerce.vercel.app
```

Test callback URL:

```text
https://apoteka-e-commerce.vercel.app/api/payspot/callback
```

Keep `PAYSPOT_ENABLED=false` until the Payspot credentials are configured, the latest
`supabase/schema.sql` migration is applied, and the callback flow is verified.

Merchant details shown in the terms and payment confirmation:

```bash
MERCHANT_LEGAL_NAME="Apotekarska ustanova Kalitea Plus"
MERCHANT_ADDRESS="Kosut Lajosa 14a, Nova Crnja"
MERCHANT_ACTIVITY_CODE=4773
MERCHANT_REGISTRATION_NUMBER=26002460
MERCHANT_PIB=115592494
MERCHANT_PHONE="+381 23 815 105"
MERCHANT_EMAIL=apotekaronline@gmail.com
```

Order email settings:

```bash
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=apotekaronline@gmail.com
SMTP_PASS=<google-app-password-or-domain-mail-password>
SMTP_FROM="Apoteka Kalitea <apotekaronline@gmail.com>"
PHARMACY_ORDER_EMAIL=apotekaronline@gmail.com
```

Card payment stays disabled until Payspot credentials are added and the full test flow is approved.

## Phabis batch sync

Phabis sync runs in cursor-based batches so each cron/manual request can finish within serverless limits:

```bash
PHABIS_CRON_BATCH_SIZE=5000
PHABIS_MANUAL_BATCH_SIZE=5000
```

If unset, cron and manual admin sync default to 5000 scanned Phabis rows per request. The cursor is stored in `phabis_sync_state`, and the next run continues from the saved offset. Older `PHABIS_CRON_SYNC_LIMIT` and `PHABIS_MANUAL_SYNC_LIMIT` env vars are still accepted as fallbacks.
