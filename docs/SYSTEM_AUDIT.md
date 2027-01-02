# Study Master Academy — System Audit (Baseline v1.0.34 → v2.0.0)

**Audit Date:** 2027-01-02
**Baseline Version:** `v1.0.34` (`study-english-vn` + `mcong1st/study-english-embedded-ios` @ `9a78021`)
**Target Product Identity:** **Study Master Academy** (English × Embedded Systems × PCB Design)

---

## 1. Architecture Overview

| Layer | Technology & Entrypoints | Verified Status |
| :--- | :--- | :--- |
| **Frontend SPA** | Vanilla JS modular SPA (`index.html`, `js/app.js`, 63 data modules in `js/data/`, 21 view/component modules in `js/components/`, 6 stylesheets in `css/`) | Stable, 0 build-time lock-in, works via `https://`, `http://localhost`, `file://`, and `capacitor://localhost` |
| **State Management** | `js/store.js` (`localStorage` key `lexipath_private_v1`), event-listener pub/sub (`subscribe`/`notify`) | Needs `schemaVersion: 2` migration runner + automatic pre-migration rollback backup |
| **Backend API & Hosting** | Node.js 22 + Express (`server.js`), Helmet CSP, `express-rate-limit`, `cors`, `zod`, `firebase-admin` on Cloud Run (`study-en-emb`, `asia-southeast1`) | Live (`study-en-emb-00004-dlq`), 100% traffic, verified `/api/health` and `/api/xp/sync` |
| **Auth & Cloud Sync** | Firebase Auth (Google 1-click + Email/Password) + Firestore (`study-en-emb-db`) bundled via `esbuild` from `src/firebase-client.js` → `js/firebase-cloud.bundle.js` | **Critical bug found:** `mergeSnapshots()` drops `lms`, `skills`, `customVocab`, and `testHistory` during offline/online merge (Fixed in M1) |
| **Offline & PWA** | Service Worker (`sw.js`, cache-first precache + network fallback) & `manifest.json` | Working; bumped to `study-english-offline-v36` for v2.0 assets |
| **Windows Portable App** | Go 1.22 `embed.FS` launcher (`win-launcher/main.go`) serving `127.0.0.1:18426` in Edge/Chrome App Window | Working (`PE32+ x86-64`, 14 MB, persistent local data) |
| **iOS Distribution** | Capacitor 6.1.2 WKWebView (`capacitor.config.json`, `StudyEnglishEmbedded.ipa`, unsigned ARM64 Mach-O `cffaedfe`) | Working; GitHub Actions macOS queue instability documented transparently |
| **Security Posture** | Helmet CSP (`frame-ancestors 'none'`, `object-src 'none'`), DOMPurify `window.LexiApp.sanitize`, verified Firebase ID tokens (`verifyIdToken`), Zod schemas, Firestore security rules scoped to `ownerId == request.auth.uid`, deterministic server-side XP | Strong; zero secrets in frontend/public repo |

## 2. Top 10 High-Priority Findings (Actioned in v2.0.0)

1. **Cloud Sync Data-Loss Risk (`src/firebase-client.js`):** `mergeSnapshots()` previously omitted `lms.*`, `skills.*`, `customVocab`, and `testHistory`, and overwritten local changes on subsequent snapshots.
2. **No Schema Migration or Rollback (`js/store.js`):** Needed `schemaVersion: 2`, idempotent migration, and `lexipath_backup_pre_v2` restore capability.
3. **Stale Documentation & Version Copy:** `settings.js` (v25 counts) and `README-BUILD-IPA.md` (old Netlify link/v25) were out of date.
4. **Incomplete Engineering Calculator Suite (8/16):** Missing Ohm/Power, Voltage Divider, Resistor Color Code, LED Resistor, MOSFET Loss, Voltage Drop, PWM, and CAN Bit Timing; lacked uniform Assumptions & Limitations disclosures.
5. **Missing Progressive Debugging Academy (0/12):** Needed 12 real-world embedded fault scenarios with step-gated hypothesis diagnosis (never spoiling answers upfront).
6. **Error Notebook Limited to 4 English Categories (`js/components/mistake-vault.js`):** Needed all 9 categories (`vocab`, `grammar`, `listening`, `reading`, `writing`, `code`, `calculation`, `pcb`, `debugging`).
7. **CEFR vs IELTS Conflation & Missing 21-Skill Competency Matrix:** Needed clear separation of CEFR Level, Estimated Practice Band, XP, and 21-skill competency analytics (7 English · 7 Embedded · 7 PCB).
8. **English × Engineering Buried in Sub-tabs:** Needed a dedicated 15-topic **English × Engineering Studio**.
9. **Project Center Size (4/16):** Needed structured 5 Beginner / 5 Intermediate / 5 Advanced + Capstone catalog with 12-section engineering specifications and hardware-reference disclaimers.
10. **No In-Repo Automated Regression Suite:** Needed `tests/unit-core.test.mjs` and `tests/e2e-regression.py` inside the repository.

## 3. Preservation Contract (Zero-Regression Guarantees)

- Preserve `localStorage` key `lexipath_private_v1` and all existing user progress fields (`completedChapters`, `srs`, `mistakes`, `skills`, `embedded`, `lms`, `studyTime`, `streak`, `customVocab`, `testHistory`).
- Keep all legacy routes (`dashboard`, `academy`, `leaderboard`, `roadmap`, `embedded`, `grammar`, `daily-vocab`, `skills`, `tests`, `club`, `media`, `mistakes`, `settings`) 100% operational alongside new v2.0 routes (`practice`, `tech-english`, `analytics`).
- Keep 100% Offline Mode working with zero mandatory Internet or AI dependencies.
