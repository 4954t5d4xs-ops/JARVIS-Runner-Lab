# JARVIS Runner Lab — Project Status

**Snapshot date:** 2026-12-11  
**Repository:** `4954t5d4xs-ops/JARVIS-Runner-Lab`  
**Default branch:** `main`

## Purpose

A small public diagnostic repository used to test GitHub-hosted Actions runner startup and toolchain availability independently of the private JARVIS application repository. It is not the JARVIS application and must not contain private application code or secrets.

## Current workflows

- `.github/workflows/runner-diagnostics.yml`: manual dispatch and push to `main`; records runner allocation, OS/architecture, Node/npm versions, disk availability, runs minimal tests, and executes the structure check.
- `.github/workflows/lockfile-generation.yml`: generates a lockfile from a checked-in JARVIS manifest fixture and commits the result to this repository.

The lockfile-generation workflow has write permission to repository contents. Keep that permission scoped to this isolated lab; do not copy it into production application workflows.

## Validation

`package.json` requires Node.js 20 or newer and defines `npm test` and `npm run build`. The workflows currently set up Node.js 22.

A successful hosted-runner diagnostic proves only that this diagnostic repository obtained a runner and completed its own small checks. It does not prove private-repository Actions entitlement, billing status, or JARVIS application build readiness.

## Security boundaries

- No credentials, secrets, uploaded media, customer data, or private JARVIS source.
- Use read-only `contents: read` for diagnostics.
- Preserve write permissions only where lockfile automation needs them.
- Do not add paid runner capacity or change account billing without explicit approval.
