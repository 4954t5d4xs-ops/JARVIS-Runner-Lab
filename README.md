# JARVIS Runner Lab

A minimal, public, diagnostic-only repository for checking GitHub-hosted Actions runner allocation independently of the private JARVIS application repository.

## What it checks

- Whether a GitHub-hosted `ubuntu-latest` runner starts
- Runner OS, architecture, and allocated runner name
- Node.js and npm availability
- A tiny Node test and repository structure check
- Start and completion timestamps

## Run it

After the workflow file is on the default `main` branch, open **Actions → Runner diagnostics → Run workflow**. A push to `main` also starts the workflow.

## Interpreting results

If this public repository succeeds while the private application repository fails before its first step, that narrows the issue toward private-repository/account Actions policy, billing/usage limits, or repository configuration. It does not by itself prove billing is the cause. Compare timestamps, job startup, runner allocation, and step logs.

## Safety

This repository intentionally contains no application source, credentials, tokens, uploaded media, or secrets. Do not add secrets or private application code here.
