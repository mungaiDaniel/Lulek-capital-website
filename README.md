# Lulek Capital Management — website prototype

React 19 + TypeScript + Vite + Tailwind CSS v4 + Motion (animations) + Lucide icons.
Fonts (self-hosted via Fontsource): **Gloock** (display serif) + **Geist** / **Geist Mono**.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Editing content
All copy (names, numbers, funds, team, testimonials, contacts) is in `src/content.ts` — every value is a placeholder.
Brand colours and fonts are tokens at the top of `src/index.css` (`@theme`).
Image placeholders use the `.placeholder-img` class — replace with `<img>` when photos arrive.
