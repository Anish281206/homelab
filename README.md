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
| `/book` | Demo request preview |
| `/login` | Authentication status notice |
| `/dashboard`, `/profile`, `/plans`, `/payment`, `/support` | Account-area prototype pages |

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

## Prototype limitations

The account area is sample-data UI, not production authentication or billing. Sign-in, checkout, booking, and newsletter forms do not send or store submissions. Support chat is scripted. Do not enter real passwords or payment details or use these flows to accept real payments.

Before launch, connect trusted server-side identity, booking, payment, and email providers; confirm pricing and hardware claims; and complete the product, security, legal, and deployment work in [LAUNCH_CHECKLIST.md](LAUNCH_CHECKLIST.md). Keep credentials in the deployment platform's secret manager.
