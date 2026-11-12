# TASK.md — learn

Living snapshot. Update as things move. _As of 2026-11-12._

## 🎯 Status: scaffold only — not built yet
Repo seeded with `README.md` + `.gitignore` on `develop`. Nothing to run yet.

## ⏭️ Next (first build session)
- [ ] **Decide: reuse YeneMuya's Academy or build fresh** (see `AGENTS.md` — YeneMuya already has tracked video, lessons, quizzes, QR certificates).
- [ ] **Decide the lightweight stack** and record it in `AGENTS.md`.
- [ ] Build the MVP: video lessons + progress/skill tracking.
- [ ] Plan video hosting (object storage / CDN, **not** the app box).
- [ ] Add `Dockerfile` + `docker-compose.yml` (one light service).
- [ ] Wire **`learn.yenemuya.com`** into the shared reverse proxy (wildcard DNS `*.yenemuya.com` + wildcard TLS) on the YeneMuya VPS.
- [ ] Point at the shared MariaDB/Redis (own DB/namespace).

## Notes
- **2026-11-12:** repo moved to `github.com/birr1979/learn` (Oryxun copy no longer tracked).
- Overall multi-app plan, VPS capacity and GitHub-access details: see the `oryxun-multiapp-workspace` memory and YeneMuya's `AGENTS.md`.
- Migrate to its own server once stable.
