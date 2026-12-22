# Verify HextaUI

Run the built site locally with test data only. No real keys, payments or email.

## Needs

- Node 22 or newer, pnpm 12.23.0, git. Port 8790 free.
- The private Pro repo in `pro/`, or `HEXTAUI_PRO_TOKEN` so the build can clone it. Without either, the site builds with no Pro blocks, and the homepage previews and `/blocks/*` can't be checked.
- Works on macOS and Linux with no screen.
- The full Next.js build needs about 8 GB of memory.

## Install

```sh
pnpm install --frozen-lockfile
```

## Safe local settings

```sh
cat > .dev.vars <<'EOF'
BETTER_AUTH_URL=http://localhost:8790
BETTER_AUTH_SECRET=local-test-secret-not-for-production
DODO_PAYMENTS_ENVIRONMENT=test_mode
EOF
```

`.dev.vars` is ignored by git. Leave the Dodo, Google, GitHub and email keys out.

## Checks and build

```sh
pnpm pro:build
pnpm test
pnpm lint
NODE_OPTIONS=--max-old-space-size=8192 pnpm build
pnpm exec tsc --noEmit
```

`pro:build` comes first, because the tests read the block data it generates. Run the tests on their own: under load, a few Pro block tests time out.

Type checking comes after the build, because the build writes Next's route types.

## Test data

```sh
pnpm db:migrate:local
pnpm exec wrangler d1 execute hextaui --local --command "insert or ignore into subscriber (id, email, source) values ('test-1', 'reader@example.com', 'verify')"
```

## Start

Check the port first. If the first command prints anything, another run owns the port: use a different one here and in `.dev.vars`, and leave that server alone.

```sh
lsof -nP -iTCP:8790 -sTCP:LISTEN
nohup pnpm exec wrangler pages dev out --port 8790 > /tmp/hextaui-pages.log 2>&1 &
echo $! > /tmp/hextaui-pages.pid
curl -sS -o /dev/null --retry 60 --retry-delay 1 --retry-connrefused --max-time 90 http://localhost:8790/
```

## User paths

| Path | Good result |
|---|---|
| `/` | Hero, then the live preview on the Chat Thread tab. `<html>` has no `data-from`. |
| `/?utm_source=ui.shadcn.com&utm_medium=referral&utm_campaign=directory` | Compact hero, `<html data-from="shadcn">`, canonical `https://hextaui.com/` |
| `/docs/button` | Component page with a live preview |
| `/blocks/chat-thread` | Block page with a preview and a price button |
| `/r/button.json` | 200, JSON with `"name": "button"` |

Must fail:

```sh
curl -sS -i -X POST http://localhost:8790/api/checkout -H 'Origin: http://localhost:8790' -H 'Content-Type: application/json' -d '{"plan":"nope"}'
```

Expect 400 and "Unknown plan". Don't send a real plan: it calls Dodo.

```sh
curl -sS -o /dev/null -w '%{http_code}\n' http://localhost:8790/compare/does-not-exist
curl -sS -i http://localhost:8790/r/pro/hexta-ai.json | head -20
```

Expect 404, then an error status with a readable reason and no source code.

Can't be checked locally: Google and GitHub sign-in, real checkout, webhooks and email, which all need real secrets.

## Stop and clean

```sh
stop_tree() { for child in $(pgrep -P "$1"); do stop_tree "$child"; done; kill "$1"; }
stop_tree "$(cat /tmp/hextaui-pages.pid)"
```

This stops only the server you started. The run creates `node_modules`, `.next`, `out`, `.wrangler`, `.dev.vars`, `public/r` and `lib/pro/generated`. Git ignores all of them.
