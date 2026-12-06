# TASK.md — learn (MUYA Online Technical Institute)

Living snapshot. Update as things move. _As of 2026-12-06._

## 🎯 Status: public website built (static, `web/`); LMS not started
Business plan draft received (local `docs/`, not committed). Defaults used until the owner decides: trades departments (6 schools from the plan's course list), slogan "Learn Skills. Build and Fix Stuff. Shape Your Future.", no prices/dates ("opening soon").

## ❓ Open decisions (owner)
- [ ] **LMS platform:** owner's main goal is **training for businesses, tailored to each client's needs** (B2B). Recommended: **IOMAD** (free multi-company edition of Moodle: one "company" per client, client managers, seat licences, per-client branding/reports). Alternatives: plain Moodle, custom build.
- [x] **Audience: both** businesses (tailored B2B training, main focus) **and** individual students (2026-12-06). In IOMAD, individuals sit in a public "company". Website should have two clear paths: "Training for Business" (request-training form → proposal) and "For Students" (course catalog → enrol).
- [x] **Repo stays private** (2026-12-06). Preview by cloning over SSH and opening `web/index.html`.
- [ ] **Departments:** plan lists trades courses but the sitemap lists Computer Science / AI / IT / Business Tech — which?
- [ ] **Slogan:** "Learn Skills. Build and Fix Stuff…" vs "Learn Skills. Build Technology…".
- [ ] Register **`muyacourses.com`**.

## ⏭️ Next
- [x] Build the static public website (`web/`) — 2026-12-06.
- [ ] Hosting for the public site when ready to show others: GitHub Pro + Pages, or the future server / `muyacourses.com`. (Pages workflow is manual-only until then.)
- [ ] Real contact mailbox (forms currently mailto `info@muyacourses.com`, which won't exist until the domain is registered) — change `CONTACT_EMAIL` in `web/assets/js/site.js`.
- [ ] Amharic version of the site.
- [ ] Real photos (own/licensed), instructor profiles, prices, refund & privacy policies.
- [ ] Point `muyacourses.com` at Pages once registered (add `web/CNAME`).
- [ ] Set up the chosen LMS on its own server; video on a video host/CDN.
- [ ] Payments: start with Chapa (confirm international cards); Telebirr for local.
- [ ] Certificates with unique ID + QR → public verification page.

## Notes
- **2026-12-06:** owner: this project is **totally separate from YeneMuya** (no reuse, no shared server). Domain idea `muyacourses.com`.
- **2026-11-12:** repo moved to `github.com/birr1979/learn`.
- Don't use the plan's homepage photo (credited to economictimes.indiatimes.com) — needs own/licensed images.
