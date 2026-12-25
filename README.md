# JazzHQ · Free Claude Skills Starter Kit

A mobile-first, editorial resource for **All That Jazz · Episode 01**. The page teaches Claude Skills, provides three usable business-workflow examples, a checklist and a genuine downloadable ZIP. All examples are fictional.

## Tech

- Next.js App Router, TypeScript, React; **static export** to `out/`.
- No backend, API routes, accounts, database, analytics, tracking pixels or cookies.
- Site hosted as static files on Vercel or any static hosting platform.
- Locally hosted JazzHQ SVG; Inter is selected when already available locally, otherwise the system sans-serif fallback is used. No third-party font request is made.
- Noindex/nofollow during review, set in `src/app/layout.tsx`. **Only remove when approved for public indexing.**

## Quick start

Requires Node.js 24.x.

```bash
npm ci
npm run typecheck
npm run build
npm run dev
```

Production static output is `out/`; deploy it or use Vercel's Next.js preset with the repository's build command. Because `output: 'export'` is enabled, no server-side runtime is required. Do not run `next start` against a static export: use a static server to inspect `out/`.

## Content maintenance

- Hero, sections, and layout: `src/app/page.tsx`
- Copyable complete starter example snippets, FAQs, checklist: `src/data/content.ts`
- Interactive tabs, clipboard and in-memory checklist: `src/components/Interactive.tsx`
- Branding and responsive styles: `src/app/globals.css`
- Original JazzHQ SVG: `public/assets/jazzhq.svg`
- ZIP and source folders: `public/downloads/`; build from the source files using `python make_assets.py` if needed. The `make_assets.py` generator recreates `src/data/skill-docs.ts` from the downloadable `SKILL.md` files so the copy buttons and ZIP remain aligned.
- The external JazzClub Google form link is centralized in `src/data/content.ts` and uses `target="_blank" rel="noopener noreferrer"`.

## Official sources

- [Claude Code Skills documentation](https://code.claude.com/docs/en/skills): Markdown SKILL.md, name/description YAML frontmatter, file placement, skills vs one-off instructions, supporting references/scripts and usage caveats.
- [Anthropic Skills repository](https://github.com/anthropics/skills): examples and packaging conventions.

Documentation reviewed 2026-12-24. Product availability and upload steps can change; recheck before re-publishing instructions.

## Design provenance

The brand colors, typographic grid, card style and *original* JazzHQ SVG were inspected from the read-only repositories `Sasisampath/Buyer-Guidehttp.github.io` and `sksasikumar0712-cell/JAZZHQ-UPDATE-Chennai`. No reference repositories were changed. The optional prior resources repository and target repo were empty when inspected on 2026-12-24.

## Accessibility and privacy

Semantic headings and landmarks, jump link, native `details` FAQ, copy buttons with labels, accessible tab roles, keyboard-focus outlines, reduced-motion preference and mobile layout. The checklist uses React memory only; refresh resets it. No localStorage/sessionStorage, no analytics, no form inputs or PII collection. ZIP is a static file. JazzClub registration opens the external Google form.

## Pre-launch checklist

1. Confirm JazzHQ logo and the copy tone with brand owner.
2. Verify `npm run typecheck` and `npm run build` pass.
3. Test at 320px, 375px, 768px and 1440px, plus Instagram in-app browser on iOS and Android.
4. Verify each copied SKILL.md, in-memory checklist and ZIP contents.
5. Confirm JazzClub form link and copy still reflect *interest registration*, not membership confirmation.
6. Keep `noindex` until authorized. Commit, push and publicly deploy only with approval.

## Future migration

For richer experiences, add pages inside App Router and build-time generated static content. A future backend / CMS would require removing static export and a privacy review. Consent, analytics and server-side registration are deliberately excluded here.

## Validation notes

See `VALIDATION.md` for the current production-build verification and the historical review limitations. Run `npm ci && npm run typecheck && npm run build` after any dependency or content change.


## Vercel deployment settings

Import this repository at the root after launch approval. Select Other (static site), Node.js 24.x, `npm ci` for install, `npm run build` for build, and `out` for output. The repository uses Next.js only as a static-site generator; selecting the Next.js Vercel preset together with `out` causes Vercel to look for an internal routes manifest in the static export. The `framework: null` override selects the Other preset. The checked-in `vercel.json`, `package-lock.json` and `.nvmrc` record these settings. No environment variables are needed. To inspect the production export locally, serve `out/` with a static server; do not use `next start`. Keep the HTML robots metadata, `robots.txt`, and Vercel `X-Robots-Tag` header until public indexing is approved.

The PostCSS override pins a patched transitive build dependency; review it when upgrading Next.js and re-run the package audit and production build.
