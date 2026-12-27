# Prince — Futuristic 3D Developer Portfolio

A responsive dark portfolio built with React, TypeScript, Vite, Three.js, React Three Fiber, Drei and Framer Motion. Includes an intro loader, desktop cursor glow and 3D project-card hover effects.

## Requirements
- Node.js 18.18+ (Node 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Personalize before publishing
Search the project for these placeholders and replace them:
- `Prince` / `PRINCE` — your display name, if needed
- `your.email@example.com` — your real email address (in `src/App.tsx`)
- `https://github.com/` — your GitHub profile URL
- `https://linkedin.com/` — your LinkedIn profile URL
- Project descriptions and skills in `src/App.tsx`
- Project cards open an interactive details panel. Add project-specific demo/repository URLs when available.
- Add a PDF resume and link it from the hero/about section if desired.

## Project structure
```text
futuristic-3d-portfolio/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── README.md
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── styles.css
    └── components/
        ├── Navbar.tsx
        └── Scene.tsx
```

The 3D scene is generated in code, so no external model files are required. The Google Fonts import and Drei environment preset require an internet connection.
