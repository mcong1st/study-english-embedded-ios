# Embedded Academy — Curriculum Gaps & Technical Upgrade Targets

**Priority:** P0 (Primary Engineering Domain)
**Scope:** 70 Embedded Lessons (`E1–E5`, `B2.1–B2.3`), 50 Coding Labs, 12 Debugging Scenarios, 164 Quiz Questions, 85 Interview QAs.

---

## 1. Structural Gaps Across All 70 Embedded Lessons

1. **No Prerequisite Dependency Graph (`0/70`):** Lessons sit sequentially inside `E1..B2.3` without explicit `prerequisites[]` showing which prior formulas, registers, or lessons must be mastered first.
2. **No Measurable Learning Objectives (`0/70`):** Lessons have short descriptions (`desc`), not measurable engineering outcomes (e.g., *"Calculate TIM2 PSC and ARR from an 84 MHz timer clock for 1 kHz update and verify the APB ×2 multiplier"*).
3. **No In-Lesson Graded Exercises + Detailed Solutions (`0/70`):** `EMBEDDED_LESSON_PAGES.details` includes ungraded `selfCheck` bullet prompts, but learners lack structured L1–L7 exercises with complete step-by-step reasoning and wrong-approach explanations right inside key lessons.
4. **Disconnected Ecosystem (`0/70`):** Lessons do not link directly to the corresponding **16 Calculators**, **12 Debugging Academy cases**, **16 Projects**, or **15 Engineering English topics**.

## 2. Specific Technical & Topic Gaps (Mapped to Section 6 Requirements)

| Section | Topic Area | Current State in Repo | Concrete Gap to Fix |
| :--- | :--- | :--- | :--- |
| **6.1** | Electronics → Firmware Behavior | `e1-l1..e1-l4`, `e1-l12` cover Ohm/KVL/MOSFET/CMOS | Explicitly explain how electrical limits (GPIO sink/source current, `V_IL`/`V_IH` thresholds, I2C pull-up RC rise time, decoupling brownout) directly cause firmware symptoms (false EXTI triggers, I2C NACK, BOR resets). |
| **6.2** | Embedded C Memory & Safety | `e1-l5`, `e1-l6`, `e1-l9`, `e1-l10`, `e1-l13` are solid | Add concrete examples of signed/unsigned integer promotion bugs (`uint16_t` wrap-around timer subtraction `(uint32_t)(now - start) >= timeout`), strict aliasing / alignment pitfalls, and ISR-shared `volatile` + atomic limits. |
| **6.3–6.4** | MCU Arch, Startup, GPIO & Clock | `e2-l1`, `e2-l2`, `e2-l3`, `e2-l12` | Strengthen Reset → Vector Table (`0x08000000` MSP + Reset_Handler) → `.data` copy / `.bss` zero → `SystemInit()` → `main()` explanation and explicit peripheral clock dependency (`RCC->AHB1ENR`/`APB2ENR`) debugging. |
| **6.5** | Timer, Counter & PWM | `e2-l4`, `e2-l14` | Connect directly to `stm32-timer` and `pwm-calc` calculators + `dbg-06-timer-2x` (APB prescaler ×2 trap); add worked dead-time & encoder RPM calculation steps. |
| **6.6** | Interrupt & NVIC | `e2-l7`, `e2-l13` | Contrast **when polling is better than interrupts** (ultra-short deterministic waits, high-frequency events causing interrupt storms) + contrast incorrect vs correct ISR patterns (`HAL_Delay` deadlock, missing `volatile`, non-atomic 64-bit read). |
| **6.7** | DMA & Ring Buffer | `e2-l6`, `e2-l15` (**thin: `3,430 B`**) | Deepen `e2-l15` with producer-consumer lock-free ring buffer head/tail invariants, `DMA_MINC` vs `DMA_PINC` (`dbg-05-dma-silent`), and Cortex-M7 D-Cache coherency (`SCB_InvalidateDCache_by_Addr`). |
| **6.8** | UART / SPI / I2C / CAN (3 Levels) | `e2-l6`, `e2-l8`, `e2-l9`, `e2-l10` | Ensure every protocol covers all 3 levels (Electrical/Physical → Frame/Timing → Firmware/Debugging), fix the **`uart-baud` `OVER8` BRR bug**, and deeply connect CAN bit timing + TEC/REC + Bus-Off + filtering to `can-bit-timing` and `dbg-04-can-busoff`. |
| **6.9** | **Sensor & Peripheral Integration (MISSING DEDICATED DEEP MODULE)** | Scattered across `e2-l5`, `e2-l8`, Capstone | Add a dedicated deep mastery module on **I2C Sensor Integration (`VL53L0X` ToF & `MPU6050` IMU)**: electrical compatibility, XSHUT address-conflict sequencing, init state machine, scaling/calibration, timeout & bus recovery. |
| **6.10** | RTOS & Firmware Architecture | `e4-l1..e4-l8` (`e4-l4`, `e4-l5`, `e4-l6` thin) | Deepen `e4-l5` & `e4-l6` with explicit **Bare-Metal vs RTOS decision matrix**, stack-sizing calculation (`uxTaskGetStackHighWaterMark` + `snprintf` float trap in `dbg-10-rtos-stack`), priority inversion vs Mutex inheritance, and deterministic watchdog supervision (`dbg-12-watchdog-reset`). |
| **6.11** | Debugging & Reliability | `e2-l11`, `e5-l3` (**thinnest: `2,694 B`**), `e5-l5`, `e5-l6` (`3,461 B`), 12 Debug Cases | Deepen `e5-l3` and `e5-l6` to full quality standard; enrich all **12 Debugging Scenarios** with `possibleCauses` differential diagnosis, `prevention` design rules, and direct links to prerequisite lessons & calculators. |
