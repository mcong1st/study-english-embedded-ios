# PCB & Electronics Academy — Curriculum Gaps & Hardware Engineering Targets

**Priority:** P0 (Primary Hardware Domain)
**Scope:** 12 PCB Academy Levels (`pcb-l1`..`pcb-l12`, 36 chapters), Stackup Studio (2·4·6·8L), 26-Point Gerber Checklist, 6 Practical PCB Labs, 16 Engineering Calculators.

---

## 1. Strengths Verified in Current Codebase
- All 12 levels in `embedded-pcb-academy.js` + `embedded-pcb-textbook-{1,2}.js` already contain rich Vietnamese technical prose (`15.5–18.8 KB`/level), custom SVGs, component spec tables, worked examples, real-world debug cases, and manufacturer/IPC references.
- Stackup Studio (`embedded-pcb-stackup-deep.js`) thoroughly documents 2, 4, 6, and 8-layer stackups.

## 2. Specific Technical & Pedagogical Gaps (Mapped to Section 7 Requirements)

| Section | Hardware Topic | Current State in Repo | Concrete Gap to Fix |
| :--- | :--- | :--- | :--- |
| **7.1** | Circuit Fundamentals Entry Gate | Lives in Embedded `e1-l1..e1-l3`, not formally linked as PCB prerequisites | Explicitly map **Thévenin/Norton equivalents** (why `R_th = R1‖R2` drives SAR ADC settling error!), KVL/KCL, RC/RL transient (`5τ`) & frequency response (`-3 dB`, `-20 dB/dec`) as PCB prerequisites with direct links to `voltage-divider`, `rc-filter`, and `capacitor-calc`. |
| **7.2** | Component Engineering | `pcb-l2` is strong (DC Bias, `I_sat`, derating) | Add explicit **crystal/oscillator selection** (`C_L1 = C_L2 = 2×(C_L - C_stray)`, ESR / gain margin `GM ≥ 5`) and MOSFET `R_DS(on)` hot-temperature derating (`1.4–1.8×` at `125 °C`) linked to `mosfet-loss`. |
| **7.3** | Analog & Digital Circuit Design | `pcb-l7` (Digital) & `pcb-l8` (Analog) | Strengthen **digital input protection** (series resistor + clamping diodes / TVS), **reset & level-shifting circuits** (BSS138 bidirectional I2C shifter), and **comparator hysteresis** to avoid oscillation on noisy sensor thresholds. |
| **7.4** | Power Electronics | `pcb-l6` covers LDO & Buck Hot Loop | Add quantitative **startup/inrush current** (`I_inrush = C × dV/dt`), **reverse-polarity P-MOSFET gate-Zener protection**, **UVLO divider hysteresis**, and **2S LiPo (6.0–8.4V) voltage sag under motor stall** bridging directly into the Capstone. |
| **7.5** | **MCU Minimum System Hardware Design** | Split between Embedded `e3-l2` and `pcb-l1`/`pcb-l7` | Add explicit cross-linked MCU hardware checklist inside PCB Academy covering every reason a board fails even when firmware is 100% correct: missing `VDDA`/`VSSA` decoupling, floating `BOOT0`, `NRST` capacitor too large blocking SWD, crystal load cap mismatch, missing `SWDIO`/`SWCLK`/`GND`/`VREF` debug pins. |
| **7.6–7.7** | Schematic & Conditional Layout Rules | `pcb-l1`, `pcb-l4`, `pcb-l5`, `pcb-l11` | Ensure every layout rule (e.g., 3W spacing, analog/digital plane partitioning, thermal relief, via current) states its **physical condition and assumption** rather than presenting absolute dogma. |
| **7.8** | Signal Integrity vs Low-Speed Distinction | `pcb-l10`, `pcb-l11`, `e3-l9`, `e3-l10` | Clearly distinguish **when transmission-line SI rules actually matter** (critical length `L_crit ≈ t_r / (6 × t_pd)` based on **edge rise time `t_r`**, NOT just clock frequency!) vs ordinary low-speed GPIO/I2C boards; deepen PDN target impedance `Z_target = ΔV / ΔI` and ground bounce (`V = L × di/dt`). |
| **7.9** | Manufacturing & Hardware Bring-Up Validation | `pcb-l12` covers Gerber & 4-step bring-up | Add structured **Continuity Test Matrix** (all rails to GND before power-on) + **Current-Limited Bench PSU Bring-Up Procedure** (`I_limit = 100–200 mA`, thermal check, rail voltage tolerance check, SWD IDCODE read) + in-lesson graded exercises. |
| **9** | **16 Engineering Calculators Pedagogical Depth** | Math engine works (except `uart-baud` `OVER8` bug & `adc-resolution` convention note) | Fix `uart-baud` `OVER8` BRR bug, clarify `adc-resolution` `2^N` vs `2^N-1`, and add `principle`, `variables[]`, step-by-step `workedExample`, and `designUsage` to ALL 16 calculators! |
