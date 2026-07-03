# Sakshi Shetty — Portfolio

A personal portfolio website built with React, Vite, Tailwind CSS, and Framer Motion. Content is sourced directly from Sakshi Shetty's resume — no placeholder or fabricated data.

## Tech Stack

- React 18 + Vite
- Tailwind CSS (custom design tokens, dark mode via class strategy)
- Framer Motion (page-load, scroll-reveal, and hover animations)
- lucide-react (icons)

## Getting Started

```bash
npm install
npm run dev
```

The dev server will start at `http://localhost:5173`.

## Build

```bash
npm run build
```

Output is generated in the `dist/` folder. To preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
├── public/
│   ├── favicon.svg
│   └── Sakshi_Shetty_Resume.pdf   # downloadable resume
├── src/
│   ├── components/                # section + UI components
│   ├── data/portfolioData.js      # single source of truth for content
│   ├── hooks/                     # theme + active-section hooks
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

## Editing Content

All resume-derived content (projects, skills, experience, education, certifications, contact info) lives in a single file: `src/data/portfolioData.js`. Update it there and every section that references it will update automatically.

## Deployment

### Netlify

1. Push this project to a GitHub repository.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy — no additional configuration is required.

Alternatively, drag-and-drop the `dist/` folder (after running `npm run build`) into the Netlify dashboard for an instant static deploy.

### Vercel

1. Push this project to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Framework preset: **Vite** (auto-detected).
4. Build command: `npm run build`, Output directory: `dist`.
5. Deploy — no additional configuration is required.

## Notes

- Dark/light mode preference is saved to `localStorage` and respects the system preference on first visit.
- Smooth scrolling and scroll-reveal animations respect `prefers-reduced-motion`.
- The resume PDF served for download lives at `public/Sakshi_Shetty_Resume.pdf` — replace this file to update the downloadable resume.
