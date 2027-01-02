# Engineering English — Curriculum Gaps & Technical Mastery Targets

**Priority:** P1 (Reinforces Embedded & PCB Mastery)
**Scope:** 15 Core Topics (`english-engineering-bridge-v36.js`), 8 Datasheet Labs + 12 Communication Labs (`dual-track-bridge.js`).

---

## 1. Current Baseline Assessment
- All 15 required engineering topics exist (`Microcontrollers`, `Registers`, `Interrupts`, `Timers`, `DMA`, `UART`, `SPI`, `I2C`, `CAN`, `ADC`, `PWM`, `Power Supply`, `PCB Layout`, `Signal Integrity`, `EMI/EMC`).
- Each topic has 4 technical terms (`word`, `ipa`, `en`, `vi`), an original bilingual technical excerpt, official manufacturer reference URL, 2 English comprehension questions, a technical writing prompt + Band 7.5+ sample, and an interview prompt.
- **Average Current Score:** ~74/100 (Grade B/C — needs deeper lexical precision & tighter linkage to Embedded/PCB lessons).

## 2. Specific Gaps to Remediate (Mapped to Section 10 Requirements)

1. **Incomplete Technical Vocabulary Schema:** Every term currently has `{ word, ipa, en, vi }`, **missing**:
   - `wordFamily` (e.g., `assert (v) / assertion (n) / deassert (v)`)
   - `collocations` (e.g., `assert Chip Select`, `deterministic latency`, `quiescent current`)
   - `exampleSentence` (authentic datasheet / firmware review sentence)
   - `commonMisuse` (how learners or non-native engineers misuse the term — e.g., confusing *latency* vs *throughput*, *assert* vs *set HIGH* for active-low signals, *creepage* vs *clearance*).
2. **Missing Register / Timing Diagram / Specification Interpretation Drills:** Add a focused **"Datasheet Spec / Timing / Register Reading Note"** block to each of the 15 topics showing how engineers parse real tables (e.g., `Min / Typ / Max`, `Absolute Maximum Ratings` vs `Recommended Operating Conditions`, `Active-Low nCS / NRST`, `t_SU` setup time vs `t_H` hold time, `RC_W1C` write-1-to-clear register access codes).
3. **No Direct Cross-Links to Embedded & PCB Lessons / Calculators / Debugging Cases:** Every one of the 15 Engineering English topics must link directly to its matching Embedded lessons, PCB levels, Calculators, and Debugging scenarios so terminology reinforces live engineering practice instead of sitting isolated.
4. **Writing & Troubleshooting Communication Structure:** Upgrade each topic's technical writing & interview prompt with explicit engineering communication templates (*Symptom → Measurement Evidence → Root Cause → Verification Fix*).
