# Vercel deployment correction — 25 December 2026

The Vercel deployment of commit `992b8dd` compiled, type-checked, generated and exported all pages successfully, but failed during packaging with `NEXT_NO_ROUTES_MANIFEST`. The Next.js framework preset expected `out/routes-manifest.json`, a server-build manifest that is not part of a static export. Set `framework: null` (Other) in `vercel.json`, retaining the successful build command and `out` directory. The website code, locked dependencies, downloads, and review indexing restrictions are unchanged. A fresh Vercel deployment is required to validate the corrected packaging.

---

# Production build validation — 25 December 2026

**Status: PASS (local production export). No deployment initiated.**

This supersedes the environment-limited build statements in the historical review below.

## Reproducible build
- Node.js 24.24.0, npm 11.21.3, Next.js 15.5.31, PostCSS 8.5.35.
- A clean `npm ci` from the checked-in lockfile succeeded; `npm run typecheck` passed; `NEXT_TELEMETRY_DISABLED=1 npm run build` exited 0.
- Next.js compiled without build/compiler warnings and generated the static homepage and 404 into `out/`. First Load JS reported by Next: 112 kB.
- `npm audit --omit=dev` reported 0 known vulnerabilities at verification time. The patched PostCSS override addresses the prior transitive audit findings.
- Vercel settings: Other (static-site) preset, Node 24.x, `npm ci`, `npm run build`, output `out`. No environment variables required.

## Actual compiled-export browser smoke test
- Served the real `out/` directory by local HTTP (no preview HTML substituted) and exercised it using headless Chromium.
- 320, 390, 768 and 1440px: no horizontal page overflow; headings, local logos and internal anchor targets present.
- Download links returned the exact static PDF/ZIP bytes and browser download completed; external JazzClub registration links use a new tab and noopener.
- All three template tabs and copyable SKILL.md contents, seven-item checklist completion and reset, and refresh clearing in-memory checklist state.
- No JS page errors, HTTP errors, third-party network requests, cookies or local/session storage entries during the test.
- HTML meta robots remains noindex/nofollow; disallow-all robots.txt and Vercel X-Robots-Tag configuration retained.

## Remaining pre-publication checks
- Vercel-hosted build itself has not been run; no project was deployed. Import the verified revision only after launch approval.
- Device-specific Instagram in-app, iOS Safari, Android and full screen-reader testing have not been performed. Validate the external registration form independently without submitting personal information.
- Keep the indexing restrictions during review. Existing screenshots belong to the original review previews, not the production-export browser smoke test.

---

# Historical review record (before production verification)

# Validation record · 24 December 2026

**Scope:** Uncommitted local build for review. No GitHub references were modified. No push, commit or public deployment performed.

## Checks completed

- Four independently validated SKILL.md folders (Business Research, Meeting Summary, Weekly Reporting and blank starter).
- ZIP archive exists and includes all four folders, `README.md` and `QUALITY-CHECKLIST.md`.
- Site template explorer reads identical `SKILL.md` data generated from the downloadable files.
- Original JazzHQ SVG copied from the primary read-only GitHub design reference.
- Design tokens aligned to the supplied JazzHQ palette.
- Noindex/nofollow metadata and disallow-all `robots.txt` configured for review.
- Source files parsed by the TypeScript compiler without syntax diagnostics.
- A static HTML rendering of the site was produced from source TSX and used for offline desktop/mobile layout previews.
- All JazzClub links target the external Google registration form; no form is embedded.
- Interactive checklist uses React state only, with no persistent storage.
- No analytics, tracking scripts, cookies, third-party scripts, backend routes or database added.

## Environment-limited checks

- `npm install` blocked by `EAI_AGAIN` (package-registry DNS unavailable). Consequently a genuine Next.js production build and typecheck were **not** completed.
- Managed Chromium blocks local preview URLs with `ERR_BLOCKED_BY_ADMINISTRATOR`. No browser-based interaction or responsive screenshots were verified. The included PNGs are **offline layout previews**, not browser screenshots.

## Required before approval to deploy

```bash
npm install
npm run typecheck
npm run build
```

Then load `out/` in a regular browser; inspect 320px, 375px, 768px and 1440px; test clipboard fallback in Instagram in-app browser; open every download and JazzClub link; check keyboard and screen-reader navigation.

## Documentation verified

- https://code.claude.com/docs/en/skills
- https://github.com/anthropics/skills

Do not remove noindex or merge/deploy until the brand owner approves the review.
