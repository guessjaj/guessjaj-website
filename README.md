# Narges Jajarmi Piano Studio

Public website for Narges Jajarmi’s piano studio. The domain is [guessjaj.com](https://guessjaj.com/).

This version is a static site: home, biography, lesson paths, teaching approach, and inquiries. Student accounts, scheduling, and payments are described in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and are not implemented.

## Edit the site

Studio copy, lesson paths, and contact details live in `src/data/site.ts`.

Leave `contact.email`, `contact.phone`, and social `href` values as `null` until Narges confirms them. Do not add prices, testimonials, or credentials that are not verified.

When a real studio email is added, the inquiry button opens the visitor’s email app instead of only copying the message.

## Local development

```bash
npm install
npm run dev
```

```bash
npm run lint
npm run build
npm run preview
```

## GitHub Pages

The custom domain is served from the site root. `vite.config.ts` keeps `base` as `/`.

`public/CNAME` contains `guessjaj.com`, and `public/.nojekyll` is included so Pages publishes the Vite build as-is. The workflow in `.github/workflows/pages.yml` builds the site and deploys `dist/`.

After the repository is on GitHub:

1. Push the project to the default branch.
2. In the repository, open Settings → Pages and set the source to GitHub Actions.
3. Point DNS for `guessjaj.com` at GitHub Pages using the records GitHub shows for this account.

The private studio tools in later phases cannot run on GitHub Pages. They need a backend. See the architecture notes before adding one.
