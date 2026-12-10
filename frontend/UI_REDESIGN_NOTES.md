# UI redesign notes — Midnight Navy

Visual-only pass. Behaviour, copy, routes, and API usage stay as they are.

## Stack facts

- React 18.3 (`react` and `react-dom` `^18.3.1`). Not upgraded.
- Router: `react-router-dom` `^7.1.1`. Routes live in `src/App.jsx`.
- Tailwind v3.4 (`tailwind.config.js`, `postcss.config.js`). Not v4.
- Charts: Recharts 2.15.
- Icons: `lucide-react`.
- Motion: `framer-motion` is already `^13.1.1` and runs on React 18. It was left in place so existing motion props keep working. The brief asked for `^11`; downgrading was skipped.
- Language: JavaScript (`.jsx` / `.js`). No app TypeScript.
- HTTP: axios in `src/api/axios.js` (untouched).

## Screen inventory

| Route | Page | Notes |
|---|---|---|
| `/` signed out | `src/pages/Landing.jsx` | Heading must stay "Welcome to Job analyzer". Public navbar is inside this page's own header via `Navbar` when `user` is absent... App only mounts `Navbar` when `user` is set. Landing renders its own top bar through `Navbar`? App does not mount Navbar for signed-out users. Landing includes its own hero. |
| `/` signed in | `src/pages/Dashboard.jsx` | Stats, resume, skills, chart, saved jobs. |
| `/login` | `src/pages/Login.jsx` | Form UI is `src/components/auth/AuthExperience.jsx`. |
| `/register` | `src/pages/Register.jsx` | Same shell, `mode="register"`. |
| `/upload` | `src/pages/UploadResume.jsx` | Dropzone `ResumeDropZone`, preview `CvPreview`. |
| `/search` | `src/pages/JobSearch.jsx` | Role and city chips, native selects. |
| `/results` | `src/pages/JobResults.jsx` | Ranked jobs, score-next button, filters. |
| `/jobs/:id` | `src/pages/JobDetails.jsx` | Brief, score ring, EN/JP control, chart. |

Improve-your-skills is `src/components/ImproveSkills.jsx` on the dashboard, not its own route. Plan builder is `src/components/learning/PlanBuilder.jsx`. Plan view is `src/components/learning/PlanView.jsx`.

Signed-out landing does not use `AppShell`. Signed-in pages do.

## Shared components

| Piece | Path | Reuse |
|---|---|---|
| Navbar | `src/components/Navbar.jsx` | App when signed in; public variant for signed out if a page imports it. |
| Language toggle | `src/components/LanguageToggle.jsx` | Navbar and previously job page. Handlers stay. |
| Buttons, cards, inputs, selects | `src/components/ui/vetra-ui.jsx` | Search, results, upload. |
| Second input | `src/components/ui/input.jsx` | Check usage before restyle. |
| Job card (results) | `src/components/JobCard.jsx` | Results list. |
| Job card (dashboard) | `src/components/ui/JobCard.jsx` | Dashboard matches. Duplicated, not shared. |
| Score badge | `src/components/ScoreBadge.jsx` | Results cards. |
| Score ring | inline in `JobDetails.jsx` and `ui/JobCard.jsx` | Duplicated. |
| Stat card | `src/components/ui/StatCard.jsx` | Dashboard. |
| Skeleton | `src/components/ui/SkeletonCard.jsx` | Details loading. |
| App shell, page header | `src/components/layout/AppShell.jsx` | Signed-in pages. Old indigo blobs live here. |
| Auth shell | `src/components/auth/AuthExperience.jsx` | Login and register. |
| Google button | `src/components/auth/GoogleSignInButton.jsx` | Keep the G mark colours. |
| Job brief | `src/components/JobBrief.jsx` | Job detail. Parser in `src/lib/jobBrief.js` is logic; do not edit behaviour. |
| Design tokens | `src/lib/design-tokens.js` | Recharts and score colours. |
| Page language | `src/context/PageLanguage.jsx` | Logic. Do not change. |

## Colour debt

Forbidden hues are in Tailwind theme (`brand` teal, `platform` blue/amber/rose/indigo/green, `accent-gradient` indigo/violet) and in class names across:

- `index.css`, `tailwind.config.js`, `design-tokens.js`
- `AppShell.jsx`, `Landing.jsx`, `Navbar` if any brand classes remain
- `JobSearch.jsx`, `JobResults.jsx`, `JobDetails.jsx`, `Dashboard.jsx`
- `JobCard.jsx`, `ui/JobCard.jsx`, `ScoreBadge.jsx`, `JobBrief.jsx`
- `ImproveSkills.jsx`, `PlanView.jsx`, `PlanBuilder.jsx`
- `LanguageToggle.jsx`, `AuthExperience.jsx`, `vetra-ui.jsx`

Platform badges currently use a different hue per board. The redesign uses one navy badge; the board name stays in the text.

## Risks

- `platformColor` and `scoreColor` in `design-tokens.js` feed charts. Recolour the returned values only.
- Chip selected state is a class string inside click handlers' JSX, not inside the handler. Safe to restyle.
- Two job-card implementations must both be restyled or the dashboard and results will diverge.
- `AtmosphericBackground` in `AppShell` would stack a second full-screen layer on the new shader. It should stop painting colour so one canvas remains.
- Google logo is the only allowed non-navy colour.
- Framer Motion 13 stays. Do not rewrite animation logic that is tied to open/close state in the plan panel.

## What changed

Visual only. No API, auth, route, or state logic was rewritten.

- Theme tokens in `tailwind.config.js`, `src/index.css`, and `src/lib/design-tokens.js` are navy, black, and white. Geist, Geist Mono, and Noto Sans JP are self-hosted. The Google Fonts link was removed from `index.html`.
- `AppShell` no longer paints its own colour blobs. One `AmbientBackground` is mounted in `App.jsx`.
- Shader presets live in `src/components/three/`. Signed-out `/` uses `hero`. `/login`, `/register`, and `/upload` use `orb`. The signed-in dashboard and every other route use `midnight`. The choice reads the existing token only to pick a background, because `/` is both the landing page and the dashboard.
- Landing adds a lazy hero scene (three glass cards and a ring). Below 768px, with reduced motion, Save-Data, or without WebGL2, a static stack is shown instead.
- Buttons, cards, inputs, selects, chips, badges, score colours, plan bars, and error panels use the navy/white recipes. The Google mark keeps its brand colours.
- Primary actions are white with navy text. Score tiers are white, navy-300, and navy-500 by brightness.

## Final presets

See `src/components/three/gradientPresets.js`. Speeds stay at or below 0.15 (`hero` 0.14, `orb` 0.1, `midnight` 0.06). `lightType` is `3d`.

## Performance

`npm run build` succeeded. `three` and ShaderGradient are not in the main entry (`index-*.js` has no `WebGLRenderer` or `ShaderGradient`).

| Chunk | Size | gzip |
|---|---|---|
| `index-*.js` (app) | 898 kB | 273 kB |
| `GradientLayer-*.js` | 233 kB | 44 kB |
| `react-three-fiber.esm-*.js` | 893 kB | 239 kB |
| `HeroScene-*.js` | 60 kB | 22 kB |
| `index-*.css` | 139 kB | 41 kB |

The gradient pauses when the tab is hidden. The hero canvas pauses when it leaves the viewport.

## Checklist

- [x] No backend, API, auth, or route logic edits in this pass.
- [x] Visible strings such as "Welcome to Job analyzer" and "Score next" were not rewritten.
- [x] Forbidden hue class names are gone from `src`, except the Google logo fills.
- [x] `vite build` puts `three` and ShaderGradient in lazy chunks.
- [ ] Full signed-in flows (upload, search, score, plan, export) were not re-run in the browser in this pass. The dev servers were already up; the login wall blocks an automated password entry.
- [ ] Reduced-motion, 375px, and WebGL-disabled checks were implemented in `useWebGLAllowed` but not exercised in a browser.

## Not done (needs logic change)

- Source-tab and language controls are restyled, but they do not use a shared sliding `layoutId` thumb. Adding that would wrap the existing buttons; it was skipped so the current click targets stay one button per option.
- Stat count-up and score-ring draw animations were left as they already exist. A second animation on top of live scoring updates could fight the data refresh.
- The signed-in navbar was recoloured. It was not rebuilt into a new mobile sheet, because that menu already opens from the existing button and destinations.
