# Portfolio — Joanna Żuczkowska

Three portfolios live in this repo, each in its own place, built together by
Vite and published by Netlify from `main`.

| Where | What | Address |
| --- | --- | --- |
| `portfolio-v2/index.html`, `src/`, `design/v2/` | The orbit portfolio: project orbit and list, Nuri, case studies, About, Kontakt, PL/EN | `/portfolio-v2/` |
| `portfolio-pulpit/` | The earlier desktop portfolio (NEON OS), whole in one folder — see its own README | `/portfolio-pulpit/` |
| `portfolio-v3/` | The new portfolio (React + TypeScript + Tailwind, from Figma Make) — its own project, the home page, built by the root `npm run build` into the root of `dist/`. `cd portfolio-v3 && npm install && npm run dev` | `/` |

`public/assets/` holds the files both use (screenshots; the CV is off the site until the new one is ready).

```bash
npm install
npm run dev      # http://localhost:4321/portfolio-v2/ and /portfolio-pulpit/
npm run build    # -> dist/ (all three, portfolio-v3 at the root)
```

## The orbit portfolio (`src/`, at `/portfolio-v2/`)

Plain JavaScript with three.js and GSAP; no framework.

| File | What it holds |
| --- | --- |
| `main.js` | Wires everything: input, navigation, history, language |
| `orbit.js`, `canvas.js` | The two project walls: the orbit and the infinite grid |
| `dots.js`, `nuri.js`, `buddy.js`, `walker.js` | The dot field, Nuri's shape, little Nuri on the page, and dot Nuri on About |
| `list.js` | The project list (the other side of the orbit / list switch) |
| `case.js`, `cases.js` | The case study page and its copy |
| `pages.js`, `profile.js` | About and Kontakt, and their copy and contact details |
| `tiles.js` | The projects and their placeholder cards |
| `i18n.js` | Language choice and interface strings |
| `main.css` | All styles |

Where to change things:

- **Projects** — `tiles.js` (names, categories, years) and `cases.js` (case study copy).
- **Bio, experience, e-mail, links** — `profile.js`.
- **Motion tuning panel** — add `?panel` to the address.

The home page is `noindex` until real projects replace the placeholder ones
(see the `robots` meta tag in `portfolio-v2/index.html`).
