# Study Master Academy — Content Mastery Upgrade Roadmap (Controlled Batches)

**Baseline:** `v2.0.0` (Phase 1 Content Audit Complete)
**Execution Discipline:** Small, technically verified batches; automated unit + Playwright regression tests after every batch; zero loss of user progress or working v2.0.0 features.

---

## Batch 1 — P0 Critical Technical Fixes, 16 Calculators Mastery & 12 Debugging Academy Depth
**Target Files:** `js/data/engineering-calculators-v36.js`, `js/data/embedded-debugging-v36.js`, `js/components/practice-center.js`, `tests/unit-core.test.mjs`
1. **Fix Critical Technical Error E1 (`uart-baud`):** Implement exact STM32 RM0090 §30.3.4 `OVER8` BRR encoding (`(mantissa << 4) | (frac & 0x07)` with bit 3 = `0`) vs `OVER16` (`round(f_PCLK / Baud)`), and add unit test assertions proving exact Hex BRR for both modes!
2. **Fix Technical Convention Discrepancy E2 (`adc-resolution`):** Explicitly present ST AN2834 SAR step definition `LSB = V_ref / 2^N` alongside endpoint scaling `V_ref / (2^N - 1)` and explain why both appear in datasheets/textbooks.
3. **Elevate All 16 Calculators to Grade A (≥ 88/100):** Add `principle`, `variables[]` (every symbol + SI unit), step-by-step `workedExample`, `designUsage`, and clickable links to related Embedded/PCB lessons & Debug cases; render cleanly in `practice-center.js`.
4. **Elevate All 12 Debugging Scenarios to Grade A (≥ 88/100):** Add `possibleCauses[]` (differential diagnosis before narrowing), `prevention[]` (concrete firmware/hardware design rules to prevent recurrence), and `relatedLessons` / `relatedCalculators` links.

---

## Batch 2 — P0 Curriculum Graph, Prerequisites, Objectives & Deepening Weak Embedded/PCB Lessons
**Target Files:** `js/data/curriculum-mastery-map-v37.js` [NEW], `js/data/embedded-textbook-*.js` (targeted enrichment of thin Grade C lessons + Sensor Integration VL53L0X/MPU6050), `js/components/embedded-view.js`
1. **Unified Prerequisite & Cross-Link Knowledge Graph (`curriculum-mastery-map-v37.js`):**
   - Maps all **70 Embedded lessons** and **12 PCB levels** to: measurable `learningObjectives[]`, `prerequisites[]`, `engineeringChecklist[]`, `relatedCalculators[]`, `relatedDebugCases[]`, `relatedProjects[]`, `relatedEngTech[]`, and **in-lesson L1–L7 graded check exercises with detailed solutions & common-wrong-approach explanations**!
   - Non-destructive overlay rendered seamlessly inside `embedded-view.js` (zero schema break, 100% backward compatible with `store.js` v2!).
2. **Deepen All 10 Thin Grade C Embedded Lessons (`e5-l3`, `e3-l10`, `e2-l15`, `e4-l4`, `e4-l5`, `e4-l6`, `e5-l6`, `b2-l8`, `b2-l9`, `b2-l11`):** Expand missing first-principles math, Bare-Metal vs RTOS trade-offs, worked calculations, and troubleshooting depth so all cross the ≥ 85/100 Quality Gate.
3. **Add Deep Sensor Integration Module (Section 6.9) & PCB Circuit/MCU Hardware Bridges (Sections 7.1, 7.5, 7.8, 7.9):** VL53L0X ToF + MPU6050 I2C integration (XSHUT address sequencing, scaling, calibration, bus recovery), crystal load-cap formula `C_L1 = C_L2 = 2×(C_L - C_stray)`, critical trace length `L_crit`, and continuity/current-limited bring-up table.

---

## Batch 3 — P0 Project Center (16 Projects 16-Section Standard + Capstone 2S LiPo/CAN/VL53L0X/TB6612FNG Alignment)
**Target Files:** `js/data/projects-catalog-v36.js`, `js/data/academy-labs-projects-v34.js`, `js/components/academy-hub.js`
1. **Upgrade All 15 Non-Capstone Projects from Grade C → Grade A (≥ 86/100):**
   - Replace every generic 1-line placeholder in `calculations` with **real worked numerical circuit & firmware calculations** (exact resistors, currents, power dissipation, PSC/ARR, ADC LSB, CAN bit timing, trace widths with units and assumptions).
   - Add all 16 Section-8 elements cleanly: Problem Statement, Measurable Learning Objectives, Prerequisite Lessons, System Requirements, Text/SVG Block Diagram, Hardware Architecture, Component Selection Reasoning, Worked Circuit Calculations, Firmware Architecture, Implementation Stages, Testing Procedure, Debugging Scenarios, Expected Results, Common Failure Modes, Engineering Review Checklist, and Possible Improvements.
2. **Align & Deepen Capstone (`proj-l4-capstone` — Digital Dashboard & Embedded Safety System):**
   - Align hardware reference cleanly with **STM32F103 + STM32F407 · CAN 500 kbit/s · VL53L0X · JDY-23A BLE · SPI TFT · TB6612FNG · 2S LiPo (6.0–8.4V)** (explicitly preserving reference-configuration honesty!).
   - Teach all 8 engineering decisions: why 2 nodes, why CAN, exact 500 kbps CAN bit timing derivation for both F103 (36 MHz APB1) & F407 (42 MHz APB1), VL53L0X init & XSHUT address handling, JDY-23A frame/CRC validation, TB6612FNG motor safety & deadman timeout, 2S LiPo stall voltage-sag & brownout protection, and end-to-end integration test procedure.

---

## Batch 4 — P1 Engineering English Mastery & L1–L7 Exercise Bank Expansion
**Target Files:** `js/data/english-engineering-bridge-v36.js`, `js/components/eng-bridge-view.js`, `js/data/academy-exercises-v34.js`, `js/components/exercise-engine.js`
1. **Elevate All 15 Engineering English Topics to Grade A (≥ 86/100):**
   - Enrich every technical vocabulary entry with `wordFamily`, `collocations`, `exampleSentence`, and `commonMisuse`.
   - Add a **Datasheet / Register / Timing Diagram Interpretation Box** to every topic (`Min/Typ/Max`, `t_SU/t_H`, `RC_W1C`, `Absolute Max vs Recommended`).
   - Add direct clickable links from each topic to its corresponding Embedded/PCB lessons, Calculators, and Debugging scenarios.
2. **Expand L1–L7 Embedded & PCB Exercises:** Tag all exercises by cognitive level (`L1`–`L7`), add `commonWrongApproaches`, and add targeted high-value Embedded & PCB reasoning/design exercises covering Timer/CAN/DMA/MOSFET/Buck/Return-Path/VL53L0X.

---

## Batch 5 — Final Validation, `docs/CONTENT_UPGRADE_REPORT.md`, Live Deploy & Release
1. Run expanded `node --test tests/unit-core.test.mjs` + `python3 tests/e2e-regression.py` (Desktop `1440×900` & iPhone `390×844`, `0` errors, `0px` overflow).
2. Generate honest `docs/CONTENT_UPGRADE_REPORT.md` documenting exact counts inspected, before/after A/B/C/D distributions, technical errors fixed, tests run, and any remaining weaknesses.
3. Deploy live to Cloud Run (`study-en-emb`) and publish verified GitHub Release (`v2.1.0`: `.ipa`, `.exe`, `.zip`).
