# learn-code-runner (Cloudflare Worker)

Code execution proxy for the learn-apps. The browser apps `POST { language, code }`
to this Worker, which forwards the code to [Glot.io](https://glot.io) using a
server-side API token and returns Glot's `{ stdout, stderr, error }` JSON.

Keeping the token in a Worker **secret** means it is never shipped to the browser.
CORS is restricted to `*.pages.dev`, `*.machaniconico.com`, and localhost.

## Why this exists

The apps used to call the public Piston API (`emkc.org`), which became
whitelist-only on 2026-02-15 and now returns HTTP 401 for everyone — so every
app's "実行 (Run)" button broke. This Worker + Glot.io restores execution for the
10 compiled/interpreted languages: c, cpp, csharp, java, go, ruby, php, swift,
kotlin, dart. (SQL is not handled here — Glot has no SQL runtime, so the sql app
runs SQLite in-browser via sql.js.)

## One-time deploy

```bash
cd workers/code-runner
npm install

# 1. Log in to Cloudflare (opens a browser)
npx wrangler login

# 2. Deploy the Worker. Note the printed URL, e.g.
#    https://learn-code-runner.<your-subdomain>.workers.dev
npx wrangler deploy

# 3. Set the Glot.io token as a secret (paste the token when prompted).
#    Get the token at https://glot.io/account/token
npx wrangler secret put GLOT_TOKEN
```

## Wire the URL into the apps

The shared runner reads the Worker URL from `NEXT_PUBLIC_CODE_RUNNER_URL`, falling
back to `DEFAULT_RUNNER_URL` in `packages/shared/src/lib/code-runner.ts`.

If your deployed URL differs from that default, update `DEFAULT_RUNNER_URL` to the
URL printed by `wrangler deploy`, then rebuild and redeploy the apps:

```bash
npm run build            # from repo root, rebuilds all apps
# then redeploy each app's out/ dir as usual (npx wrangler pages deploy ...)
```

## Test the Worker directly

```bash
curl -s -X POST https://learn-code-runner.<your-subdomain>.workers.dev \
  -H 'Content-Type: application/json' \
  -d '{"language":"cpp","code":"#include <iostream>\nint main(){std::cout<<\"hi\";}"}'
# => {"stdout":"hi","stderr":"","error":""}
```
