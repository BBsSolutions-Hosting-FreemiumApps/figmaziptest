# figma-make-app

React + Vite + Tailwind CSS project running inside Figma Make.

## Development Server

A Vite development server is **already running** on `$PORT` (default 8443). You don't need to start it manually.

- Preview URL: The user can access the running app through the preview panel
- Hot reload: Changes to source files are reflected immediately

## Project Structure

This is the canonical project structure. Start with task-relevant files below. Only follow imports or inspect other files when required, when a documented path is missing, or when the repository contradicts this guide.

- `src/main.tsx` - React entrypoint; imports `src/index.css` and mounts `src/App.tsx` into the `#root` element
- `src/App.tsx` - Primary application component and the usual starting point for UI work
- `src/index.css` - Global CSS entrypoint and Tailwind CSS v4 import
- `index.html` - Vite HTML shell containing the `#root` element and loading `src/main.tsx`
- `package.json` - Project dependencies and the Vite build, development, preview, and formatting scripts
- `vite.config.ts` - Vite configuration with React, Tailwind CSS v4, and Figma Make plugins plus the `@` alias for `src`
- `.mise.toml` - Toolchain versions for Node.js and pnpm

## Dependencies

- Runtime: React 19 and React DOM 19
- Styling: Tailwind CSS v4 with the `@tailwindcss/vite` plugin
- Build tooling: Vite 8, TypeScript 5.7, and `@vitejs/plugin-react`
- Formatting: oxfmt

## Styling

This project uses **Tailwind CSS v4** through the `@tailwindcss/vite` plugin configured in `vite.config.ts`. `src/index.css` imports Tailwind with `@import 'tailwindcss';`. Use Tailwind utility classes directly in JSX and put global CSS or Tailwind v4 theme customization in `src/index.css`. This scaffold does not need a Tailwind config file or PostCSS config.

`src/main.tsx` imports `src/index.css`, so global font wiring belongs in `src/index.css`. Keep CSS `@import` statements first, then add any `@font-face` rules and font-family defaults there.

Tailwind emits utility classes in `@layer utilities`, and CSS outside any cascade layer overrides every layer regardless of specificity. Put global element styles, such as resets and defaults for `body`, headings, `button`, or `input`, inside `@layer base { ... }` so utility classes on those elements still apply. Tailwind's Preflight already applies `box-sizing: border-box`, removes default margins, and sets `font: inherit` on form controls, so do not repeat those rules.

## Publishing playbook — recreate a project and put it live (GitHub Pages)

Learned from the figmaziptest rollout; follow this so the next one goes straight to live:

1. Create the repo in org `BBsSolutions-Hosting-FreemiumApps` (creating in the personal account is rejected with 403). Make the repo **public** if the Pages site must be publicly reachable — a private repo yields a private Pages site on Enterprise.
2. Push all source files to `main` with git push (or the `git bedrijf` connector). Note: `gh api` mutations are blocked in this environment; use the git protocol for file pushes and the connector for repo operations.
3. For this Vite/Figma Make scaffold: run `pnpm install --frozen-lockfile`, then `FIGMA_PUBLIC_URL=/<repo-name> pnpm build` (sets the correct `base` for a project Pages URL), and push **only the `dist/` contents** to an orphan `gh-pages` branch.
4. Enable Pages via **Settings → Pages UI**: Source = "Deploy from a branch", branch `gh-pages`, `/ (root)`, Save. `POST /repos/.../pages` is blocked/403 with the available tokens, so the UI toggle is the way. Alternative: Source = "GitHub Actions" with `.github/workflows/pages.yml` — all actions must be pinned to full-length commit SHAs (org policy rejects tag-pinned actions, including nested ones, so use `upload-pages-artifact` v4).
5. Live URL: `https://bbssolutions-hosting-freemiumapps.github.io/<repo>/`. Confirm via the `pages build and deployment` workflow run on `gh-pages` (deploy job logs the evaluated URL).
6. `.figma/make/site.json` ships `robots.index: false` → the built site gets `noindex` + a `robots.txt` Disallow. Set it to `true` if the site should be indexed.
