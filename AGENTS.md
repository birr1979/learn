# AGENTS.md — learn (MUYA Online Technical Institute)

Context for AI agents and new engineers. Keep it accurate; future sessions trust it.

> This repo is **learn only**. It is **totally separate from YeneMuya** (owner decision, 2026-12-06): no shared code, server, database or domain with YeneMuya for now. EIS, YeneMuya, safebite and clock live in their own repos.

## What learn is
The website and online campus for **MUYA Online Technical Institute** — an Ethiopia-based, 100% online school teaching practical trades (electronics repair, auto mechanics, electrical, solar, construction, plumbing, carpentry, welding, tailoring, baking, agriculture, graphic design, photography). Students enrol, watch video lessons, do quizzes/assignments/exams, pay, and get certificates with a QR verification page. First teaching language Amharic, English later.

- Business plan (owner's draft, **not committed** — kept local in `docs/`, keep it out of git while the repo may go public): `docs/Muya Online Institue 1st draft business plan.pdf`.
- Planned domain: **`muyacourses.com`** — **not registered yet**.

## Status — public website built (2026-12-06); LMS not started
- **`web/`** — static public website: plain HTML + CSS + one vanilla JS file, **no build step, no dependencies**. Pages: `index`, `business` (training for business + request form), `courses` (catalog with school filters), `admissions` (FAQ + interest form), `about`, `instructors` (teach with MUYA), `verify` (certificate check — placeholder until the LMS issues certificates), `contact`, `404`.
- Header, footer, the **school/course list** and form handling live in `web/assets/js/site.js` (`SCHOOLS` array, `CONTACT_EMAIL`). Edit courses there, not in the HTML. Styles: `web/assets/css/site.css` (brand colours as CSS variables).
- Forms have **no backend yet**: they open the visitor's email app (mailto) addressed to `CONTACT_EMAIL`. Replace with a real form handler once there's a server or mailbox.
- Deploy: repo is **public** (owner, 2026-12-06) so GitHub Pages is free. `.github/workflows/pages.yml` publishes `web/` to **https://birr1979.github.io/learn/** on every push to `develop` that touches `web/`. `web/index.html` also works opened straight from disk. **Public repo → never commit `docs/`, secrets, or private data.**
- Preview locally: `cd web && python -m http.server 8000` → http://localhost:8000
- **Platform plan** (follows the business plan, phased): static site now → **Moodle (IOMAD edition)** for the campus/portals on its own server (Moodle's DB: PostgreSQL) → a small **Node.js** service only for payment glue (e.g. Chapa → enrol in Moodle). Next.js only if the public site later needs dynamic pages.

## Hosting plan
- **Now:** public website on GitHub Pages: https://birr1979.github.io/learn/ (later `muyacourses.com`).
- **Later:** the LMS/portals need a real server (logins, DB, payments). Its **own** server, not the YeneMuya VPS. Video goes to a video host/CDN (e.g. Cloudflare Stream), not the app server.

## Access & repo
- GitHub: **`birr1979/learn`** (`https://github.com/birr1979/learn`, default branch `develop`). Moved off `Oryxun/learn` on 2026-11-12 (that repo is archived, not used).
- From this PC, `origin` = `github-birr1979:birr1979/learn.git`; the `github-birr1979` host alias in `~/.ssh/config` uses the **deploy key** `~/.ssh/id_ed25519_birr1979_github` (write access, this repo only). `gh` CLI is **not installed** on this PC — manage repo settings in the GitHub web UI.
- **Never hardcode IPs, passwords, or keys.** Secrets go in `.env` (gitignored) / the server's secret store — never the repo.

## Branch model
- **`develop`** (dev). Add a `prod`/`main` branch when the app goes live; keep it simple while small.

## Coding standards
- **Commits:** author *Birhanu Sendek* `<birr.mp6@gmail.com>` (set in repo-local git config), **no "Co-Authored-By" line** (owner preference).
- LF line endings (`core.autocrlf = false`). Keep it small and dependency-light.
