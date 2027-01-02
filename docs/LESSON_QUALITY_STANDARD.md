# Study Master Academy — Lesson Quality Standard & Gate Rubric

Every upgraded lesson, project, calculator, debugging scenario, and Engineering English module in Study Master Academy must conform to this standard.

---

## 1. The 10-Question Competency Test
Before approving any lesson, verify that a learner who finishes it can answer:
1. What fundamental knowledge is required?
2. What is the actual internal operating principle?
3. Why does this principle work physically/mathematically?
4. What real engineering problem does it solve?
5. Where is it used in real hardware/firmware products?
6. What calculations or trade-offs drive design decisions?
7. What mistakes happen in real labs/production?
8. How are those mistakes detected (registers, DMM, oscilloscope, logic analyzer)?
9. How does the learner verify their implementation works?
10. What can the learner build, calculate, or debug independently afterward?

## 2. Standard 11-Section Lesson Blueprint
1. **Learning Objectives** — Measurable verbs (*Calculate, Derive, Configure, Diagnose, Verify*; never vague *"Understand X"*).
2. **Prerequisites & Links** — Required prior lessons, formulas, calculators, and next steps.
3. **Fundamental Theory** — First principles, architecture, parameters, equations, assumptions, limitations, trade-offs.
4. **Engineering Analysis** — How engineers frame constraints, compare alternatives, and judge acceptability.
5. **Worked Examples** — Problem statement, givens, assumptions, full step-by-step math with SI units, engineering interpretation, and common traps.
6. **Practical Application** — Realistic hardware/firmware scenario, components, test procedure, failure conditions.
7. **Common Mistakes** — Symptom, root cause, consequence, detection method, fix, and prevention rule.
8. **Exercises (L1–L7 Cognitive Levels)** — Recall (`L1`), Principle (`L2`), Calculation (`L3`), Analysis (`L4`), Implementation (`L5`), Debugging (`L6`), Design Decision (`L7`).
9. **Detailed Solutions** — Exact answer, step-by-step reasoning, common wrong approaches, evaluation criteria.
10. **Engineering Checklist** — Actionable bench/review checklist used during real implementation.
11. **Verified References** — Official datasheets, Reference Manuals (e.g., ST `RM0008`/`RM0090`, ARM TRM), App Notes (`SLVA477B`, `AN2834`, `UM10204`), and IPC standards (never fabricated).

## 3. 100-Point Content Quality Gate

| Criterion | Weight | Minimum Pass Requirement |
| :--- | :---: | :--- |
| Technical Accuracy | 25 | ≥ **22/25** and **0 critical technical errors** |
| Fundamental Understanding & Depth | 20 | — |
| Engineering Application | 20 | ≥ **15/20** |
| Examples & Step-by-Step Explanation | 10 | — |
| Exercises & Detailed Solutions | 15 | ≥ **11/15** |
| References & Internal Consistency | 10 | — |
| **Total Score** | **100** | **≥ 85/100** |

### Classification Tiers
- **Grade A (85–100, 0 critical errors):** Meets professional mastery standard; retain or apply minor polish.
- **Grade B (75–84):** Solid technical foundation; upgrade depth, prerequisites, exercises, and cross-links.
- **Grade C (60–74):** Insufficient explanation, worked math, or practical verification; requires substantive rewrite.
- **Grade D (< 60 or any critical technical error):** Fails quality gate immediately; fix as top P0 priority.

## 4. Technical Accuracy & Source Discipline
- Distinguish explicitly between **general engineering principles**, **manufacturer-specific behavior** (naming exact family, e.g., `STM32F407` `RM0090`), **assumptions**, and **simplified teaching examples**.
- When valid engineering conventions differ (e.g., SAR ADC `LSB = V_ref / 2^N` vs `V_ref / (2^N - 1)`), explain both clearly instead of hiding one.
- Never fabricate datasheet numbers, register bitfields, URLs, or unverified test claims.
