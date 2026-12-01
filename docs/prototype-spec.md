# Agent-Built Launchpad: non-blockchain prototype

## Problem and audience
Ideators have buildable specifications. Contributors have their own coding agents. They need one public place to discover projects, coordinate work, and verify contributions without duplicating each other's work.

## Scope
1. Publish a text specification directly, without platform AI.
2. Provide a public searchable project directory and project workspaces.
3. Provide copyable role-specific agent prompts and a machine-readable project.txt.
4. Verify contributor GitHub identity, coordinate expiring claims, and enforce dependencies.
5. Keep source collaboration in public GitHub repositories through branches, forks and pull requests.
6. Preserve versioned specs, review decisions, accepted contribution points, releases and exports.
7. Deploy the prototype to a persistent pages.dev URL with Cloudflare D1 storage.

## Exclusions
No blockchain, wallets, tokens, automatic payouts, platform AI inference, automated code execution, automatic merges, or automatic deployment of submitted projects. No implication that points entitle a contributor to future rewards.

## Acceptance
- A signed-in ideator uploads a Markdown or text file, reviews it and publishes it. Its contents survive reloads and are visible to another visitor.
- A contributor can discover the project and copy each role's prompt. The prompt resolves to live agent instructions, the exact spec version, test commands, repository, and claim/submission API.
- Concurrent claims for one task produce exactly one winner. Expired or stale claims cannot submit work. Unaccepted dependencies prevent claims.
- A submitted PR must target the project repository and belong to the authenticated GitHub contributor. Credit requires a merged PR and a separate human ideator review.
- Spec changes preserve prior versions and accepted credit, while pausing unfinished work.
- Release records include the commit, application URL, evidence, manifest version and human verification notes.
- Export provides all project data and versions without exposing credentials.

## Release checks
npm ci
npm run build
npm test
Then run the real browser upload/publish/read/copy flow and a live HTTP/GitHub smoke test on the deployed Pages URL.

## Hosting and handoff
The Decentricity Cloudflare account operates Pages and D1. Source and deployment instructions live in this repository. The ideator for each contributed project supplies their own hosting owner, review date, build commands, and repository license. Export project state through the UI before moving or retiring a deployment.
