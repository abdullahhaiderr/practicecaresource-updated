# PracticeCareSource

A Next.js App Router website for PracticeCareSource, providing medical billing and revenue-cycle support information for healthcare practices.

## Development

- Node.js 20.9 or newer
- npm

```bash
npm ci
npm run dev
```

## Verification

```bash
npm run typecheck
npm run build
```

## Contact form email

Contact and review notifications are sent by the server to **info@practicecaresource.com**.

Required server-only variables:

- `RESEND_API_KEY`: Resend API key.
- `CONTACT_FROM_EMAIL`: sender address verified with Resend.

The recipient is fixed in both API routes to `info@practicecaresource.com`. The legacy `CONTACT_TO_EMAIL` variable is documented for clarity but is not read by the API, so a stale environment value cannot redirect submissions.

A successful form response means Resend accepted the email request. Confirm actual inbox delivery with a test submission before announcing production readiness.

## Canonical URL, robots and sitemap

Set `NEXT_PUBLIC_SITE_URL` only after the official production domain, DNS, HTTPS and Vercel domain assignment have been verified. Canonical metadata and the sitemap use this value. Preview deployments are blocked from indexing by the robots route. When the site URL is not configured, the sitemap intentionally returns no URLs rather than publishing preview or placeholder URLs.

## Theme system

The approved site-wide navy, blue and powder-blue palette is controlled by CSS variables in `src/app/globals.css` and Tailwind brand tokens in `tailwind.config.ts`. Keep component colors connected to those shared tokens.

## Main project areas

- `src/app/`: public routes, metadata and API endpoints.
- `src/components/`: shared UI and page components.
- `src/data/`: service and resource content.
- `src/lib/`: site configuration and form schemas.
- `public/`: supplied logo, founder portrait and approved image assets.

## Deployment safety

All implementation work is made directly on `main`. Automatic Vercel Git deployments for `main` are held by `vercel.json` while the site is reviewed. Do not remove the hold or deploy until the owner approves release.
