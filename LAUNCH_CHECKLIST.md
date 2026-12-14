# Production launch checklist

The Next.js site is a marketing front end with browser-only prototypes. It is not ready to accept customer credentials, booking requests, or payments. Complete the product and provider decisions below before launch.

## Required decisions and integrations

- [ ] Choose the public domain, hosting provider, and production/staging environments.
- [ ] Choose a server-side authentication provider before adding account sign-in. Never treat browser storage as authoritative for sessions, passwords, entitlements, or billing.
- [ ] Decide whether the account-area routes (`/dashboard`, `/profile`, `/plans`, `/payment`, and `/support`) are part of the first launch. Their data is sample content.
- [ ] Choose a payment provider for supported countries and currencies. Use hosted checkout or a tokenized client flow and verify subscriptions through signed server-side webhooks. Do not collect raw card data in this site.
- [ ] Connect booking, newsletter, and callback forms to an owned service. Add server-side validation, abuse protection, consent language, and a privacy policy describing retention and processors.
- [ ] Confirm pricing, plan features, contact details, availability promises, hardware recommendations, and all other customer-facing claims.
- [ ] Publish accurate Terms of Service, Privacy Policy, refund/cancellation policy, and support contact details for the operating jurisdiction.
- [ ] Add the production canonical domain, Open Graph image, sitemap, and robots directives once the domain is known.
- [ ] Configure HTTPS, security headers (including CSP, HSTS, frame protections, and content-type protections), caching, and error monitoring at the selected host.
- [ ] Run `npm run build`, then complete route, accessibility, responsive, and browser checks on staging. Verify authentication, checkout, subscription cancellation, email delivery, and failure states with provider test accounts.

## Current implementation limits

- `/login` explains that authentication is unavailable and does not accept credentials.
- Checkout is disabled and has no payment fields or methods.
- Booking and newsletter forms show local preview states only and send no data.
- The support chat is scripted; callback and phone support are unavailable.
- Dashboard, profile, and plans show sample data. The profile-photo preview is local to the current page and is not uploaded.
- The compatibility checker and savings calculator run in the browser and do not send or store user input.

Do not remove the sign-in, checkout, booking, or newsletter demo warnings until the corresponding real providers are connected and verified in staging.
