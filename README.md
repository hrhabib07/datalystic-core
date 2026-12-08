# Datalystic Core

**Live site:** [https://datalystic-core.vercel.app/](https://datalystic-core.vercel.app/)

Open that link to browse the public website. The planned domain is [datalysticcore.org](https://datalysticcore.org). This repository is the static frontend. There is no backend and no real member login.

Datalystic Core is an independent, interdisciplinary community centred on Data Science. The working tagline is **Where Data Meets Disciplines**. Data Science is the common ground, not the boundary.

## Run

```bash
npm install
npm run dev
```

Open the URL printed in the terminal.

```bash
npm run build
npm run preview
```

`npm run build` type-checks the project and writes the static site to `dist/`.

## Deploy

The build is a static export.

- **Netlify:** `netlify.toml` already sets the build command to `npm run build` and the publish folder to `dist`.
- **Vercel:** the live site is [https://datalystic-core.vercel.app/](https://datalystic-core.vercel.app/). The Astro preset is set in `vercel.json`. The future domain in `astro.config.mjs` is `https://datalysticcore.org`.

## Edit content

Structured facts live in `src/content/`:

- `site.ts` — name, tagline, and the form endpoints
- `pages.ts` — titles and descriptions for every route
- `teams.ts` — the eight Working Teams and their planning sizes
- `programmes.ts` — programme status and the published point values

Page layout is the approved design, stored as HTML in `src/generated/`. Do not invent people, counts, emails, or social handles. If something is unknown, the page keeps the dashed TBA treatment.

To refresh the generated HTML from the design folder, run:

```bash
node scripts/port-design.mjs
```

## Forms

Contact, general membership, and the programme application validate in the browser. With the endpoints left empty, a successful submit stays on the page and is not sent anywhere.

When you have a Formspree (or similar JSON POST) URL, set it in `src/content/site.ts`:

```ts
contactEndpoint: "https://formspree.io/f/your-id",
joinEndpoint: "https://formspree.io/f/your-id",
```

Membership and the programme application both use `joinEndpoint`.

## Still TBA

- Official email, Instagram handle, and Facebook page
- Executive Council roster (equal authority, no president)
- Founding date and founding members
- Recruitment open date and any fee
- Consent to publish the recorded names already shown in the design
- Members directory (the page stays locked)
- Privacy and Code of Conduct wording (draft)

The Member Portal (`/portal/login`) is a prototype. Log in goes to the dashboard. The banner says the names and points there are sample data.
