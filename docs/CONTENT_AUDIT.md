# Study Master Academy — Comprehensive Content Audit (Baseline v2.0.0)

**Audit Date:** 2027-01-02
**Baseline:** `v2.0.0` (`study-english-vn` + `mcong1st/study-english-embedded-ios`)
**Quality Gate Standard:** Total ≥ **85/100** (`Accuracy ≥ 22/25`, `Application ≥ 15/20`, `Exercises & Solutions ≥ 11/15`, **0 critical technical errors**).

---

## 1. Content Storage & Rendering Architecture (Verified in Source)

| Domain | Data Files (`js/data/`) | Rendering Components (`js/components/`) | Persistence (`js/store.js` v2) |
| :--- | :--- | :--- | :--- |
| **Embedded Lessons (70)** | `embedded-data.js` (index), `embedded-deep-theory.js` (`lessons[id]`), `embedded-lesson-pages.js` (`details[id]`), `embedded-textbook-{e1,e2,e3,e4e5,b2}.js` (`EMBEDDED_TEXTBOOK[id]`) | `embedded-view.js` | `embedded.lessons`, `lms.bookmarks`, `lms.notes` |
| **Embedded Labs (50), Quiz (164), Interview (85), Handbooks (22)** | `embedded-coding-labs.js`, `embedded-labs-v31.js`, `embedded-interview-quiz.js`, `embedded-v24/v25/v28-pack.js`, `embedded-official-library.js` | `embedded-view.js` | `embedded.labsDone`, `embedded.quizSolved`, `embedded.interviewDone` |
| **PCB Academy (12 Levels / 36 Chapters + Stackups + Capstone)** | `embedded-pcb-academy.js`, `embedded-pcb-stackups.js`, `embedded-pcb-stackup-deep.js`, `embedded-pcb-textbook-1.js`, `embedded-pcb-textbook-2.js`, `embedded-pcb-practice-v31.js` | `embedded-view.js` (`tab: 'pcb'`) | `embedded.pcbChecks` |
| **Practice Center (16 Calculators + 12 Debug + 22 Exercises)** | `engineering-calculators-v36.js`, `embedded-debugging-v36.js`, `academy-exercises-v34.js` | `practice-center.js`, `exercise-engine.js` | `lms.debugSolved`, `lms.exerciseAttempts`, `mistakes` |
| **Project Center (16 Projects + 12 Practical Labs)** | `academy-labs-projects-v34.js`, `projects-catalog-v36.js` | `academy-hub.js` | `lms.labChecks`, `lms.projectMilestones` |
| **Engineering English (15 Topics + 8 Datasheet + 12 Comm Labs)** | `english-engineering-bridge-v36.js`, `dual-track-bridge.js` | `eng-bridge-view.js`, `skills-studio.js` | `lms.engBridgeDone`, `embedded.datasheetDone` |
| **English / IELTS (24 Chapters + 3,959 Vocab + 4 Skills)** | `curriculum-stages-*.js`, `english-foundation-v32.js`, `ielts-daily-band-packs-v35.js`, `english-pronunciation-writing-v36.js`, `skills-data*.js`, `exam-*.js` | `roadmap.js`, `daily-vocab.js`, `ielts-band-vocab-studio.js`, `skills-studio.js`, `tests-view.js` | `completedChapters`, `srs`, `lms.bandVocabDone`, `lms.pronunciationDone`, `lms.writingRevisions`, `testHistory` |

---

## 2. Critical Technical Errors & Discrepancies Found (Immediate P0 Fixes)

| # | Location | Severity | Exact Technical Finding |
| :--- | :--- | :--- | :--- |
| **E1** | `js/data/engineering-calculators-v36.js` (`uart-baud`, line 330) | **CRITICAL (FAILS GATE)** | For STM32 `OVER8` (`os = 8`), `brrInt = Math.round(divIdeal * 8)` computes the wrong register encoding. Per ST **RM0090 §30.3.4**, in `OVER8=1` mode `BRR[3]` MUST be kept `0`, `BRR[2:0]` holds the 3-bit fraction (1/8ths), and `BRR[15:4]` holds the mantissa (`BRR = (mantissa << 4) | (frac & 0x07)`). |
| **E2** | `js/data/engineering-calculators-v36.js` (`adc-resolution`) | **High (Convention Conflict)** | Silently uses `LSB = V_ref / (2^N - 1)` without disclosing ST **AN2834** SAR transition step definition `LSB = V_ref / 2^N` (`V_ref / 4096` for 12-bit, max code `4095` at `V_ref - 1 LSB`). Must explain both conventions transparently. |
| **E3** | `js/data/academy-labs-projects-v34.js` (`proj-l4-capstone`) | **High (Design Alignment)** | Capstone spec lists generic `12–24V H-Bridge + TPS54302 5V/3A` instead of aligning with the documented 2-node reference integration (**STM32F103 + STM32F407 · CAN 500 kbit/s · VL53L0X · JDY-23A BLE · SPI TFT · TB6612FNG · 2S LiPo 6.0–8.4V**) and lacks worked CAN bit-timing, 2S LiPo stall sag analysis, VL53L0X XSHUT address management, and TB6612FNG deadman timeout logic. |
| **E4** | `js/data/projects-catalog-v36.js` (`proj-b-02` .. `proj-a-05`, 12 projects) | **High (Placeholder Formula)** | The `calculations` field on 12 projects is a 1-line generic template string rather than real worked numerical circuit/firmware calculations with units and assumptions. |

---

## 3. Portfolio-Wide Quality Gate Assessment (100-Point Rubric)

| Content Group | Count | Grade A (≥85) | Grade B (75–84) | Grade C (60–74) | Grade D (<60 / Err) | Primary Deficiencies |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Embedded Lessons (`E1–E5`, `B2.1–B2.3`)** | 70 | 0 | 60 | 10 | 0 | Strong core chapters/diagrams/worked examples (`avg 3.9 KB` textbook + deep theory + detail page), **but 0/70 have formal prerequisites, measurable objectives, graded in-lesson exercises+solutions, or cross-links to Calculators/Debug/Projects**; 10 lessons are thin (`2.7–3.4 KB`). |
| **PCB Academy Levels (`pcb-l1`..`pcb-l12`)** | 12 | 4 | 8 | 0 | 0 | Very deep textbook prose (`15.5–18.8 KB`/level) with SVGs & spec tables, **but lacks explicit prerequisites to Circuit Fundamentals & MCU Minimum System, lacks measurable objectives, graded in-lesson exercises+solutions, and calculator/project links**. |
| **Engineering Projects (`proj-*`)** | 16 | 0 | 1 | 15 | 0 | `proj-l4-capstone` (`10.9 KB`) is Grade B (needs 2S LiPo/TB6612FNG/VL53L0X/JDY-23A decision depth). Other **15 projects are Grade C (`1.4–1.7 KB`)** lacking worked circuit math, prerequisite lessons, block diagrams, failure modes, and debugging links. |
| **Engineering Calculators (`engineering-calculators-v36.js`)** | 16 | 0 | 14 | 1 | 1 | `uart-baud` is **Grade D** (critical `OVER8` BRR bug); `adc-resolution` is **Grade C** (convention omission). Remaining 14 are **Grade B** (~78/100): accurate math + assumptions/limitations, missing `principle`, explicit `variables` definitions, `workedExample`, and `designUsage`. |
| **Debugging Scenarios (`embedded-debugging-v36.js`)** | 12 | 0 | 12 | 0 | 0 | Accurate real-world faults with progressive hints (~80/100 Grade B); missing structured `possibleCauses` differential diagnosis, `prevention` design rules, and lesson/calculator links. |
| **Engineering English (`english-engineering-bridge-v36.js`)** | 15 | 0 | 9 | 6 | 0 | Good authentic bilingual excerpts (~74/100); missing `wordFamily`, `collocations`, `exampleSentence`, `commonMisuse` on technical vocab and missing cross-links to Embedded/PCB lessons. |
| **Multi-Type Exercises (`academy-exercises-v34.js`)** | 22 | 12 | 10 | 0 | 0 | High quality (7 types, derivations, references), but volume for Embedded (8) & PCB (9) is thin relative to 70+12 lessons and lacks L1–L7 cognitive level tagging & common-wrong-approach notes. |
| **English / IELTS Core (P2 — Maintain)** | 24 ch + 84 band + 3,959 vocab | 20 | 4 | 0 | 0 | Already strong (`A0→8.5` progression, Pronunciation 18 Minimal Pairs, Writing Analyzer, full mock exams). Maintain stability; do not over-expand. |

---

## 4. Lesson-by-Lesson Summary Assessment (Embedded 70 & PCB 12)

### 4.1 Embedded Academy (70 Lessons — Group Assessment)
- **Phase E1 (`e1-l1`..`e1-l14`, 14 lessons):** Core electronics & C fundamentals (`3.6–4.9 KB` textbook + diagram + `handCode` + `pitfalls`). **Score: 78–83/100 (Grade B).** Gap: missing formal `prerequisites`, `learningObjectives`, L1–L6 exercises+solutions, and calculator links (`ohms-law`, `voltage-divider`, `rc-filter`, `led-resistor`, `mosfet-loss`).
- **Phase E2 (`e2-l1`..`e2-l15`, 15 lessons):** ARM Cortex-M, Clock Tree, GPIO, Timer/PWM, ADC, UART, NVIC, I2C, SPI, CAN, Debug, Flash Wait States, DMA. **14 lessons Grade B (78–84/100); `e2-l15` (DMA Double-Buffer, `3,430 B`) Grade C (72/100).** Major curriculum gap: **No dedicated Sensor & Peripheral Integration lesson** (VL53L0X / MPU6050 initialization, I2C address/XSHUT, scaling, calibration, error handling).
- **Phase E3 (`e3-l1`..`e3-l11`, 11 lessons):** Hardware & PCB bridge. **10 lessons Grade B (77–82/100); `e3-l10` (PDN `Z_target`/SRF/Anti-resonance, `3,153 B`) Grade C (71/100).** Needs explicit cross-links to PCB Academy `pcb-l1`..`pcb-l12` and Calculators (`buck-converter`, `pcb-trace-width`, `voltage-drop`).
- **Phase E4 (`e4-l1`..`e4-l9`, 9 lessons):** Layered Architecture, FreeRTOS Tasks/Queues/Mutex/Timers/Heap, Toolchain, Logging/Unit Test, PID. **6 lessons Grade B (77–81/100); `e4-l4` (`3,410 B`), `e4-l5` (`3,483 B`), `e4-l6` (`3,224 B`) Grade C (71–74/100).** Needs explicit bare-metal vs RTOS decision framework & stack-sizing calculation examples.
- **Phase E5 (`e5-l1`..`e5-l7`, 7 lessons):** ESP-IDF, Bootloader, Low-Power/IWDG/HardFault, BLE, HardFault anatomy, Safety BOR/IWDG/WWDG. **5 lessons Grade B (76–80/100); `e5-l3` (`2,694 B` — 4 major topics compressed into 1 short lesson) and `e5-l6` (`3,461 B`) Grade C (67–73/100).**
- **Phase B2.1–B2.3 (`b2-l1`..`b2-l14`, 14 lessons):** Embedded Linux & Automotive. **11 lessons Grade B (76–80/100); `b2-l8` (`3,295 B`), `b2-l9` (`3,311 B`), `b2-l11` (`3,213 B`) Grade C (72–74/100).**

### 4.2 PCB Design Academy (12 Levels — Individual Assessment)
| Level ID | Title Summary | Bytes | Score | Grade | Primary Gap to Reach ≥ 88/100 (Grade A) |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `pcb-l1` | 7-Step Flow & Schematic ERC (IPC-2612) | 17.6 KB | 84 | B | Add prerequisites (`e1-l1`, `e1-l7`), measurable objectives, graded ERC exercise & checklist |
| `pcb-l2` | Component Selection & BOM Traps (DC Bias, `I_sat`) | 17.1 KB | 86 | A | Minor: add direct calculator links (`capacitor-calc`, `buck-converter`) & graded exercise |
| `pcb-l3` | IPC-7351 Footprint Design & QFN Verification | 18.9 KB | 86 | A | Minor: add prerequisite link + practical inspection checklist |
| `pcb-l4` | Component Floorplanning & Partitioning | 18.1 KB | 85 | A | Minor: connect directly to Capstone 4-layer floorplan |
| `pcb-l5` | DRC Rules: IPC-2221, Clearance/Creepage, Via | 15.9 KB | 83 | B | Link to `pcb-trace-width` & `voltage-drop` calculators + add L3/L4 calculation exercises |
| `pcb-l6` | Power Supply Design: LDO, Buck Hot Loop, Protection | 15.5 KB | 84 | B | Expand startup/inrush & reverse polarity P-MOSFET math + link `buck-converter` & `mosfet-loss` |
| `pcb-l7` | Digital & Logic Circuits: 33Ω Termination, Level Shift | 16.0 KB | 82 | B | Add MCU Minimum System link (NRST, BOOT0, HSE crystal load caps `C_L`) & input protection |
| `pcb-l8` | Analog & Precision Sensing: Kelvin, Anti-Aliasing | 16.5 KB | 85 | A | Minor: link to `voltage-divider`, `rc-filter`, `adc-resolution` calculators |
| `pcb-l9` | RF & 50Ω Antenna Keepout, CPWG, Pi-Network | 17.2 KB | 83 | B | Distinguish ordinary low-speed vs RF/high-speed constraints clearly + add BLE JDY-23A link |
| `pcb-l10` | EMI/EMC 7 Golden Rules & Return Path | 16.8 KB | 84 | B | Connect to `ee-15-emi-emc` + add return-current discontinuity diagnostic exercise |
| `pcb-l11` | Multilayer 4–6L Stackup, Impedance, 3W | 16.0 KB | 82 | B | Add PDN impedance/ground bounce explanation + explicit assumptions for 3W rule |
| `pcb-l12` | Gerber/Drill/BOM/CPL, DFM & 4-Step Bring-up | 16.4 KB | 84 | B | Expand continuity + current-limited power-on bring-up test table & functional verification checklist |
