# Interactive Peacock Portfolio — Implementation Plan

Status: plan approved on 2026-12-28; local implementation is in progress. GitHub publication still requires separate explicit approval of the exact ready change set.
Target repository: https://github.com/c-yogeetha/my-portfolio
Workspace: InstaBox `yogeetha-workstation`, isolated at `/data/home/my-portfolio`.
Deployment target: Cloudflare Pages (static frontend first).

## Product definition

A premium, responsive 2.5D illustrated portfolio built around a large, front-facing blue peacock with a fully spread symmetrical tail. The front view is the default and must match the user's second reference image. The visitor can optionally turn the peacock towards side views. The eyes/pupils follow pointer movement naturally. Warm golden-yellow light illuminates feather borders and shines through the gaps. Feather eyes are individual interactive navigation portals.

The artwork should feel dimensional through layered SVG shapes, gradients, highlights, shadows, subtle parallax and motion—not like a full 3D game scene.

## Experience principles

1. The peacock is large and visually dominant on laptop screens while remaining fully visible and usable.
2. The front-facing view is the default; side-facing views are visitor-controlled.
3. Eye tracking is subtle, smoothed and clamped; it must not jitter or overreact.
4. Feather eyes are keyboard-accessible hotspots with visible focus, labels and useful hit areas.
5. Gold lighting is layered: feather-edge rim light, backlight visible through feather gaps, ambient rays and restrained particles.
6. Conventional navigation, URL-addressable sections, browser Back/Forward, skip-animation and recruiter view are always available.
7. Responsive layouts adapt composition and controls for laptop, tablet and phone; touch devices use tap/drag-friendly interactions rather than hover-only behaviour.
8. Respect prefers-reduced-motion, keyboard navigation, contrast and screen-reader labels.
9. Music is opt-in after user gesture. Start with user-pasted YouTube/Spotify links and/or locally hosted properly licensed tracks; do not add an API-key-dependent catalogue search in MVP.
10. The public portfolio contains no private AI-agent credentials or application data.

## Proposed stack

- React + TypeScript + Vite.
- SVG layered character artwork: separate tail feathers, feather-eye motifs, body, head, pupils and light layers.
- GSAP for sequenced motion and transitions.
- CSS/SVG filters for gradients, golden rim light, shadows, bloom and atmospheric illumination.
- Canvas particles only if SVG/CSS particle performance is insufficient.
- React Router or equivalent URL-backed routing.
- Cloudflare Pages for static delivery; add Workers/D1/R2 only when an actual feature requires them.

Avoid Three.js for the initial build. It is not required for this 2.5D visual direction.

## Interaction model

### Home
- Full spread front-facing peacock, occupying roughly 60–75% of the available hero visual area on desktop, with breathing room for copy and navigation.
- Pupils track cursor; head responds only slightly.
- Ambient gold light pulses subtly.
- Feather hover/focus brightens that feather's gold edge and reveals its category label.

### Optional orientation
- A visible rotate control toggles front / three-quarter / side.
- Side views should use separately authored matching illustration poses or a layered rotation rig. A CSS skew of the front image is only a temporary prototype and is not the final effect.
- Returning to front is always one action.

### Navigation
- Primary sections: About, Projects, Experience, Achievements, Gallery, Contact.
- Feather eyes map to sections; avoid assigning multiple confusing feathers to the same destination in the final information architecture.
- Click zooms into the selected eye, then reveals the section.
- Browser history and direct links work.
- Persistent side/menu navigation remains available.
- Recruiter route/view presents concise introduction, skills, selected projects, education/experience, achievements, resume and contact links.

### Music
- Bottom-right music control opens a compact panel.
- Accept provider links and embed official players; optionally include a curated licensed soundtrack.
- No audio autoplay before a user gesture.
- No downloading, rehosting or scraping copyrighted commercial songs.

## Responsive design

- Large desktop/laptop: near full-height hero; large centered peacock, tail fully visible, concise copy and unobtrusive side navigation.
- Tablet: reduce copy width, scale peacock, keep feather hotspots sufficiently large.
- Mobile: simplified stacked hero, fit the full tail without horizontal scrolling, touch-accessible category list, music control above safe-area inset.
- Provide a lightweight non-parallax fallback for reduced-motion and low-power devices.
- Test at 1440x900, 1366x768, 1024x768, 768x1024, 390x844 and 360x800.

## Delivery phases

### Phase 0 — Foundation and visual prototype (current)
- Create isolated Vite React TypeScript project in InstaBox.
- Establish dark navy / emerald / warm gold palette and initial layered SVG peacock.
- Implement front-facing composition, pointer gaze, gold edge lighting, feather hover/click, menu and optional orientation control.
- Run TypeScript production build and lint.
- Review screenshot and refine proportions and fidelity against both user reference images.

### Phase 1 — Artwork system
- Refine SVG anatomy and feather geometry to match the provided front reference more closely.
- Split artwork into named components/layers.
- Create front, three-quarter and side artwork states; keep tail geometry coherent.
- Add blink, breathing, subtle idle movement and smooth gaze easing.
- Add golden gap-lighting, feather-edge bloom and restrained particle field.
- Document artwork origin and third-party licences.

### Phase 2 — Navigation and content
- Implement URL-backed routes and history handling.
- Implement animated feather-eye zoom transitions.
- Build About, Projects, project detail, Experience, Achievements, Gallery and Contact pages.
- Add persistent menu, breadcrumbs/back affordance and skip-animation control.
- Add recruiter view and downloadable resume placeholder until final resume asset is supplied.

### Phase 3 — Music and optional play
- Implement provider-link music panel and official embeds.
- Add licensed default tracks only if suitable assets and licence proof are available.
- Add one original mini-game only after portfolio navigation is stable.

### Phase 4 — Responsive, accessibility and performance
- Verify keyboard and touch interaction.
- Verify reduced-motion and non-hover fallbacks.
- Optimise SVG paths, images and fonts; avoid oversized model downloads.
- Run responsive checks and performance profiling.
- Confirm no console errors, route refresh failures or keyboard traps.

### Phase 5 — Cloudflare release
- Configure Cloudflare Pages from GitHub after repository publication approval.
- Add build command `npm run build`, output directory `dist`.
- Configure SPA fallback if needed.
- Verify production URLs, caching, asset paths and mobile behaviour.

## Acceptance criteria

- Front view loads by default and remains the unmistakable focal point.
- Cursor movement moves pupils naturally in the correct direction, with smoothing and bounds.
- Every primary feather hotspot has a unique, discoverable purpose, accessible name and keyboard activation.
- Golden illumination is visible along feather borders and between feather layers without washing out the illustration.
- Optional side view is visitor-triggered and returns to front reliably.
- Navigation works by feather, menu, direct URL and browser Back/Forward.
- Recruiter view reaches key career information without requiring 3D exploration.
- Music never starts audibly without user interaction and does not require our own search API key in the MVP.
- Layout passes the listed viewport sizes without horizontal overflow or clipped navigation.
- `npm run build` and `npm run lint` pass.
- Third-party assets have documented licences and required notices.

## Risks and controls

- Artwork fidelity is the largest quality dependency: create/commission original layered vector art based on the references; don't assume a code repository supplies suitable peacock artwork.
- A cursor-following eye effect must be bounded and smoothed to avoid uncanny movement.
- Gold bloom can obscure feather eyes; use separate low-opacity edge and gap layers.
- Mobile cannot rely on hover or precise tiny feather targets; pair artwork hotspots with conventional touch navigation.
- The current InstaBox disk was near capacity (about 1.2 GiB free after scaffold). Keep assets compact and avoid installing heavyweight 3D/desktop packages; do not delete unrelated Sundu data.
- Automated job-search/apply agent is explicitly outside this portfolio MVP and will be a separate, private project.

## Approval and publication gate

The user approved this implementation plan on 2026-12-28. Local development is approved; GitHub publication is NOT yet approved. Until separate explicit approval of the exact ready change set:
- Continue only in the isolated InstaBox workspace.
- Do not push, create a remote branch, create a PR, overwrite repository contents, erase Codespaces, or publish a Cloudflare deployment.
- Reconfirm the GitHub repository state immediately before the first approved write.

## Development progress log — 2026-12-28

### Completed locally
- Custom front-facing SVG peacock with reduced feather crowding (13 outer + 11 inner feather shapes).
- Pointer-following pupils and subtle head motion; blinking / breathing idle states.
- Optional side-profile character and foreshortened fan-tail state.
- Golden edge illumination, ambient rays and sparkles.
- Section overlays, conventional menu, keyboard-operable feather hotspots and recruiter quick view.
- Projects grid now opens individual project detail views with URL hashes.
- Escape closes active project detail, section overlay, menu or music panel.
- Feather hover/focus reveals the destination label and highlights the selected feather; clicking zooms from that eye into the selected section.
- Section dialog now receives focus on open, traps Tab / Shift+Tab and restores prior focus on close; skip-to-content link added.
- Music search flow uses YouTube results without a developer API key and official embeds for pasted YouTube / Spotify URLs.
- Responsive CSS, reduced-motion handling, project card and project detail layouts.
- Added README, QA report, project state and asset/licence notes.

### Verified
- `npm run build` passes.
- `npm run lint` passes with zero warnings/errors.
- Desktop screenshot inspected at 1440×900.
- Mobile screenshot inspected at 390×844.
- Project grid and detail click flow manually inspected in Chromium.
- Menu, side-view toggle and music panel manually opened in Chromium.
- Feather hover tooltip and eye-origin About transition manually inspected.
- Direct project-detail URL and Escape-to-project-grid behaviour manually inspected.

### Still not accepted as release-ready
- Character artwork is still a prototype and needs final refinement against the supplied reference.
- Mobile home peacock scale and vertical spacing need further refinement.
- Screen-reader audit, cross-browser focus restoration, full browser-history regression, provider playback and physical device tests are incomplete.
- Profile/project copy must be reviewed by the user.
- Third-party asset/licence audit and final performance/security checks remain.
- No Git repository or remote branch created. No GitHub push or Cloudflare deployment performed.

