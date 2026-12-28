# Portfolio Project State

Last updated: 2026-12-28
Status: Active local implementation. Core visual and interaction prototype is running and manually tested; not yet release-ready. GitHub publication remains explicitly gated.

## Product requirements confirmed by the user
- Repository target: https://github.com/c-yogeetha/my-portfolio
- Work in the existing InstaBox machine in isolated directory `/data/home/my-portfolio`.
- Never erase Codespaces or unrelated machine directories.
- Default artwork must be front-facing and match the user's second reference image. Side-facing view is optional and visitor-controlled.
- Visual language is illustrated 2.5D, not a fully 3D scene.
- Pupils track the pointer; head response is subtle.
- Large fan tail, golden-yellow illumination on feather edges and through gaps.
- Feather eyes are navigation hotspots; clicking should zoom from the selected eye into a section.
- Responsive laptop/tablet/mobile layouts, keyboard/touch support and conventional navigation.
- A concise recruiter view must be available without exploring the animation.
- Music should avoid developer API keys and use official embeds / properly licensed assets.
- Cloudflare Pages is the intended deployment target.
- The autonomous job-search/resume/application agent is separate from this public portfolio MVP.

## Approval boundaries
- User approved the implementation plan on 2026-12-28 and authorized continued local development.
- User explicitly said to push to GitHub only when implementation is ready AND after a separate explicit publication approval.
- No GitHub push, remote branch, PR, repository overwrite, Codespaces erasure or Cloudflare deployment has been performed or is authorized yet.
- Recheck remote repository contents immediately before any future approved write.
- Do not delete unrelated data.

## Environment
- InstaBox machine: `yogeetha-workstation`, ID `m_agrh64t2kq3xa553sp6cmnfjxm`.
- Workspace: `/data/home/my-portfolio`.
- Node 22.23.5, npm 10.9.9, Git 2.47.3.
- Disk pressure is critical: about 94% used, roughly 1.1 GiB free. Avoid large dependencies and do not delete unrelated user data.
- Vite dev server job: `job-my68rphj`, normally on port 5173. Confirm log if it is not responding.

## Current implementation
- React 19 + TypeScript + Vite 8.
- GSAP for pointer gaze and entrance animation.
- `src/App.tsx`:
  - Custom SVG peacock artwork, front-facing by default.
  - 13 outer feather hotspots and 11 inner feather layers.
  - Cursor-following pupils, subtle head response, blinking and breathing idle states.
  - Feather hover/focus tooltip displays the destination section; selected feather glows.
  - Feather click and Enter/Space activation open a section from the selected eye's screen position.
  - Optional separate side-profile character and foreshortened fan-tail; visitor can restore front view.
  - About, Projects, individual project detail, Experience, Achievements, Gallery and Contact.
  - Project detail routes use `#projects/<slug>`.
  - Recruiter quick view with concise professional summary and links.
  - Conventional navigation menu and Escape-key close handling.
  - Section dialog moves focus to its heading, traps Tab / Shift+Tab within the dialog and restores previous focus on close.
  - Skip-to-content link.
  - Music panel: typed title opens YouTube search in a new tab; pasted YouTube/Spotify URLs use official embed players.
- `src/App.css`: dark navy / emerald / gold palette, feather-edge illumination, ambient rays, sparkles, hover/focus, side pose, project layouts, responsive breakpoints and reduced-motion handling.
- `src/index.css`: typography, base reset and Google Fonts import (DM Sans + Playfair Display).
- `index.html`: title, description, theme colour and Open Graph metadata.
- `public/favicon.svg`: original peacock-inspired favicon.
- `README.md`, `IMPLEMENTATION_PLAN.md`, `PROJECT_STATE.md`, `QA_REPORT.md`, `ASSET_CREDITS.md` maintained.
- Artwork is hand-authored SVG in this project, not a downloaded stock peacock or copied third-party model.

## Functional decisions and constraints
- Music search has no developer API key. The title opens YouTube search; the visitor chooses a result and pastes its URL to play it through the official embed. Spotify and YouTube playback are provider-controlled official embeds.
- Browser autoplay is not reliable or permitted without a user gesture. No audio should start unexpectedly on page load. A default soundtrack is not yet implemented.
- The website does not download or rehost commercial songs. User-selected songs remain subject to provider terms and copyright.
- No game has been added yet. Any later mini-game should be original code/art or use an explicit permissive licence and notices.
- The public portfolio contains no AI agent credentials, job application data or private automation controls.

## Verification completed on 2026-12-28
- `npm run build`: passed (TypeScript + Vite).
- `npm run lint`: passed, 0 warnings and 0 errors.
- Latest bundle approx 313 KB JS (103 KB gzip) and 17.6 KB CSS (4.9 KB gzip).
- Manual browser inspection at desktop 1440x900 and mobile 390x844 using headless Chromium screenshots.
- Verified menu open, side-view toggle, music panel open, Projects direct hash, project card click to detail, mobile one-column project cards, feather hover tooltip and feather-click zoom to About.
- Direct URL `/#projects/ai-meets-aqua` was manually loaded and displayed the correct project detail; Escape returned to `#projects`.
- Focus placement and basic Tab / Shift+Tab navigation were manually checked.
- No visual regression suite, screen-reader audit, cross-browser test or physical-device test has been completed.
- Local directory is not a Git repository yet; no remote write has been made.

## Known limitations / remaining release work
1. Artwork is a custom illustration prototype, not yet final production-quality artwork exactly matching the supplied reference. Improve feather shape, body anatomy, shading, face details and gold lighting.
2. Side pose is a separate vector character with a foreshortened tail; a smooth three-quarter rotation sequence is not implemented.
3. Feather-to-section mapping is currently repeated/provisional. Finalize a coherent mapping and labels, while retaining the conventional menu.
4. Project content is starter copy. User must review project summaries, statuses, stack, experience, achievements and CGPA before public release. Add verified repo/demo links and real screenshots only.
5. Recruiter view needs final résumé PDF/link, verified contact email and role-targeted wording.
6. Complete a screen-reader audit and verify focus restoration from SVG hotspots on major browsers.
7. Test real YouTube/Spotify URLs and provider availability; do not claim arbitrary typed titles auto-resolve to playable media.
8. Add optional original mini-game only after core portfolio is stable.
9. Test at 1440x900, 1366x768, 1024x768, 768x1024, 390x844 and 360x800; verify no horizontal overflow and that the peacock remains large without clipping.
10. Check external font loading fallback, performance, security headers, link targets and console errors.
11. Add third-party licence notices and confirm all assets are original or permissively licensed.
12. Prepare exact local diff / files list, then ask for separate explicit GitHub publication approval.
13. After publication approval only, recheck GitHub repository state and push. Cloudflare deployment requires its own explicit approval.

## Continuity protocol
Read this file before every new project work session. Update it after substantive decisions, code changes, tests, blockers and handoffs. The Portfolio Project Steward plugin stores the same state, but does not automatically ingest every conversation.

## Publication update — 2026-12-28
- User explicitly authorized GitHub push and Cloudflare deployment.
- Git repository initialized in this workspace and pushed successfully to https://github.com/c-yogeetha/my-portfolio, branch main.
- Initial published commit: 1fce0ff — Build interactive peacock portfolio prototype.
- GitHub repository description updated to identify the project and state Cloudflare deployment pending.
- Wrangler 4.177.0 is available through npx.
- Cloudflare Wrangler is not authenticated on this InstaBox machine. wrangler whoami reports unauthenticated; no Cloudflare API token is configured in machine secrets.
- Attempted Wrangler OAuth login through the machine Chromium browser; Cloudflare login challenge returned: There was a problem with verification. Please reload and try again. Therefore no Pages project was created and no deployment was made.
- Required next step: user must complete Cloudflare authentication or provide a securely configured Cloudflare API token through InstaBox Secrets/dashboard (do not ask them to paste a high-value token into chat). Then create Pages project my-portfolio, deploy dist, verify the live URL, add that exact URL to README and GitHub repository description, and push the follow-up documentation commit.
- GitHub publication is complete; Cloudflare deployment and live URL remain blocked only on Cloudflare account authorization.

## Cloudflare deployment completed — 2026-12-28
- User confirmed Cloudflare sign-in was complete.
- Used the existing InstaBox desktop browser and authenticated Cloudflare dashboard, not TinyFish or Wrangler API-token auth.
- Cloudflare account: Default account; account ID `142cc301af91735e1266aa17bd00ab96`.
- Created legacy Cloudflare Pages project `my-portfolio` from GitHub repository `c-yogeetha/my-portfolio`, branch `main`.
- Build configuration: React (Vite), build command `npm run build`, output directory `dist`.
- Cloudflare Pages assigned production hostname: https://my-portfolio-bvi.pages.dev
- Cloudflare dashboard confirmed: Success! Your project is deployed to Region: Earth.
- Verified public URL with curl: HTTP/2 200; expected HTML title and app bundle/CSS assets are served.
- Updated README with live production URL and connected-main deployment behaviour; updated old release-status text.
- Next: commit and push README + project state; update GitHub repository description with the live URL; verify final GitHub metadata.
- Wrangler CLI remains unauthenticated, but it is not needed for this Git-connected Pages deployment.

## External safety warning investigation — 2026-12-28
- Investigated https://my-portfolio-bvi.pages.dev after friend saw a "potentially risky website" warning.
- Live site responds HTTP 200; TLS cert CN matches host, Let's Encrypt valid 2026-12-27 to 2027-03-27.
- Reviewed app source: no auto redirect, automatic download, login/credential capture form, eval, document.write, service worker, fetch/XHR or unknown off-domain script. Third-party references are Google Fonts and visitor-triggered official YouTube/Spotify search/embed only.
- npm audit reports zero vulnerabilities.
- Google Safe Browsing Transparency Report returns "No available data" (not a clean certification and not a flagged report).
- VirusTotal domain view: 0/92 vendors flag host as malicious; analysis timestamp approximately 8 hours before review.
- VirusTotal exact-URL lookup: item not found (no exact-URL record submitted/indexed).
- urlscan.io search returns zero existing scans.
- Search of exact hostname returned no indexed threat report.
- Likely cause is generic shared pages.dev hostname / local ISP or link-scanner reputation controls. Public research documents phishing abuse of Cloudflare Pages subdomains; this is ecosystem context, not proof this specific host is flagged.
- The Cloudflare account Domains view has no configured domains ("No data available"), so no existing custom domain can be attached from this account.
- No application code change was made because the checks found no harmful behaviour to remediate. Do not use cosmetic metadata/CSP changes as a false claim of fixing a reputation warning.
- Best durable mitigation: attach a user-owned custom domain to the existing Pages project and share that branded host. New domains still need reputation history and cannot guarantee all filters will trust them.
- Need user's existing domain or explicit approval for domain purchase; a domain purchase has cost. Also need friend's warning screenshot or exact browser / messaging app / ISP to file the correct vendor-specific review or allowlist request.
- Do not claim warning is resolved until a custom-domain URL is deployed and checked on the affected provider/network.
- Detailed findings saved in QA_REPORT.md under "Website warning / reputation investigation".

## Site hardening follow-up — 2026-12-28
- Re-audited app source and built bundle after owner disputed generic pages.dev explanation.
- No malicious behaviour found. App only loads Google Fonts; YouTube/Spotify are visitor-provided and constrained to official embed hosts; YouTube search opens only on explicit visitor submit; GitHub/LinkedIn are ordinary links.
- Chromium test on InstaBox loads the expected portfolio directly with no warning/interstitial.
- Added public/_headers security policies (CSP, X-Frame-Options, nosniff, referrer policy, Permissions-Policy, HSTS), public/robots.txt, public/sitemap.xml, public/.well-known/security.txt and enhanced page identity/canonical/OG/noscript metadata.
- npm run build succeeds; full npm audit --audit-level=high returns 0 vulnerabilities.
- This hardens the site but cannot be represented as confirmed resolution of the friend's specific warning. Need screenshot + exact browser/app/network to isolate the warning provider.
- Detailed follow-up in QA_REPORT.md.

## Deployment connection correction — 2026-12-28
- Cloudflare Pages Deployments UI explicitly warns: 'This project is disconnected from your Git account. This may cause deployments to fail.'
- Latest production deployment is still commit 62e4e13 (roughly 9h old), while GitHub main is e54bdb9. GitHub push did not deploy.
- Settings UI still lists Git repo c-yogeetha/my-portfolio and Automatic deployments Enabled, but connection warning remains. Reauthorization required.
- Current hardening commit e54bdb9 is in GitHub only, not live. Do not represent CSP/security headers, noscript or robots files as deployed.
- Did not authorize Wrangler's 28-scope OAuth request because it includes unrelated account/billing/secrets permissions. No Cloudflare token was created.
- The old production source commit 62e4e13 was inspected and matches the current portfolio code; no malicious source changes found. Git disconnection is a confirmed deployment defect, not proven cause of the friend's warning.
- To complete deployment, reauthorize Cloudflare's GitHub app connection through the Cloudflare project Manage flow or use a narrowly scoped Cloudflare Pages Edit API token. Then confirm deployment source commit e54bdb9 and verify response headers/assets.
- To diagnose the external warning, still require the exact warning screenshot/text and affected browser/app/network. Site loads normally in InstaBox Chromium; external scans show no detection.
