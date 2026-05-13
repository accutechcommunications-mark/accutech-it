# Cloudflare Access Notes

## Recommended architecture

Use three projects/domains:

- Public site: `www.accutech-it.com`
- Client portal: `client.accutech-it.com`
- Staff portal: `staff.accutech-it.com`

Create separate Access applications for the two portal domains so policies can differ by user type. Cloudflare Access applies policies to applications and supports multiple include/exclude/require rules. [web:32]

## Identity provider choice

Microsoft Entra ID is a strong default if your users or clients already authenticate with Microsoft 365. Cloudflare documents Entra ID integration using Application ID, Directory ID, and Client Secret, and Microsoft documents the Cloudflare integration workflow from the Entra side. [web:35][web:43]

## Entra callback

When registering the Cloudflare application in Entra ID, use the Cloudflare Access callback URL format:
`https://<your-team-name>.cloudflareaccess.com/cdn-cgi/access/callback`. [web:35]

## Conditional access

If you want stronger controls for staff, Cloudflare can work with Entra Conditional Access authentication contexts so you can require compliant devices or stronger sign-in conditions for specific applications. [web:38]

## Custom domains and redirects

Cloudflare Pages supports custom domains on Pages projects, and Cloudflare recommends Bulk Redirects when redirecting a `*.pages.dev` hostname to your production custom domain. [web:29][web:37]

## Suggested policy model

### Client portal
- Include: approved client users or allowed email domains
- Require: MFA
- Optional: country restrictions, managed device checks for higher-security clients

### Staff portal
- Include: internal AccuTech IT staff group
- Require: MFA, managed device or device posture, and optional Entra auth context
- Session duration: shorter than client portal

## Authenticated client branding

After authentication, the client portal can render a client-specific workspace banner with:
- client logo
- organization name
- support contact details
- client-specific PDF/download set

The current static prototype visually supports this pattern, but a real implementation should pull branding from a secure configuration source or backend after the user identity is established.
