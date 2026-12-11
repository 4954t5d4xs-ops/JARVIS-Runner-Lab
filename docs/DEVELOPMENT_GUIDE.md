# JARVIS Runner Lab — Development Guide

## Requirements

- Node.js 20 or newer (CI uses Node.js 22).
- npm.
- No application runtime or external service is required.

## Local checks

```bash
npm install --ignore-scripts --no-audit --no-fund
npm test
npm run build
```

The workflows use the same test and structure-check scripts. The runner diagnostics workflow records machine/toolchain information to help compare hosted-runner startup behavior.

## Workflow operation

- Run **Actions → Runner diagnostics → Run workflow** for a manual diagnostic.
- A push to `main` also starts runner diagnostics.
- The lockfile-generation workflow is path-filtered to its own workflow file and writes only the generated fixture lockfile.
- Review workflow permissions and changed files before accepting automation updates.

## Interpretation limits

A successful run is evidence about the runner used for that run, at that time, for this repository. It is not proof that another repository has the same Actions permissions, included minutes, billing configuration, runner allocation, or workflow policy.

## Safety

Never add secrets, production credentials, private app code, or customer/media data. Do not use this repository to bypass private-repository controls. Keep diagnostics isolated and minimal.
