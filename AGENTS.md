# AGENTS.md — learn

Context for AI agents and new engineers. Keep it accurate; future sessions trust it.

> This repo is **learn only**, one of the **ORYXUN small-apps** set (alongside `safebite`, `clock`). EIS and YeneMuya are separate products in their own repos.

## What learn is
A lightweight **training & lessons** app — video courses with skill/lesson tracking.

> ⚠️ **Decide reuse first:** YeneMuya's **Academy already does** tracked video (no skip-ahead), lessons, quizzes, progress, ratings and QR certificates (`learning.py`, `certificates.py`). On the first build session, decide whether to **extract/reuse** that from YeneMuya or build fresh here — reusing could save a lot.

## Status — SCAFFOLD (not built yet)
Only `README.md` + `.gitignore` exist. **The stack is not chosen yet** — it will be **lightweight** (candidates: Python + FastAPI + SQLite, or Node + Express + SQLite). Pick it on the first real build session and record it here.

## Hosting plan (the "why this exists" context)
- Runs under its own subdomain **`learn.yenemuya.com`**.
- **Parked (for now) on the YeneMuya VPS** (IONOS `74.208.7.72`, `ssh yenemuya`) to save money, as **one lightweight container** behind a **shared reverse proxy** (routes by hostname, wildcard TLS for `*.yenemuya.com`), **sharing one MariaDB + one Redis** with the other small apps (separate DB per app) rather than a full stack each.
- ⚠️ That box is RAM-tight (~3.8 GB, already runs YeneMuya dev+prod — Frappe LMS once OOM-crashed it). Media (video) is heavy — keep it **lightweight** (offload video to object storage / a CDN rather than the app box); a RAM bump or a second box may be needed.
- **Once stable and tested, migrate this app to its own server** (separate repo makes that trivial — the whole reason we didn't use branches).

## Access & repo
- GitHub: `git@github.com:Oryxun/learn.git` (private, default branch `develop`). From this PC, access uses the account key `~/.ssh/id_ed25519_oryxun_github`, set repo-locally as `core.sshCommand`. `gh` CLI is installed + authed as `Oryxun` (`"C:\Program Files\GitHub CLI\gh.exe"`).
- **Never hardcode IPs, passwords, or keys.** Secrets go in `.env` (gitignored) / the server's secret store — never the repo.

## Branch model
- **`develop`** (dev). Add a `prod`/`main` branch when the app goes live; keep it simple while small.

## Coding standards
- **Commits:** author *Birhanu Sendek* `<info@oryxunglobal.com>`, **no "Co-Authored-By" line** (owner preference).
- LF line endings (`core.autocrlf = false`). Keep it small and dependency-light.
