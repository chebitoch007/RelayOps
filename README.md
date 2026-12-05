# RelayOps

**Engineering practical AI automation systems.**

RelayOps is an AI systems engineering company focused on designing and building practical automation for agencies and service businesses. We combine software engineering, systems architecture, AI integration, and workflow automation to help businesses respond to opportunities faster, reduce repetitive work, and improve operational efficiency.

**Live site:** [relayops.site](https://www.relayops.site)

---

## What this repository contains

The public-facing RelayOps website, built with Next.js 16 App Router, React 19, TypeScript and Tailwind CSS 4.

## Technology

| Tool | Purpose |
|---|---|
| Next.js 16 / React 19 | Website framework |
| TypeScript | Application language |
| Tailwind CSS 4 | Styling |
| Vercel | Preview and production deployment |
| Formspree | Contact form delivery |
| Google Analytics | Existing site analytics |
| PostHog | Privacy-conscious web analytics |

## Local development

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Set `NEXT_PUBLIC_POSTHOG_KEY` in `.env.local` to enable PostHog locally. It is a public ingestion key intended for browser use; never put private service credentials in a `NEXT_PUBLIC_*` variable.

PostHog is configured with autocapture disabled. The current setup records pageviews and supported web analytics defaults without automatically capturing form contents or arbitrary clicks. Add explicit, non-sensitive events when instrumenting conversion actions.

## Deployment

Vercel creates preview deployments for working branches and deploys `main` to production. Do not merge changes until their checks and preview review are complete.

## Quality checks

```bash
npm run lint
npm run build
```

## Contact
 
For business enquiries, use the contact form at [relayops.site](https://www.relayops.site).
