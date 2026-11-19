# Deployment (self-hosted)

Flow: **edit on your computer → `npm run deploy` → server pulls, builds, reloads.**

## One-time server setup

```bash
# Node 20+, git, and pm2
npm i -g pm2
git clone https://github.com/Cheesidibb1/cheesidibbl.com.git /srv/cheesidibbl.com
cd /srv/cheesidibbl.com
cp /path/to/.env.production .env   # Stripe keys etc. (never committed)
npm ci && npm run build
pm2 start ecosystem.config.cjs && pm2 save && pm2 startup
```

Put a reverse proxy (Caddy, nginx, or Cloudflare Tunnel) in front of port 3000 for HTTPS.
Caddy example: `cheesidibbl.com { reverse_proxy localhost:3000 }`

Use SSH key auth so deploys don't prompt for a password
(`ssh-copy-id user@server`), and give the host an alias in `~/.ssh/config`.

## One-time local setup

Create `.deploy.env` in the repo root (it is gitignored):

```
DEPLOY_HOST=user@your-server-or-ssh-alias
DEPLOY_PATH=/srv/cheesidibbl.com
DEPLOY_BRANCH=master
```

## Everyday use

```bash
npm run new:blog        # or edit src/content/... / content/external-blog/*.md
git add -A && git commit -m "new post"
npm run deploy          # typecheck + lint, push, remote rebuild + pm2 reload
npm run deploy -- --quick   # skip local checks
```

`deploy` refuses to run with uncommitted changes, because the server deploys from git.

## Alternatives

- **Auto-deploy on push:** add a GitHub Actions workflow that SSHes in and runs
  `bash scripts/server-update.sh`, or run a webhook listener on the server.
- **Docker:** set `output: "standalone"` in `next.config.ts` and containerise `.next/standalone`;
  pair with Watchtower for pull-based updates.
- **Rollback:** `git revert <sha>` then `npm run deploy`.
