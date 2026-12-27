# Yogeetha C. — Interactive Peacock Portfolio

A responsive React + TypeScript portfolio built around an original, hand-authored 2.5D peacock illustration.

## Run locally

```bash
npm install
npm run dev
```

## Verify the project

```bash
npm run build
npm run lint
```

## Current experience

- Front-facing peacock by default, with optional side-profile view.
- Pointer-following pupils and subtle head response.
- Feather-eye navigation hotspots with keyboard activation.
- Golden feather-edge light, ambient rays, idle breathing and blinking.
- About, Projects, individual project detail, Experience, Achievements, Gallery and Contact.
- Conventional navigation menu and concise recruiter quick view.
- Responsive layouts, visible focus styles and reduced-motion support.
- Music panel with YouTube title search (no developer API key) and official YouTube / Spotify embeds from pasted links.

## Music behaviour

A typed song title opens YouTube search. The visitor selects the desired result and pastes its URL into the panel to play it through the official embed. This intentionally avoids a developer API key and does not scrape or download music. Browsers restrict audible autoplay, so playback must follow a visitor gesture.

## Technology

- React 19, TypeScript, Vite 8
- GSAP for motion
- SVG and CSS for the illustrated character and lighting
- Cloudflare Pages is the planned hosting target

## Release status

Local prototype only. GitHub publication and Cloudflare deployment have not been approved or performed. Do not treat the starter project content as final until reviewed.

See:
- [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md)
- [PROJECT_STATE.md](./PROJECT_STATE.md)
- [QA_REPORT.md](./QA_REPORT.md)
- [ASSET_CREDITS.md](./ASSET_CREDITS.md)
