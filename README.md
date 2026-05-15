# webling-nextjs

Portfolio website for **Okonkwo Chijioke Peter** — Information Technology Specialist based in Port Harcourt, Nigeria.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: CSS Modules + Tailwind CSS
- **Fonts**: DM Serif Display, DM Sans, Fira Code (Google Fonts)
- **Deployment**: Vercel

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment to Vercel

### Option 1 — Vercel CLI
```bash
npm i -g vercel
vercel
```

### Option 2 — GitHub Integration
1. Push this repository to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your repository
4. Vercel auto-detects Next.js — click **Deploy**

## Project Structure

```
webling-nextjs/
├── app/
│   ├── data.ts          # All CV data
│   ├── globals.css      # Global styles & animations
│   ├── layout.tsx       # Root layout + SEO metadata
│   └── page.tsx         # Main page
├── components/
│   ├── Navbar.tsx       # Sticky navigation
│   ├── Hero.tsx         # Landing hero section
│   ├── About.tsx        # About + marquee ticker
│   ├── Experience.tsx   # Career timeline
│   ├── Skills.tsx       # Skills bars + courses
│   ├── Education.tsx    # Education cards
│   ├── Volunteer.tsx    # Volunteer work grid
│   └── Contact.tsx      # Contact section
└── public/              # Static assets
```

## Customisation

All content is centralised in `app/data.ts` — edit that file to update any text, experience, or skills.
