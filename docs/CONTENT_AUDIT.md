# Study Master Academy — Content Quality & Reference Audit

**Audit Date:** 2027-01-02

## 1. Quantitative Content Inventory (v1.0.34 Baseline)
- **English Academy:** 6 Phases / 24 chapters (`A0 → IELTS 8.0+`), 14 Grammar library modules, **3,959 vocabulary entries** (including 84 curated contextual items across 6 Band Tracks `A0–3.5` → `8.5`), full IELTS/TOEIC Listening & Reading sets, Speaking & Writing studios.
- **Embedded Systems Academy:** 70 lessons, 50 hand-coding labs, 164 technical quiz questions, 85 interview QAs, 30 standardized curriculum topics, 6 full 11-section hardware labs, 32 official manufacturer documentation references.
- **PCB Design Academy:** 12 structured levels (36 chapters), 2·4·6·8-layer stackup blueprints, 4 EDA tool guides (Altium, KiCad, EasyEDA, OrCAD/Allegro), 26-point Gerber DFM checklist, 28 standardized curriculum topics, 6 full 11-section PCB labs.
- **Integrated Practice & Projects:** 22 multi-type exercises (7 types, 6 adaptive difficulty levels), 4 projects (expanded to 16 in v2.0), 8 datasheet reading labs + 12 engineering communication labs (expanded to 15 full English × Engineering modules in v2.0).

## 2. Technical Accuracy & Content Standards Enforced
1. **Official Reference Grounding:**
   - **IELTS / English:** IELTS.org, British Council, IDP IELTS, Cambridge English Assessment Criteria, Oxford 3000/5000, Coxhead Academic Word List.
   - **Embedded:** ARM Cortex-M Technical Reference Manuals (TRM), STMicroelectronics STM32 Reference Manuals (`RM0008`, `RM0090`) & Datasheets, FreeRTOS official documentation, Bosch CAN 2.0B specification.
   - **Electronics & PCB:** IPC-2221A / IPC-2152 trace current standards, Texas Instruments & Analog Devices Application Notes (`SLVA477B`, `MT-031`, `AN-1142`), Infineon MOSFET switching loss notes, Henry Ott *Electromagnetic Compatibility Engineering*.
2. **Anti-Fabrication & Honesty Rules:**
   - Zero fabricated datasheet specs, register addresses, or official IELTS examiner claims.
   - All IELTS band indicators are explicitly marked as **Estimated Practice Band (Điểm luyện tập ước lượng)** and kept strictly separate from **CEFR Stages** and **XP**.
   - Browser microphone recording is explicitly labeled for **self-assessment playback** (no fabricated accent score).
   - Engineering Calculators state exact formulas, SI units, physical assumptions (e.g., copper ambient temp `25 °C`, IPC-2221 empirical constants, ideal switch transitions), and engineering limitations.
   - Capstone Project hardware (`STM32F103C8T6`, `STM32F407VET6`, `VL53L0X`, `MPU6050`, `JDY-23A`, `TB6612FNG`) is explicitly marked as a **reference bill of materials** requiring datasheet verification before fabrication.
   - Manufacturer documentation links point to official portals with document IDs — no unauthorized verbatim redistribution of copyrighted manuals.

## 3. Content Gaps Remediated in v2.0.0
- Replaced stale v25 counts in `js/components/settings.js` and `README-BUILD-IPA.md`.
- Added 18 Vietnamese-targeted Minimal Pairs, Stress & Connected Speech drills + IELTS Writing Task 1/2 Outline Builders.
- Added 12 real-world Embedded Debugging scenarios with progressive clues (problem → logs → hypothesis → guided steps → verified root cause).
- Added 16 standardized Engineering Calculators with formula derivation, assumptions, and limits.
- Added 15 unified English × Engineering modules and expanded Project Center from 4 → 16 structured projects.
