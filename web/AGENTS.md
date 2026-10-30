<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## AMON ERP Web v2

Before writing code for `web/`, read:

- `../AGENTS.md`
- `../docs/design/AMON_DESIGN_CONSTITUTION.md`
- `../docs/design/AMON_INTERACTION_LANGUAGE.md`
- `../docs/design/AMON_VISUAL_ACCEPTANCE.md`
- `../.agents/config/amon-visual-gate.yaml`

Architectural rules for Web v2:

- Flask/Python remains the business and financial source of truth.
- React/TypeScript must not duplicate authoritative financial calculations.
- Web v2 must not bypass tenancy, Membership or RBAC.
- Legacy Jinja/static surfaces are not modified unless explicitly scoped.
- Migration is progressive, screen by screen.
- Human Visual PASS remains required for every visual ticket.
