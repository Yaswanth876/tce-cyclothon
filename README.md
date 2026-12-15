# TCE Cyclothon 2027

Thiagarajar College of Engineering’s mobile-first site for the “Pedal Against Drugs” ride in Madurai includes routes, rider kit previews, an event gallery, FAQs and contact details. The gallery lives on the homepage at `/#gallery`.

## Tech stack

Next.js 16.4 App Router with Cache Components, React 19, strict TypeScript and Tailwind CSS 4. Eligible desktops load GSAP, Three.js and WebGL effects on demand. Local mobile checks use Puppeteer Core.

## Local setup

Use Node.js 22.12.0 or newer and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). No application environment variables are required. The first compilation needs network access to download Poppins through Next.js.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run lint` | Check the repository with ESLint. |
| `npm run typecheck` | Check TypeScript without emitting files. |
| `npm run build` | Validate confirmed event data and create the production build. |
| `npm run start` | Serve a completed production build locally. |
| `npm run verify:mobile` | Test four touch viewports against a running server and write screenshots to `mobile-test-shots/`. |

For mobile verification, set `CHROME_PATH` in your shell to the installed Chrome executable. Set `BASE_URL` if the server uses a different address. These settings apply only to the local verifier.

## Deploying to Vercel

1. Import the Git repository in Vercel. Use the repository root and select `main` as the production branch.
2. Confirm the automatically detected Next.js framework preset. Use Node.js 22.x to match CI and leave the output directory at its framework default. The tracked `vercel.json` sets `npm ci` and `npm run build`.
3. Optionally set `NEXT_PUBLIC_SITE_URL` to the public HTTPS origin, such as `https://your-domain.vercel.app`. Otherwise enable Vercel’s [system environment variables](https://vercel.com/docs/environment-variables/system-environment-variables) so the app can use `VERCEL_PROJECT_PRODUCTION_URL`. Without either value, metadata and crawler routes use `http://localhost:3000`. Redeploy after changing the origin.
4. Deploy and inspect the preview before promoting it. GitHub Actions runs installation, lint, typecheck and build on pull requests and pushes to `main`.

## Before launch checklist

- [ ] Confirm the date, flag-off, routes, registration link, contacts and sponsors in `src/data/eventConfig.ts`. Review pending answers in `src/data/faqData.ts`. Replace marked values and remove their TODO markers before setting `isOfficialDetailsConfirmed` to true. Production builds reject remaining official-data markers when that flag is true.
- [ ] Add `public/og-image.png` and check the Open Graph and Twitter image URLs on the production domain.
- [ ] Supply real sponsor logos and update their config paths. Review the unused `/images/kit/ecert.png` reference. The certificate preview uses `public/images/kit/certificate.webp` and `public/certificate.html`.
- [ ] Review the size of `public/images/gallery/tce-cyclothon-slider.jpg`. Use new filenames when replacing images because `/images/` has a one-year immutable cache policy.
- [ ] Run lint, typecheck and a production build. Start the production server and run mobile verification in a second terminal.
- [ ] Check the `/gallery` redirect, custom 404, certificate iframe, robots rules and homepage-only sitemap on the deployed domain.
- [ ] Verify the [Vercel response headers](https://vercel.com/docs/project-configuration/vercel-json#headers) on the deployment. Local Next.js does not apply `vercel.json`. Check that the certificate allows same-origin framing and has no immutable cache rule.

```sh
SITE=https://your-domain.vercel.app
curl -sSI "$SITE/"
curl -sSI "$SITE/images/tce-logo.png"
curl -sSI "$SITE/certificate.html"
```
