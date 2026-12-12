# JARVIS Runner Lab

A minimal public diagnostic repository for checking GitHub-hosted Actions runner allocation independently of the private JARVIS application repository.

## What it checks

- Whether an `ubuntu-latest` hosted runner starts.
- Runner OS, architecture, and allocated runner name.
- Node.js and npm availability.
- A minimal Node test and repository structure check.
- Start and completion timestamps.

## Run it

After the workflow is available on `main`, open **Actions → Runner diagnostics → Run workflow**. A push to `main` also starts the diagnostic workflow.

Local checks:

```bash
npm install --ignore-scripts --no-audit --no-fund
npm test
npm run build
```

## Interpreting results

If this public repository succeeds while the private application repository fails before its first step, that narrows investigation toward differences in private-repository/account Actions policy, billing/usage limits, or repository configuration. It does not prove billing is the cause. Compare timestamps, job startup, runner allocation, and step logs.

A successful run proves only that this diagnostic repository obtained a runner and completed its own checks. It does not establish JARVIS build readiness or private-repository entitlement.

## Documentation

- [Project status](docs/PROJECT_STATUS.md)
- [Development guide](docs/DEVELOPMENT_GUIDE.md)

## Safety

This repository intentionally contains no application source, credentials, tokens, uploaded media, customer records, or secrets. Do not add secrets or private application code here. The lockfile-generation workflow has repository write permission and pushes only `lockfile-input/package-lock.json`, generated from a minimal manifest embedded in the workflow; its trigger is limited to changes to that workflow file on `main`. Keep that write permission scoped to this isolated lab.
