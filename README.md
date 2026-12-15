# tannerwj.com

Tanner Johnson’s personal site. Astro 7 builds static files in `dist/` for Cloudflare. The production branch is `master`.

## Local development

Use Node.js 22.23.4 or later in the 22.x series, or Node.js 24.8.0 or newer.

- `npm ci` installs dependencies and enables the pre-commit hook.
- `npm run dev` starts the development server at http://localhost:4321.
- `npm run build` builds the static site.
- `npm run check` builds the site and runs the HTTP tests locally. The pre-commit hook runs the same check.

## Content

- Edit `src/data/site.ts` for site metadata and navigation.
- Edit `src/data/projects.ts` for the project directory and `/llms.txt`. The ordered `selection` list pairs each featured project with its homepage artwork.
- Edit `src/data/links.ts` for referrals and social profiles. Each referral has a share page at `/s/<slug>` that opens its row on `/links`.

Run `npm run projects:review` with GitHub CLI and the project-scoped Cloudflare CLI signed in to compare the catalog against public GitHub repositories, Pages projects and Workers. The report stays local and may include private services or aliases. Verify each destination before adding it to the catalog.

The beta uses the separate Cloudflare Pages project `tannerwj-beta` on its `redesign` deployment branch. Run `npm run build:beta` to generate `dist-beta/` with beta share URLs and a site-wide `noindex, nofollow` header. The standard `dist/` build remains indexable.

To refresh share images, run `npx playwright install chromium --only-shell` once, then `node scripts/generate-og.mjs`. You can also set `CHROME_PATH` to an existing Chromium executable. Commit the updated images in `public/` with the content changes.

## Browser tests

With Chromium listening on `127.0.0.1:9222`, run `npm run test:e2e -- --target chromium`. Tests default to the live site. Set `E2E_BASE_URL` to test a local server instead.
