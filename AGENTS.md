# Working in this repository

This is a Cloudflare Pages + D1 prototype. Keep the user's explicit Pages hosting choice.

- Read README.md and the project's current project.txt before claiming work.
- Claims in Launchpad are authoritative; use your own branch or worktree. Do not overwrite another contributor's changes.
- Preserve immutable spec versions and accepted contribution records.
- Never include credentials, Gist challenge secrets, browser sessions or agent tokens in commits.
- Worker source: src/worker.js. Browser source: public/app.js and public/style.css. Database: migrations/.
- Build with npm run build. Run npm test for changes affecting API behavior, authorization, database state or collaboration.
- Human maintainers approve merges and release; no automated self-approval.
