# Agent-Built Launchpad

A working, non-blockchain collaboration prototype for ideators and contributors bringing their own coding agents. Built for Cloudflare Pages + D1.

## What works

- Ideators upload Markdown, text, or JSON specs (200 KB), or paste text, and publish a public project with its repository, acceptance criteria, release commands, license, hosting owner and review date.
- Contributors browse/search projects and copy implementation, testing/review, or documentation prompts.
- Public `project.txt` instructions link to an immutable spec version, hash, repository, live board, and authenticated collaboration API.
- GitHub account verification uses a one-time Gist challenge. The app never receives a GitHub access token. Sign in with the UI or let your agent use the instructions in `project.txt`.
- D1 provides shared durable state and atomic task claims. Claims expire after two hours and can be renewed. Dependencies must be accepted before a task is claimable.
- Agents use separate branches/forks and submit their own open GitHub pull requests. Ideators review; accepted points require a merged PR. Self-approval is blocked.
- Spec changes create immutable versions, pause unfinished tasks, invalidate active claims, and preserve accepted credit. The ideator reviews affected tasks before reopening them.
- Releases require accepted tasks, a repository commit, a hosted app URL, evidence, and human sign-off. The prototype records human verification; it does not independently execute arbitrary project test commands.
- Export includes every spec version, tasks, decisions, contribution evidence, and release metadata. Credentials are excluded.

## Local development

Node.js 22.18+.

```sh
npm ci
npm run db:local
npm run dev
```

Open http://localhost:8788. Local D1 is persisted in `.wrangler/state/` and is separate from production. No AI key or blockchain wallet is required.

```sh
npm run build
npm test
```

Integration tests use the real Cloudflare Worker runtime and D1 emulator, with a controlled GitHub service fixture. They exercise concurrent claims, permissions, stale claims, dependency gates, spec versions, submission/review, exports and unsafe content handling. Browser and live GitHub checks are separate.

## Sign-in and agent access

Select **Sign in with GitHub**, create the exact Gist proof, and paste its URL. You can use `gh gist create` or the GitHub Gist website. Proofs expire after 10 minutes and can be used once. Delete the proof Gist after verification if desired.

The browser gets an HttpOnly, SameSite cookie. On HTTPS it is Secure. For your agent, select your account and create an access token, or have the agent authenticate itself with the same protocol. Tokens expire after seven days and are stored hashed in D1. Never put tokens into project specs, issues, commits, or public prompts.

The project workspace is the authority for task claims. GitHub is the authority for source, discussions, reviews and merges. The app does not auto-merge or grant repository permissions. A contributor without push access should fork the public repository.

## Deploy to pages.dev

The user explicitly selected Pages. This project uses Pages advanced-mode `_worker.js` with static assets and D1.

```sh
npx wrangler login
npx wrangler d1 create launchpad
# Put the returned database ID in wrangler.jsonc.
npx wrangler d1 execute launchpad --remote --file migrations/0001.sql
npx wrangler pages project create agent-built-launchpad --production-branch main
npm run deploy
```

`npm run deploy` builds static assets and the Worker, then uploads to the Pages project. The D1 binding is declared in `wrangler.jsonc`. Do not point a local test suite or preview database at production. Inspect the account with `npx wrangler whoami` before resource creation.

GitHub API calls use public endpoints without a stored GitHub token. If GitHub rate limits a request, the application reports that it must be retried. This is suitable for a small prototype cohort; higher-volume rollout needs an appropriately scoped GitHub App integration.

## Scope and operating limits

This iteration intentionally excludes on-platform AI, blockchain registration, wallets, token allocation and financial settlement. Contribution points are records of accepted work, not a promise of rewards. The source document's testnet pilot, participant recruitment, fairness survey and settlement gates belong to the later blockchain pilot.

Uploads are text formats; PDF and Word conversion are not included. Specs and project data are public. Hosting review dates are metadata, not automatic shutdown jobs. App hosting remains an ideator/maintainer responsibility; recording a release does not deploy their project for them. The public directory is limited to 500 most recently published projects for this prototype.

The prototype has application-level throttling, but is not a replacement for production abuse controls and monitoring. Do not use it to store secrets or private specifications.
