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
All copy (services, stats, team, partners, contacts) is in `src/content.ts`. Company facts come from `docs/CLIENT_BRIEF.md`, the single source of truth; items marked PLACEHOLDER still need client confirmation.
Brand colours and fonts are tokens at the top of `src/index.css` (`@theme`).
Image placeholders use the `.placeholder-img` class — replace with `<img>` when photos arrive.

## Contact form (Formspree)

The enquiry form posts to Formspree through `submitLead()` in `src/lib/leads.ts`. Create a form at formspree.io, then set `VITE_FORMSPREE_ID` (the part after `/f/`) in `.env.local` and in the Vercel project settings, and redeploy. **Until it is set nothing is delivered**: the form still shows the success state (and logs in dev). See `.env.example`.
