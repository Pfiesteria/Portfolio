# Portfolio

Static personal portfolio built with [Astro](https://docs.astro.build), deployed on Netlify.

## Develop

```sh
nvm use          # Node version from .nvmrc (Astro 7 needs >= 22.23.4)
npm install
npm run dev      # http://localhost:4321
npm run check    # type-check .astro/.ts files
npm run build    # output in dist/
npm run preview  # serve dist/ locally
```

## Editing content

| What | Where |
|---|---|
| Name, headline, summary, links | `src/data/profile.json` |
| Skills (shown on the home page; `"highlight": true` makes one bold) | `src/data/skills.json` |
| Projects (one page each) | `src/content/projects/*.md` |
| Jobs, internships, education | `src/content/experience/*.md` |
| Resume PDF | `public/Terence_Fitzhugh_Resume.pdf` (path set in `resumeUrl` in `src/data/profile.json`) |

Frontmatter is validated by the schemas in `src/content.config.ts`. A project's `skills` must
match names in `skills.json` exactly, otherwise the build fails with an error telling you which one.

## Deploy (Netlify)

1. Push this repo to GitHub.
2. Netlify → Add new site → Import from GitHub → pick the repo. Settings come from `netlify.toml`.
3. Set `site` in `astro.config.mjs` to your Netlify URL (or custom domain).
4. Netlify → Forms: enable form detection and add an email notification for the `contact` form.
