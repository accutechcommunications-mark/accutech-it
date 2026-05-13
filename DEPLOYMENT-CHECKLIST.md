# Deployment Checklist

## DNS and domains

- [ ] Confirm primary public domain and canonical host (`accutech-it.com` or `www.accutech-it.com`)
- [ ] Create DNS records for `client.accutech-it.com`
- [ ] Create DNS records for `staff.accutech-it.com`
- [ ] Decide whether `www` redirects to apex or vice versa
- [ ] Add custom domains in Cloudflare Pages projects [web:29]
- [ ] Redirect `*.pages.dev` URLs to custom domains with Bulk Redirects [web:37][web:42]

## Cloudflare Pages

- [ ] Create Pages project for public site
- [ ] Create Pages project for client portal
- [ ] Create Pages project for staff portal
- [ ] Verify build output and root directories
- [ ] Test `_redirects` behavior for `/client` and `/staff`

## Cloudflare Access / SSO

- [ ] Create Access applications for `client.accutech-it.com` and `staff.accutech-it.com` [web:32]
- [ ] Choose identity provider: Microsoft Entra ID, Google Workspace, or Okta
- [ ] Restrict client portal by client-specific groups or email domains
- [ ] Restrict staff portal by internal group membership
- [ ] Configure session duration, MFA, and device posture if required
- [ ] Test login flow and callback URLs

## Microsoft Entra ID option

- [ ] Register Cloudflare app in Entra ID [web:35][web:43]
- [ ] Add callback URL: `https://<team-name>.cloudflareaccess.com/cdn-cgi/access/callback` [web:35]
- [ ] Add required delegated permissions and grant admin consent [web:35]
- [ ] Create client secret and copy Application ID, Directory ID, and secret into Cloudflare Zero Trust [web:35][web:43]
- [ ] Optionally enable Conditional Access / auth context sync [web:38]

## Portal behavior

- [ ] Inject authenticated client logo/name into client portal header after login
- [ ] Replace placeholder PDFs with approved content
- [ ] Connect help-ticket form to ticketing workflow
- [ ] Connect time-entry form to billing/PSA workflow
- [ ] Add file storage policy for uploads

## Security and compliance

- [ ] Add Cloudflare Turnstile to public forms
- [ ] Review privacy policy and terms
- [ ] Validate retention rules for uploaded files and time-entry data
- [ ] Confirm audit logging needs for portals

## SEO and analytics

- [ ] Install Cloudflare Web Analytics or GA4
- [ ] Verify title tags, descriptions, and social meta tags
- [ ] Submit sitemap to search engines if needed
- [ ] Add favicon and manifest validation across browsers
