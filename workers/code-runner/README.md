# learn-code-runner (Cloudflare Worker)

Code execution proxy for the learn-apps powered by **[Judge0](https://judge0.com/)**.
Browser apps `POST { language, code, stdin? }` to this Worker, which submits the
program to Judge0 (`POST /submissions?base64_encoded=true&wait=true`) and returns
normalized `{ stdout, stderr, error }` JSON.

Keeping API keys / auth tokens in Worker **secrets** ensures credentials are never
shipped to the browser. CORS is restricted to `*.pages.dev`, `*.machaniconico.com`,
and `localhost`.

## Supported languages (11)

`c`, `cpp`, `csharp`, `java`, `go`, `ruby`, `php`, `swift`, `kotlin`, `dart`, `rust`

- Language IDs are resolved dynamically from `GET /languages` on the target Judge0
  instance (cached per isolate) so the newest installed compiler version is always
  selected, with built-in fallback IDs.
- Rust automatically passes `--edition=2021` when the Judge0 runtime is Rust 1.56+.
- SQL is not proxied here — `apps/sql` runs SQLite in-browser via `sql.js`.

## Setup & Deploy

### Option 1: Hosted Judge0 via RapidAPI (quickest)

1. Subscribe to **Judge0 CE** on RapidAPI (free tier available) and copy your API key.
2. Set `JUDGE0_BASE_URL = "https://judge0-ce.p.rapidapi.com"` in `wrangler.toml`.
3. Store the key as a Worker secret and deploy:

```bash
cd workers/code-runner
npx wrangler secret put JUDGE0_RAPIDAPI_KEY
npx wrangler deploy
```

### Option 2: Self-hosted Judge0 (Docker / VPS — free & unlimited)

1. Run Judge0 CE on a Linux VPS with Docker (`docker compose up -d`).
2. Set `JUDGE0_BASE_URL = "https://judge0.your-domain.com"` in `wrangler.toml`.
3. If `AUTHN_TOKEN` is enabled on your Judge0 server, set the secret:

```bash
cd workers/code-runner
npx wrangler secret put JUDGE0_AUTH_TOKEN
npx wrangler deploy
```

### Optional: Override specific language IDs

```bash
npx wrangler secret put JUDGE0_LANGUAGE_IDS
# Example value: {"rust":108,"go":107}
```

## Smoke test

```bash
WORKER_URL=https://learn-code-runner.<your-subdomain>.workers.dev ./test/smoke.sh
```
