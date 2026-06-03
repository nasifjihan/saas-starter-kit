# SaaS Starter Kit (Next.js App Router)

A modern SaaS starter template built with Next.js App Router, TypeScript, Tailwind CSS v4, and a clean UI kit. Includes a landing page, marketing page, and a starter dashboard (projects, billing, settings).

## Preview

**Home (Landing):** `/`  
**Marketing:** `/marketing`  
**Dashboard:** `/dashboard`

## Hero Image

![Hero](public/next.svg)

Replace `public/next.svg` with a real screenshot/hero when you customize the template.

## Features

- Modern landing page and marketing page
- App Router routing structure (layouts + pages)
- Dashboard shell + sidebar navigation
- Starter pages: Projects, Billing, Settings
- Typed routes enabled for safer navigation
- Strict TypeScript + ESLint configured
- Tailwind CSS v4 styling and design tokens

## Tech Stack

- Next.js `16.x` (App Router)
- React `19.x`
- TypeScript `5.x`
- Tailwind CSS `4.x`
- shadcn-style UI primitives + Radix UI
- lucide-react icons
- ESLint `9.x` + `eslint-config-next`

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open:
- http://localhost:3000

## Scripts

```bash
npm run lint
npm run build
npm run start
npm run typecheck
```

## Folder Structure

```txt
app/
  page.tsx                  # Landing page
  marketing/page.tsx        # Marketing page
  dashboard/
    layout.tsx              # Dashboard layout (sidebar + main)
    page.tsx                # Dashboard overview
    projects/page.tsx       # Projects page
    billing/page.tsx        # Billing page
    settings/page.tsx       # Settings page

components/
  dashboard/Sidebar.tsx     # Dashboard sidebar
  ui/                       # UI primitives (button, card, input, ...)

lib/
  utils.ts                  # className helpers
  constants.ts

public/                     # Static assets
```

## Screenshots / GIFs

- Landing: `http://localhost:3000/`
- Marketing: `http://localhost:3000/marketing`
- Dashboard: `http://localhost:3000/dashboard`

Add screenshots or a short GIF to `public/` and embed them here (recommended filenames: `public/hero.png`, `public/demo.gif`).

## Roadmap

- Authentication (email/password + OAuth) with session management
- Database + ORM integration (users, projects, subscriptions)
- Billing integration (Stripe) + webhooks
- Teams / multi-tenant org support
- Email templates + transactional email provider
- Testing setup (unit + e2e) and CI workflow

## Contributing

Contributions are welcome:

1. Fork the repo
2. Create a feature branch
3. Run `npm run lint`, `npm run typecheck`, and `npm run build`
4. Open a PR with a clear description and screenshots when UI changes

## License

No license file is included yet. If you plan to open-source this template, add a `LICENSE` file (MIT is a common choice for starter kits).  
