# Deployment

The game is a folder of static files. It needs no server code, database or secrets.
The repo is set up for Cloudflare Workers static assets. The owner hosts it at https://design-system-game.bkads.in.

| File              | Does                                                                              |
| ----------------- | --------------------------------------------------------------------------------- |
| `wrangler.jsonc`  | Uploads `dist`, and answers addresses such as `/level/3` with `index.html`        |
| `public/_headers` | Security and caching headers. Copied into `dist`, read by Cloudflare, not visible |

## Before a release

- Open every external link once: they are in `REAL_SYSTEMS` in `src/app/config.ts`, in the Handbook and in the README.
- Run `pnpm check` and `pnpm test:e2e`.

## Set the public address

Link previews and the sitemap need the full address of the site. It is set in one place. To change it, or to host your own copy:

1. Set `SITE_URL` in `src/app/config.ts`, for example `"https://play.example.com"`. No slash at the end.
2. Run `pnpm exec vitest run src/app/siteFiles.test.ts -u`. It rewrites the address in `index.html`, `public/robots.txt` and `public/sitemap.xml`.
3. Commit all four files.

The normal test run fails if they don't match. Until the address is set, `sitemap.xml` holds paths only and `robots.txt` doesn't mention it, and most apps won't show the preview image.

## Publish from your computer

```sh
pnpm install
pnpm build
pnpm dlx wrangler@4 login     # opens the browser, once
pnpm dlx wrangler@4 deploy
```

The first deploy creates a Worker named `design-system-game` and prints its `workers.dev` address.
To try the real headers and routing first, without an account, run `pnpm build` and then `pnpm dlx wrangler@4 dev`.

## Publish from GitHub

In the Cloudflare dashboard, create a Worker from this repository, with:

- Build command: `pnpm build`
- Deploy command: `pnpm dlx wrangler@4 deploy`
- Node version: 26, from `.nvmrc`

Every push to `main` then goes live, so keep the CI checks required on `main`.

## Domain

Add the domain to the Worker under its domain settings in Cloudflare, then set the public address as above.
Once the site has run on HTTPS for a while, turn on HSTS in Cloudflare. It isn't in `_headers`, because browsers remember it and it is hard to take back.

## Headers

**Content Security Policy.** Everything comes from the site itself, and scripts can never be inline. That is why the theme script is a file, `public/theme-init.js`.
`style-src-elem` allows inline `<style>` elements, because the Radix components add one to stop the page from scrolling behind a modal. Its contents depend on the scrollbar width, so a fixed hash doesn't work.
`src/app/noEval.ts` stops Zod from testing for `eval`, which the policy would report as an error.

**Caching.** Files in `/assets` are kept for an hour. They have a hash in their name, but a missing file is answered with `index.html`, so a longer time could leave a broken file in someone's browser after a new version or a rollback. The rest is checked on every visit, so a new version shows at the next page load.

Another host works too, if it serves `index.html` for unknown paths and sends the same headers.

## Cloudflare settings to check

Cloudflare can add things to a site that the game doesn't want:

- **Web Analytics:** turn off the automatic setup for this site. It adds a script from `static.cloudflareinsights.com`. The README promises no analytics. The Content Security Policy blocks the script, but every page then logs an error in the console.
- **Managed robots.txt:** it adds rules above the ones in `public/robots.txt`. Make sure that search engines stay allowed.

## After a deploy

1. Open `/`, `/level/1` and `/handbook` directly by address.
2. Open the browser console. It should be empty.
3. Paste the address into a chat app and check the preview.
4. Run Lighthouse for mobile on `/`. The targets are in section 17 of `SPEC.md`.

To go back to the previous version, run `pnpm dlx wrangler@4 rollback`.

## The preview image

`public/og.png` is a picture of `src/app/og-image.html`. After changing that file, or the game's name, make it again:

```sh
pnpm exec playwright screenshot --viewport-size=1200,630 "file://$PWD/src/app/og-image.html" public/og.png
```
