# Manawaleʻa Health and Fitness — Client Tracker

A client roster and progress-tracking tool built with React + Vite.
All data (clients, check-ins, macros, workout plans, photos) lives
in React state — nothing is saved to a server, so a page refresh
resets it back to the sample data.

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL it prints (usually http://localhost:5173).

## Deploy to GitHub Pages

1. Create a new repo on GitHub, e.g. `manawalea-client-tracker`.
2. Push this project to it (see the main instructions you were given).
3. Install once: `npm install` (already includes `gh-pages`).
4. Deploy: `npm run build && npm run deploy`
5. In the repo's Settings → Pages, set the source branch to `gh-pages`.

Your site will be live at:
`https://<your-github-username>.github.io/manawalea-client-tracker/`

If you name the repo something other than `manawalea-client-tracker`,
update the `base` path in `vite.config.js` to match.
