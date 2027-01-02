# Study Master Academy — Upgrade Roadmap (v2.0.0)

| Milestone | Scope | Key Deliverables | Verification Gate |
| :--- | :--- | :--- | :--- |
| **M0 — Audit** | Read-only repo audit & documentation | `docs/SYSTEM_AUDIT.md`, `FEATURE_MATRIX.md`, `CONTENT_AUDIT.md`, `UPGRADE_ROADMAP.md`, updated `README-BUILD-IPA.md` | All 4 docs verified against live codebase |
| **M1 — Foundation & Sync Safety** | Data safety, schema migration & lossless Cloud Sync | `store.js` (`schemaVersion: 2`, `lexipath_backup_pre_v2`, rollback API, separate CEFR vs Practice Band); `src/firebase-client.js` lossless `mergeSnapshots()` + rebuild `firebase-cloud.bundle.js` | Unit tests for migration, rollback & 12-slice sync merge |
| **M2 — English Academy** | Pronunciation & Writing upgrades | `english-pronunciation-writing-v36.js` (18 Minimal Pairs, Stress, Connected Speech, Mic Playback, Writing Outline Builder + local heuristic analyzer + revision diff) | Playwright interactive checks + zero fake examiner claims |
| **M3 — Embedded Debugging** | 12 Progressive Debugging Scenarios | `embedded-debugging-v36.js` (UART, I2C, SPI, CAN, DMA, Timer, ISR, Buffer Overflow, HardFault, Stack Overflow, Memory Corruption, Watchdog) with step-gated unlock | Hypothesis gating + Error Notebook recording verified |
| **M4 — PCB & Engineering Math** | 16 verified Engineering Calculators | `engineering-calculators-v36.js` (Ohm, Power, Divider, RC, Cap, Resistor Color, LED, MOSFET Loss, Buck, Voltage Drop, IPC-2221 Trace, UART, STM32 Timer, PWM, ADC, CAN Bit Timing) | Unit tests verifying formulas, units & edge-case guards |
| **M5 — Practice Center** | Unified Practice Hub | `practice-center.js` uniting Multi-Type Exercises, 16 Calculators, 12 Debugging Challenges & Code Trace | Playwright Desktop + Mobile UX checks |
| **M6 — Project Center** | 16 Structured Projects + Capstone | `projects-catalog-v36.js` (5 Beginner, 5 Intermediate, 5 Advanced + Digital Dashboard & Safety Capstone with 12-section specs & reference-BOM disclaimer) | Acceptance checklist persistence & SVG checks |
| **M7 — Intelligence & Bridge** | English × Engineering (15 topics), 21-Skill Analytics & 9-Category Error Notebook | `english-engineering-bridge-v36.js`, `eng-bridge-view.js`, `analytics-view.js`, upgraded `mistake-vault.js` | Cross-academy mistake logging & adaptive weak-area checks |
| **M8 — Smooth UI/UX** | Polished transitions, unified 10-item navigation & branding | `css/smooth-v2.css`, updated `index.html`, `app.js`, `dashboard.js`, `settings.js`, `sw.js` (`v36`), **Study Master Academy** branding | Visual inspection Desktop `1440×900` + iPhone `390×844` (`0px` overflow) |
| **M9 — QA & Release** | In-repo test suite, Cloud Run live deploy & v2.0.0 multi-platform packages | `tests/unit-core.test.mjs`, `tests/e2e-regression.py`, Cloud Run deploy, GitHub Release `v2.0.0` (`.ipa`, `.exe`, `.zip`) | All unit + E2E tests green; verified binaries & live health check |

> **Scope Note (User Decision):** AI Tutor (Stage 11) is intentionally excluded from v2.0.0 so the entire platform runs 100% deterministically and offline-first with zero external API keys or fabricated AI feedback.
