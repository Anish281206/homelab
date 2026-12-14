# Home-LAB

Home-LAB is a multi-page marketing site for turning existing home computers into private-cloud servers. It is built with Next.js App Router and React, with the original responsive design system retained in `css/`.

## Run locally

Requirements: Node.js 20.9 or newer.

```powershell
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Create an optimized production build with `npm run build`, then serve it with `npm start`.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Landing page, service overview, and setup preview |
| `/why-home-lab` | Product explainer, savings calculator, and FAQ |
| `/compatibility` | Interactive local hardware checker |
| `/blog` | Searchable and filterable knowledge base |
| `/blog/upcycle-idle-laptop-media-vault` | Laptop-to-media-server walkthrough |
| `/blog/replace-icloud-google-photos` | Photo-library migration guide |
| `/blog/local-ai-without-api-bills` | Private AI options |
| `/blog/hardware-buying-guide` | Practical hardware requirements |
| `/blog/proxmox-vs-ubuntu` | Platform comparison |
| `/book` | Cal.com booking embed; successful bookings continue to the account portal |
| `/login` | Supabase email/password, phone OTP, and Google sign-in |
| `/dashboard`, `/profile`, `/plans`, `/payment`, `/support` | Protected account portal |

Unknown routes render the custom not-found page.

## Project structure

```text
app/
  _components/        Shared React shell and interactive widgets
  _content/           Page content rendered as React components
  blog/               Article routes
  layout.jsx          Site metadata, shared layout, and global styles
css/                  Shared design system and page styles
public/assets/        Public static assets
```

## Account portal setup

Copy `.env.example` to `.env.local` and configure the provider values. Never expose `SUPABASE_SERVICE_ROLE_KEY`, `RAZORPAY_KEY_SECRET`, or `RAZORPAY_WEBHOOK_SECRET` in client-side code or public environment variables.

1. Apply `supabase/migrations/20260702000000_account_portal.sql` to your Supabase project. It creates user-scoped profile, device, and subscription tables, RLS policies, and a private avatar bucket.
2. Configure Supabase email, SMS/phone OTP, and Google OAuth providers. Add `/auth/callback` to the allowed OAuth and email redirect URLs.
3. Set `NEXT_PUBLIC_CAL_LINK` to the Cal.com username/event slug. The booking embed redirects to `/login?next=/dashboard` after a successful booking.
4. Create the Pro and Team monthly plans in Razorpay using the displayed prices and intended currency, then set their plan IDs. Set `RAZORPAY_SUBSCRIPTION_TOTAL_COUNT` to the approved number of monthly billing cycles (1–120; Razorpay subscriptions have a finite cycle count).
5. Configure a Razorpay webhook at `/api/payments/webhook` for subscription authorization, activation, charge, update, halt, pause, resume, cancellation, and completion events. Set the webhook secret.
6. Optionally set `SUPPORT_PHONE` to a complete international E.164 number to enable click-to-call.

Start locally with `npm run dev`. Complete auth, booking, avatar, subscription, webhook, and plan-change tests using provider test accounts before launch.

## Integration limitations

- Provider credentials and accounts are not included. Live provider flows cannot be tested until valid project configuration is supplied.
- The dashboard and profile display only devices provisioned for the signed-in user in Supabase; completing a Cal.com booking does not automatically create a device.
- Plan changes between paid tiers are scheduled for the end of the current billing cycle. Changing to Basic and changing an already-scheduled request require customer care.
- Razorpay shows only payment methods enabled for the merchant account, currency, and region. Card and supported UPI AutoPay are handled by hosted checkout; subscription QR availability is provider-dependent.
- The support chat is an interactive automated assistant, not a staffed live-agent service. Call support remains unavailable until `SUPPORT_PHONE` is configured.
- The compatibility checker and savings calculator run in the browser and do not send or store user input.

Before launch, confirm pricing and hardware claims; configure providers; and complete the product, security, legal, and deployment work in [LAUNCH_CHECKLIST.md](LAUNCH_CHECKLIST.md). Keep credentials in the deployment platform's secret manager.
