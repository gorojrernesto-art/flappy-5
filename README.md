# Flappy Bird + Leaderboard (Cloudflare)

Type a name, play, and your best score goes on a shared top-10 leaderboard.

```
public/index.html        the game
functions/api/scores.js  the leaderboard API (the only backend file)
```

The "database" is a single Cloudflare KV key holding a small JSON list.

## Setup
1. Upload this folder to a GitHub repo.
2. Cloudflare dashboard -> **Storage & Databases -> KV -> Create a namespace** (any name, e.g. `flappy-scores`).
3. **Workers & Pages -> Create -> Pages -> Connect to Git**, pick the repo.
   Build command: empty. Build output directory: `public`.
4. Pages project -> **Settings -> Bindings -> Add -> KV namespace**.
   Variable name: `SCORES` (exactly), namespace: the one you created.
5. **Deployments -> Retry/redeploy**, then open your `*.pages.dev` link.

Note: scores are sent by the browser, so a determined player could fake one.
