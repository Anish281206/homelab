# Production launch checklist

The Next.js site includes server-verified Supabase authentication, Razorpay subscription endpoints, and a Cal.com booking embed. It is not ready for live use until providers are configured and all flows are tested in staging.

## Required decisions and integrations

- [ ] Choose the public domain, hosting provider, and production/staging environments.
- [ ] Configure Supabase email/password, phone OTP, Google OAuth, allowed callback URLs, and apply `supabase/migrations/20260702000000_account_portal.sql`.
- [ ] Configure Razorpay test-mode plans with the displayed prices/currency, choose the subscription cycle count, set server-only keys, and enable the required subscription webhooks.
- [ ] Configure the Cal.com event and set `NEXT_PUBLIC_CAL_LINK`; verify the success redirect with an authenticated and unauthenticated user.
- [ ] Connect newsletter and any callback forms to an owned service. Add server-side validation, abuse protection, consent language, and a privacy policy describing retention and processors.
- [ ] Confirm pricing, plan features, contact details, availability promises, hardware recommendations, and all other customer-facing claims.
- [ ] Publish accurate Terms of Service, Privacy Policy, refund/cancellation policy, and support contact details for the operating jurisdiction.
- [ ] Add the production canonical domain, Open Graph image, sitemap, and robots directives once the domain is known.
- [ ] Configure HTTPS, security headers (including CSP, HSTS, frame protections, and content-type protections), caching, and error monitoring at the selected host.
- [ ] Run `npm run build`, then complete route, accessibility, responsive, and browser checks on staging. Verify email/password, phone OTP, Google OAuth, profile photo upload, checkout, webhook signature failures, scheduled plan changes, and failure states with provider test accounts.

## Current implementation limits

- Provider-based auth, booking, and payment require correctly configured credentials; none are included in the repository.
- Dashboard, profile, devices, and subscriptions use user-scoped Supabase data. Devices still need to be provisioned by an authorized backend/operator.
- The support chat is an automated assistant, not a staffed live-agent service; call support remains disabled until a complete number is configured.
- Paid-plan changes are scheduled at the end of the current cycle. Changes to Basic and cancellation of an existing scheduled change require customer care.
- The compatibility checker and savings calculator run in the browser and do not send or store user input.

Do not advertise provider integrations as live until the corresponding accounts are configured and verified in staging.
