# Ahmad Ali | Full-Stack Web Developer

**Live portfolio: [ahmedbutt53.github.io/personal-portfolio](https://ahmedbutt53.github.io/personal-portfolio/)**

[![Portfolio preview](public/og-image.jpg)](https://ahmedbutt53.github.io/personal-portfolio/)

My personal portfolio: experience, projects, skills and contact details, all taken from my CV.
Built with Next.js, TypeScript, Tailwind CSS and Motion, and exported as a fast static site.

## What's inside

| Section | Content |
| --- | --- |
| **Hero** | Introduction, current role, CV download and contact links |
| **About** | Summary, education (BS Computer Science, COMSATS University Islamabad) and core strengths |
| **What I do** | Full-stack web, AI integration, workflow automation and cross-platform mobile |
| **Tech stack** | 35+ technologies grouped by languages, front-end, back-end, databases, mobile, AI & automation and tools |
| **Experience** | NoteWander, Revotic AI, DevelopersHub Corporation and SyntecxHub |
| **Projects** | AutoFix (final year project), Attendance Management System, Meal Recommendation System, Clinic Appointment System and Blood Donation Mobile App, each with a "View details" write-up |
| **Contact** | Email, WhatsApp, phone, GitHub and a message form that sends straight to the inbox |

## Highlights

- Animated, responsive design: scroll reveals, a typewriter headline, spotlight cards, a timeline that fills as you scroll and animated project mock-ups
- A "View details" write-up for every project: overview, key features, how it works and the tech stack layer by layer
- Contact form that delivers messages to the inbox, plus a "Send on WhatsApp" button
- Works on phones, tablets and desktops, with no horizontal scrolling at any size
- Accessible: keyboard navigation, a skip link, visible focus rings, screen-reader text, and reduced motion for visitors who ask for it
- Content stays visible even with JavaScript turned off
- SEO ready: page metadata, structured data (schema.org `Person`) and a social preview image for LinkedIn, WhatsApp and X
- Static export, so it can be hosted for free on GitHub Pages or Vercel

## Tech stack

[Next.js 16](https://nextjs.org) (App Router, static export) · [React 19](https://react.dev) · TypeScript ·
[Tailwind CSS 4](https://tailwindcss.com) · [Motion](https://motion.dev) · [Lucide](https://lucide.dev) and
[Simple Icons](https://simpleicons.org) via `react-icons` · ESLint

## Run it locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the static site into `out/` (for Vercel or any host at the domain root) |
| `npm run build:pages` | Build for GitHub Pages, served under `/personal-portfolio/` |
| `npm run preview` | Serve the built `out/` folder locally |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run the TypeScript compiler |

## Updating the content

All text lives in one file, so the CV and the site stay in sync:

- **`lib/data.ts`**: profile, summary, education, skills, experience and projects, including each project's `details` (the "View details" write-up). Wrap words in `**double asterisks**` to make them bold.
- **`lib/tech.ts`** and **`lib/tech-icons.ts`**: the name, brand colour and logo of each technology.
- **`public/Ahmad_Ali_CV.pdf`**: the CV that the download buttons serve. Replace it with the same file name.
- **`public/images/`**: profile photos and the AutoFix logo.
- **`public/og-image.jpg`**: the 1200×630 preview shown when the link is shared.

## Deployment

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which checks the code,
builds the site for GitHub Pages and publishes it to the `gh-pages` branch.

One-time setup: **Settings → Pages → Build and deployment → Source: Deploy from a branch → `gh-pages` / `(root)`**.

To host on Vercel instead, import the repository at [vercel.com/new](https://vercel.com/new). The default Next.js
settings work as they are, and the site is served from the domain root.

## Contact

- Email: [buttahmeddd51@gmail.com](mailto:buttahmeddd51@gmail.com)
- GitHub: [github.com/ahmedbutt53](https://github.com/ahmedbutt53)
- Location: Rawalpindi, Pakistan
