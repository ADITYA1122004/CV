# Software Engineer Portfolio

A dark-studio Software Engineer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Customize Your Content

All personal information, bio, projects, experience, engineering notes, principles, workstation specs, and social links live in one file:

- [`src/data/portfolio.ts`](src/data/portfolio.ts)

Update `SITE_CONFIG`, `PROJECTS`, `CAPABILITIES`, `EXPERIENCE`, `ENGINEERING_NOTES`, `PRINCIPLES`, and `SETUP_SPECS` to make the site yours.

## Connect the Contact Form

The contact form in `src/components/ContactSection.tsx` includes client-side validation and a confirmation state in demo mode. To deliver emails in production, wire `handleSubmit` to a Next.js route handler (`/api/contact`) backed by Resend, Postmark, or Formspree.

## Routes

- `/` — Home (hero, live local clock, selected work, capabilities, experience, notes, contact)
- `/work` — Searchable & filterable project archive with grid/list toggle
- `/work/[slug]` — Individual case study pages with architecture notes & prev/next navigation
- `/about` — Story, engineering principles, full experience, and daily stack
- `/notes` & `/notes/[slug]` — Engineering writing index & reader
- `⌘K` / `Ctrl+K` — Global quick-jump command palette

## Production Build

```bash
npm run typecheck
npm run build
npm start
```
