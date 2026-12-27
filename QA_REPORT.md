# QA Report — 2026-12-28

## Automated checks

| Check | Result | Evidence |
|---|---|---|
| TypeScript + Vite production build | PASS | `npm run build` |
| Lint | PASS | `npm run lint`, 0 warnings / 0 errors |
| Production bundle | PASS | ~312 KB JS (103 KB gzip), ~16.4 KB CSS (4.7 KB gzip) |

## Manual browser checks

| Scenario | Result | Notes |
|---|---|---|
| Desktop home, 1440×900 | PASS | Front-facing peacock, hero copy and menu fit in screenshot. |
| Mobile home, 390×844 | PARTIAL | Responsive stack renders; artwork still needs additional scale/spacing refinement. |
| Projects direct hash | PASS | `/#projects` renders the project grid. |
| Project card → project detail | PASS | Card click opens project-specific detail view and updates hash. |
| Menu | PASS | Menu opens and exposes all sections plus recruiter quick view. |
| Side orientation | PASS | Side-profile vector appears; front-view control is available. |
| Music panel | PARTIAL | Panel opens. Actual provider playback was not tested with a real song URL. |
| Keyboard / screen reader | NOT COMPLETE | Hotspots are keyboard activatable; full focus trap, focus restoration and screen-reader audit remain. |
| Back/forward / direct refresh | NOT COMPLETE | Hash-based route support is implemented; full regression matrix remains. |

## Known release blockers

1. User review of all public profile and project content.
2. Final artwork refinement and responsive peacock sizing.
3. Full keyboard focus management and accessibility audit.
4. Test YouTube / Spotify embeds with valid public URLs and provider-specific availability.
5. Link, console, performance, security-header and viewport regression checks.
6. Asset licence and third-party notices review.
7. Separate explicit publication approval before any GitHub write.

## Important scope note

The local prototype is not yet a finished portfolio. A passing build and lint establish code validity, not release readiness.

## Additional interaction QA — 2026-12-28

- Direct deep link `/#projects/ai-meets-aqua` loads the selected project detail.
- Escape from a project detail returns to the Projects grid and updates the hash to `#projects`.
- Section dialog now moves focus to its heading on open, includes a Tab / Shift+Tab focus boundary, and restores prior focus on close.
- Keyboard focus outline is visible on the project detail back control.
- A skip-to-content link is included for keyboard users.
- The full focus-wrap boundary and assistive-technology semantics still require a dedicated accessibility audit.

## Feather interaction QA — 2026-12-28

- Hovering a feather eye highlights its edge and displays the section destination label.
- Clicking the same eye opens the selected section with the zoom origin at that feather's screen position.
- The About overlay rendered correctly after a feather click.
- Keyboard activation remains supported through Enter / Space on feather hotspots.

## Final verification after interaction work

- `npm run build`: PASS.
- `npm run lint`: PASS, zero warnings / errors.
- Production bundle: approximately 313 KB JavaScript (103 KB gzip), 17.6 KB CSS (4.9 KB gzip).
