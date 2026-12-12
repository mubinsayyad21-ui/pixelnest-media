# PixelNest Media — Agency OS

A responsive agency workspace for managing clients, tracking a simple sales pipeline, drafting social captions, and organising content.

## Current features
- Overview dashboard with client counts, active monthly value, and pipeline value
- Client CRM with add, search, filter, and delete
- Lead pipeline stages: Lead, Proposal, Active
- Social caption starter generator with platform and tone selectors
- Save and manage content drafts
- Responsive layout designed for desktop and mobile
- Local browser storage for demo data

## Run locally
Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Deploy
Import this GitHub repository into Vercel. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.

## Important limitations
This first release is a front-end MVP. Data is stored in the current browser on the current device; it is not yet synchronised across devices or users. The caption generator uses a local starter template and is not connected to an AI model. Instagram publishing, Meta insights, WhatsApp messaging, authentication, billing, and a server database are not connected yet. Do not enter sensitive customer information until authentication and secure server-side storage are implemented.

## Roadmap
1. Secure login and database-backed multi-device storage
2. AI provider integration with server-side secrets
3. WhatsApp Business integration and lead capture
4. Meta-approved Instagram publishing and analytics
5. Invoices, subscriptions, and agency reporting
