# Maison Ember

Maison Ember is a fictional contemporary fine-dining restaurant inspired by Mumbai. This portfolio demonstration pairs a six-page restaurant site with an interactive dinner menu, image gallery, and simulated reservations and enquiries. The restaurant, location, chef concept, and menu are fictional. Form interactions stay in the browser. They create no bookings and send or store no personal information.

## Explore the site

| Route | What it shows |
| --- | --- |
| `/` | Introduction, signature dishes, and dinner service |
| `/menu/` | Seasonal menu, dietary labels, and category filters |
| `/about/` | Restaurant concept and fictional chef story |
| `/gallery/` | Original concept imagery in a keyboard-accessible gallery |
| `/reservations/` | Local simulation with Mumbai date and time validation |
| `/contact/` | Fictional location and local enquiry demonstrations |

## Run locally

Use Node.js 24 LTS and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To verify the production export:

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm run test:e2e
```

Playwright serves the production export locally and checks routes, assets, interaction flows, accessibility, and responsive layouts. Run `npm start` to browse the root-domain export at http://localhost:3100/.

## Static hosting

Next.js exports the site to `out/`. Build with an empty or unset `NEXT_PUBLIC_BASE_PATH` for a domain root. Use the same base path for the build and its local preview or tests when mounting beneath a subpath.

```sh
NEXT_PUBLIC_BASE_PATH=/maison-ember-public npm run build
NEXT_PUBLIC_BASE_PATH=/maison-ember-public npm run test:e2e
```

For a local subpath preview, run `NEXT_PUBLIC_BASE_PATH=/maison-ember-public npm start` and open http://localhost:3100/maison-ember-public/. The proposed GitHub Pages project URL is https://kartheek06hue.github.io/maison-ember-public/. The [Pages workflow](.github/workflows/pages.yml) is manual and restricted to `main`. It reads the configured Pages base path and runs validation before uploading the static export. Publication requires separate owner approval and Pages settings.

## Asset credits

The concept imagery was created for this demonstration. Fonts and third-party dependencies retain their respective license terms and notices. The original project code remains copyright protected. [Asset credits and notices](ASSET_CREDITS.md)
