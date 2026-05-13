# AccuTech IT Website

Static website package for Cloudflare Pages deployment.

## Structure

- `index.html` — main marketing homepage
- `services.html`, `about.html`, `contact.html` — public site pages
- `client/index.html` — client portal landing/workspace
- `staff/index.html` — staff portal landing/workspace
- `styles.css` — shared site styles
- `script.js` — navigation, theme, form placeholder behavior
- `_redirects` — Cloudflare Pages redirects for `/client` and `/staff`
- `docs/` — placeholder PDFs to replace with production files
- `assets/` — uploaded logo plus generated favicon/app icons
- `site.webmanifest` and `favicon.ico` — browser/app identity assets

## Recommended deployment model

### Option A — Separate Cloudflare Pages projects

1. `accutech-it-main` → root marketing site
2. `accutech-it-client` → `client.accutech-it.com`
3. `accutech-it-staff` → `staff.accutech-it.com`

This is the cleanest model for SSO policy separation, deployment control, and future application integrations.

### Option B — Single project with redirects

Use one project for the public site and redirect `/client` and `/staff` to the production portal subdomains.

## Forms

All current forms are static placeholders. Connect them to:

- Cloudflare Workers
- Cloudflare Turnstile
- Email/API endpoints
- PSA/ticketing/CRM systems
- Time-entry backend or internal workflow system

## Branding notes

- Public site uses enterprise AccuTech IT brand styling.
- Client portal uses a more muted secure-workspace interface.
- Staff portal keeps the stronger AccuTech IT branded look.
- Client workspace is designed to support authenticated client logo injection after sign-in.

## Before production

Replace all placeholder PDFs, wire up forms, enforce SSO, and validate contact details, DNS, analytics, privacy policy, and page metadata.
