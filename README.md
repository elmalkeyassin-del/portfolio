# Ahmed Elshawadfy — Portfolio

Holographic 3D portfolio of **Ahmed Emad Mohamed Elshawadfy**, a third-year Computer Science student (Machine Learning track) at the Faculty of Computers and Information, Zagazig University.

## Highlights

- Holographic dark UI with 4 switchable color palettes (Aurora Nebula, Solar Gold, Emerald Mist, Crimson Nebula)
- Interactive **3D orbital crystal map** of projects built with React Three Fiber
- 9 sections: About, Education, Skills, Training, Services, Projects, Achievements, Testimonials, Contact
- Featured project: **AutoValue AI** — Car price prediction with 94.5% XGBoost accuracy

## Tech Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4 + shadcn/ui
- Framer Motion
- React Three Fiber + drei + three.js
- Sonner for toasts

## Local Development

```bash
bun install
bun run dev
```

Open http://localhost:3000

## Production Build

```bash
bun run build
bun run start
```

## Deploy to Vercel

The easiest way to get a clean URL like `ahmed-elshawadfy.vercel.app`:

1. Push this repo to GitHub
2. Go to https://vercel.com and sign in with GitHub
3. Click **Add New Project** → import the GitHub repo
4. Vercel auto-detects Next.js — just click **Deploy**
5. After ~1 minute you get a `*.vercel.app` URL
6. (Optional) Add a custom domain like `ahmedelshawadfy.com` in **Project Settings → Domains**

## Edit Your Data

All content lives in **`src/lib/data/portfolio.ts`** — name, contact info, projects, education, skills, etc. Update the values and redeploy.

## Contact

- Phone / WhatsApp: +20 114 434 3493
- Email, LinkedIn, GitHub: replace the placeholders in `src/lib/data/portfolio.ts`

---

© 2026 Ahmed Elshawadfy. All rights reserved.
