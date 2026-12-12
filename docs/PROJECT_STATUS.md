# JARVIS Runner Lab — Project Status

**Snapshot date:** 2026-12-12  
**Repository:** `4954t5d4xs-ops/JARVIS-Runner-Lab`  
**Default branch:** `main`

## Purpose

A small public diagnostic repository used to test GitHub-hosted Actions runner startup and toolchain availability independently of the private JARVIS application repository. It is not the JARVIS application and must not contain private application code or secrets.

## Current workflows

- `.github/workflows/runner-diagnostics.yml`: manual dispatch and push to `main`; records runner allocation, OS/architecture, Node/npm versions, disk availability, runs minimal tests, and executes the structure check. It does not trigger on pull requests.
- `.github/workflows/lockfile-generation.yml`: runs only when that workflow file changes on `main`; writes an inline, minimal JARVIS package manifest into a temporary `lockfile-input/` directory, generates `lockfile-input/package-lock.json`, validates its package name and lockfile version, then commits and pushes that lockfile. The manifest is embedded in the workflow rather than read from a separate checked-in fixture file.
- There is no general pull-request CI workflow in this lab. A documentation PR therefore receives no automatic test run; manual diagnostics can be run from the Actions tab when appropriate.

The lockfile-generation workflow has write permission to repository contents. Keep that permission scoped to this isolated lab; do not copy it into production application workflows.

## Validation

`package.json` requires Node.js 20 or newer and defines `npm test` and `npm run build`. The workflows currently set up Node.js 22.

A successful hosted-runner diagnostic proves only that this diagnostic repository obtained a runner and completed its own small checks. It does not prove private-repository Actions entitlement, billing status, or JARVIS application build readiness.

## Security boundaries

- No credentials, secrets, uploaded media, customer data, or private JARVIS source.
- Use read-only `contents: read` for diagnostics.
- Preserve write permissions only where lockfile automation needs them.
- Do not add paid runner capacity or change account billing without explicit approval.
