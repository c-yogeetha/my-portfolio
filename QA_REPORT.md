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

# Website warning / reputation investigation — 2026-12-28

## Site checked
- URL: https://my-portfolio-bvi.pages.dev
- Hosting: Cloudflare Pages, project my-portfolio, production branch main.
- Site response: HTTP 200; TLS certificate CN matches my-portfolio-bvi.pages.dev, issued by Let's Encrypt, valid 2026-12-27 through 2027-03-27.
- The site loads its own built JavaScript and CSS. No off-site redirect, automatic download, credential form or unsolicited pop-up was found.
- The only external resources in the app source are Google Fonts and visitor-triggered YouTube search / official YouTube and Spotify embeds.
- Production dependency audit: npm audit reports 0 vulnerabilities.

## Reputation checks
- Google Safe Browsing Transparency Report for the host: "No available data". This is not a positive clean certification and is not a flagged status.
- VirusTotal domain report, opened in public UI: 0/92 security vendors flagged my-portfolio-bvi.pages.dev as malicious. Last analysis shown as approximately 8 hours before inspection.
- VirusTotal report for the exact full URL: "Item not found" (no exact URL report had been submitted/indexed).
- urlscan.io public search for domain: 0 existing scan results.
- Exact-domain web search returned no indexed threat report.

## Likely explanation
No evidence currently indicates the portfolio code or served assets are malicious. The most likely cause is the reputation of the shared Cloudflare Pages hostname / reputation of a newly created pages.dev subdomain, or a network/ISP/messaging-app-specific URL filter. Public security research documents that attackers have abused Cloudflare Pages *.pages.dev for phishing, which can cause some providers to treat this shared developer-hosting namespace cautiously. See:
- Fortra, "Cloudflare Pages and Workers Domains Abused for Phishing" (2024-12-02): https://www.fortra.com/blog/cloudflare-pages-workers-domains-increasingly-abused-for-phishing
- Malwarebytes, "How phishers hide banking scams behind free Cloudflare Pages" (2025-12-08): https://www.malwarebytes.com/blog/news/2025/12/how-phishers-hide-banking-scams-behind-free-cloudflare-pages
This does not prove that this individual hostname is listed or that this is the exact filter responsible for the friend's warning.

## Remediation and limitation
- Do not change app JavaScript or remove portfolio features: the checks did not identify malicious code to fix.
- The Cloudflare account Domains dashboard currently has no domain zones/registrations listed.
- Best durable mitigation: serve the same Pages project through a custom domain owned by the user (e.g. a personal domain) and share that domain as the canonical link. This removes the shared pages.dev hostname from the visitor-facing URL, although a new custom domain can still need reputation history and is not a guaranteed whitelist.
- No domain was bought or attached because no owned domain is present in the Cloudflare account and domain purchase has a cost.
- A vendor/network-specific allowlist or false-positive appeal can only be targeted once the exact warning page/vendor is identified.
- Required next input to finish remediation: either an existing domain the user controls, or approval to purchase a suitable domain; plus the friend's warning screenshot or the name of the app/ISP showing it. Do not claim the warning has been fixed until the replacement URL is live and tested on the affected network.

## Current conclusion
Site contents and dependency checks are clean in the checks performed. Google Safe Browsing has no available status data; VirusTotal shows 0/92 detections for the domain; URLScan has no indexed scan. The warning is therefore not demonstrated to be caused by malware in the portfolio. It remains an external trust/reputation-filter issue, most likely exacerbated by use of the generic pages.dev hostname.

## Follow-up hardening pass — 2026-12-28
The owner challenged the earlier broad attribution to the shared pages.dev namespace. Re-audited the exact source and production bundle rather than treating the hosting namespace as a proven cause.
- Inspected complete application source and built bundle. The bundle is the expected React 19 + GSAP application; no obfuscation, credential collection, cookies, storage, beaconing, arbitrary network API calls, redirect, auto-download, service worker or unknown script host found.
- The only app-initiated remote endpoints are Google Fonts, user-entered YouTube/Spotify embeds constrained by provider URL patterns, and a user-clicked YouTube search. External social links are GitHub and LinkedIn.
- Inspected the site in an actual Chromium browser through InstaBox: it rendered the expected portfolio directly, with no Cloudflare phishing interstitial, browser warning or redirect in that environment.
- Full npm audit --audit-level=high: 0 vulnerabilities.
- Added Cloudflare Pages _headers with CSP, frame denial, nosniff, strict referrer policy, restrictive Permissions-Policy and HSTS.
- Added robots.txt, sitemap.xml, .well-known/security.txt, author/robots/canonical/Open Graph metadata, and a meaningful noscript description for scanners that do not execute the SPA.
- Production build succeeds. These are genuine security/identity hardening improvements; they do not by themselves remove a vendor reputation block.
- Still cannot establish which warning the friend's device showed because no screenshot, exact wording, app/browser or network/provider was supplied. Google Safe Browsing currently returns 'No available data'; VirusTotal domain report 0/92; URLScan has no indexed scan. The site itself loads without warning in our Chromium test.
- Do not claim the friend's warning is fixed until tested on the same browser/app/network or a vendor-specific block is identified and cleared.

## Critical deployment correction — 2026-12-28
- Cloudflare Pages Deployments dashboard displayed a yellow banner: 'This project is disconnected from your Git account. This may cause deployments to fail.'
- Production deployment still points to commit 62e4e13 from roughly 9 hours earlier. The GitHub branch now contains e54bdb9. Thus the previous claim that a push to main would automatically deploy is not currently true.
- Cloudflare Settings still displays c-yogeetha/my-portfolio as the configured Git repository and automatic deployments Enabled, but the account-level Git connection warning is present. Treat the integration as disconnected until it is reauthorized and a new deployment is visible.
- Verified the deployed commit's source tree against current source: no unexpected source changes or malicious code were found in commit 62e4e13; it is the same portfolio app. This makes the Git disconnection a deployment/release failure, not proven cause of the friend's warning.
- Current source hardening commit e54bdb9 is pushed to GitHub but NOT deployed to production. Production continues to serve the prior deployment. Do not claim the security headers, crawler metadata or noscript fallback are live yet.
- Wrangler OAuth consent requested 28 broad permissions including Billing Write and Secrets Store Write. It was not authorized; no broad CLI OAuth grant was approved.
- The friend's exact warning remains unidentified. Need the screenshot / exact warning text and which browser/app/network produced it. Site loads normally in InstaBox Chromium, and public reputation checks did not show a detection.
