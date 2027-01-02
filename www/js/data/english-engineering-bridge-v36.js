window.LexiApp = window.LexiApp || {};

/* ==========================================================================
   Study Master Academy v2.0 — English × Engineering Integration (15 Topics)
   Topics: Microcontrollers, Registers, Interrupts, Timers, DMA, UART, SPI,
   I2C, CAN, ADC, PWM, Power Supply, PCB Layout, Signal Integrity, EMI/EMC.
   Original concise summaries referencing official manufacturer documents.
   ========================================================================== */
(function () {
  const TOPICS = [
    {
      id: 'ee-01-mcu', num: 1, title: 'Microcontrollers (MCU)', badge: 'Architecture',
      docRef: 'ARM Cortex-M4 Technical Reference Manual (r0p1) & ST STM32F407 Datasheet',
      docUrl: 'https://developer.arm.com/documentation/100166/0001/',
      techVocab: [
        { word: 'deterministic', ipa: '/dɪˌtɜː.mɪˈnɪs.tɪk/', en: 'predictable execution timing', vi: 'tất định, thời gian thực thi đoán trước được' },
        { word: 'non-volatile', ipa: '/ˌnɒnˈvɒl.ə.taɪl/', en: 'retains data without power', vi: 'không bay hơi (Flash/EEPROM)' },
        { word: 'peripheral', ipa: '/pəˈrɪf.ər.əl/', en: 'on-chip hardware module', vi: 'ngoại vi tích hợp' },
        { word: 'bus matrix', ipa: '/bʌs ˈmeɪ.trɪks/', en: 'interconnect fabric between masters and slaves', vi: 'ma trận bus kết nối lõi và bộ nhớ' }
      ],
      excerptEn: 'A microcontroller integrates a processor core, non-volatile Flash memory, volatile SRAM, and dedicated peripherals onto a single silicon die. Unlike general-purpose microprocessors, an MCU prioritizes deterministic real-time latency and low standby power consumption.',
      excerptVi: 'Vi điều khiển tích hợp lõi CPU, bộ nhớ Flash không bay hơi, SRAM bay hơi và các ngoại vi chuyên dụng trên cùng một chip silicon. Khác với vi xử lý đa dụng, MCU ưu tiên độ trễ thời gian thực tất định và dòng tiêu thụ chế độ chờ thấp.',
      quiz: [
        { q: 'Which memory inside an MCU retains firmware after power is removed?', opts: ['SRAM', 'Non-volatile Flash', 'CPU Register R0', 'Stack Pointer'], ans: 1, exp: 'Flash is non-volatile memory; SRAM and CPU registers lose contents when power is removed.' },
        { q: 'What is a primary design priority of an MCU over a desktop CPU?', opts: ['Deterministic real-time response', 'Multi-gigabyte virtual memory', 'PCIe graphics lanes', 'High thermal dissipation'], ans: 0, exp: 'MCUs target predictable real-time control and low power.' }
      ],
      writingPrompt: 'Write 3–4 sentences in English explaining the difference between Flash and SRAM inside an STM32 microcontroller.',
      sampleWriting: 'Inside an STM32 microcontroller, non-volatile Flash memory stores compiled machine instructions and constant lookup tables permanently across power cycles. Conversely, volatile SRAM holds runtime variables, the execution stack, and peripheral buffers, offering fast read-write access at the cost of losing data once power is disconnected.',
      interviewPrompt: 'Explain in 45 seconds how an ARM Cortex-M MCU boots from reset to main().'
    },
    {
      id: 'ee-02-registers', num: 2, title: 'Memory-Mapped Registers (MMIO)', badge: 'Bare-Metal',
      docRef: 'STMicroelectronics RM0090 (Section 2.3 Memory Map & Register Boundaries)',
      docUrl: 'https://www.st.com/resource/en/reference_manual/rm0090-stm32f405415-stm32f407417-stm32f427437-and-stm32f429439-advanced-armbased-32bit-mcus-stmicroelectronics.pdf',
      techVocab: [
        { word: 'memory-mapped', ipa: '/ˈmem.ər.i mæpt/', en: 'addressed like RAM locations', vi: 'ánh xạ vào không gian địa chỉ bộ nhớ' },
        { word: 'atomic', ipa: '/əˈtɒm.ɪk/', en: 'completes in a single indivisible step', vi: 'nguyên tử, không thể bị cắt ngang' },
        { word: 'bitmask', ipa: '/ˈbɪt.mɑːsk/', en: 'binary pattern isolating target bits', vi: 'mặt nạ bit' },
        { word: 'read-modify-write', ipa: '/riːd ˈmɒd.ɪ.faɪ raɪt/', en: '3-step update vulnerable to ISR race', vi: 'đọc-sửa-ghi (dễ xung đột ngắt)' }
      ],
      excerptEn: 'Hardware peripherals are controlled through memory-mapped registers located at fixed addresses. Writing to a Bit Set/Reset Register (BSRR) updates individual GPIO pins atomically, avoiding race conditions inherent in read-modify-write updates to ODR.',
      excerptVi: 'Các ngoại vi phần cứng được điều khiển qua thanh ghi ánh xạ bộ nhớ tại địa chỉ cố định. Ghi vào thanh ghi BSRR giúp đổi từng chân GPIO một cách nguyên tử, tránh xung đột dữ liệu của thao tác đọc-sửa-ghi trên thanh ghi ODR.',
      quiz: [
        { q: 'Why is writing to GPIOx->BSRR safer than GPIOx->ODR |= mask in an interrupt-driven system?', opts: ['BSRR executes atomically without read-modify-write', 'BSRR doubles the CPU clock', 'ODR is read-only', 'BSRR disables all interrupts'], ans: 0, exp: 'BSRR sets/resets targeted pins in a single write cycle, preventing ISR clobbering.' },
        { q: 'Which C qualifier prevents the compiler from caching a hardware register read?', opts: ['static', 'volatile', 'inline', 'extern'], ans: 1, exp: 'volatile forces every access to hit the actual memory-mapped register address.' }
      ],
      writingPrompt: 'Explain in English why firmware engineers wrap MMIO pointers with the volatile qualifier.',
      sampleWriting: 'Because memory-mapped hardware registers can change state independently of normal program flow—for example when a UART status flag asserts—declaring register pointers as volatile instructs the compiler to emit an actual load or store instruction on every access rather than optimizing reads away.',
      interviewPrompt: 'Explain the difference between volatile const (read-only status register) and volatile (control register).'
    },
    {
      id: 'ee-03-interrupts', num: 3, title: 'Interrupts & NVIC', badge: 'Real-Time',
      docRef: 'ARM Cortex-M4 Generic User Guide (Section 4.2 Nested Vectored Interrupt Controller)',
      docUrl: 'https://developer.arm.com/documentation/dui0553/latest/',
      techVocab: [
        { word: 'latency', ipa: '/ˈleɪ.tən.si/', en: 'delay between trigger and response', vi: 'độ trễ phản hồi' },
        { word: 'preemption', ipa: '/priːˈemp.ʃən/', en: 'higher priority ISR interrupting a lower one', vi: 'chiếm quyền ưu tiên' },
        { word: 're-entrant', ipa: '/ˌriːˈen.trənt/', en: 'safe to invoke concurrently', vi: 'an toàn khi gọi lồng nhau' },
        { word: 'pending flag', ipa: '/ˈpen.dɪŋ flæɡ/', en: 'status bit indicating waiting event', vi: 'cờ báo sự kiện đang chờ' }
      ],
      excerptEn: 'The Nested Vectored Interrupt Controller (NVIC) automatically stacks key processor registers in hardware, enabling low-latency exception entry. Keeping Interrupt Service Routines short and deferring heavy processing to background tasks prevents missed events.',
      excerptVi: 'Bộ điều khiển ngắt lồng nhau NVIC tự động cất các thanh ghi lõi bằng phần cứng, giúp vào ngắt với độ trễ cực thấp. Giữ hàm phục vụ ngắt (ISR) ngắn gọn và đẩy xử lý nặng ra tác vụ nền giúp tránh bỏ lỡ sự kiện.',
      quiz: [
        { q: 'What happens if an ISR forgets to clear the peripheral pending interrupt flag?', opts: ['The CPU immediately re-enters the ISR in an infinite loop', 'The MCU enters deep sleep', 'The compiler throws a syntax error', 'The flag clears itself after 1 second'], ans: 0, exp: 'An uncleared level-triggered pending flag keeps re-triggering the NVIC upon return.' },
        { q: 'Why should blocking delays like HAL_Delay() never be called inside an ISR?', opts: ['SysTick may be blocked at equal/lower priority, causing deadlock', 'HAL_Delay only works in C++', 'ISRs cannot read Flash', 'It erases SRAM'], ans: 0, exp: 'If the ISR priority is ≥ SysTick priority, SysTick never ticks and HAL_Delay hangs forever.' }
      ],
      writingPrompt: 'Summarize two best practices for writing reliable Interrupt Service Routines in English.',
      sampleWriting: 'To ensure deterministic real-time behavior, an Interrupt Service Routine should execute rapidly by only capturing hardware state, clearing the pending flag, and signaling a foreground task via a queue or semaphore. Developers must never invoke blocking delays or dynamic memory allocation inside an interrupt context.',
      interviewPrompt: 'Explain Preemption Priority vs Subpriority in STM32 NVIC.'
    },
    {
      id: 'ee-04-timers', num: 4, title: 'Hardware Timers & Prescalers', badge: 'Timing',
      docRef: 'STMicroelectronics AN4013 (STM32 Cross-Series Timer Overview)',
      docUrl: 'https://www.st.com/resource/en/application_note/an4013-stm32-crossseries-timer-overview-stmicroelectronics.pdf',
      techVocab: [
        { word: 'prescaler', ipa: '/priːˈskeɪ.lər/', en: 'clock frequency divider', vi: 'bộ chia tần số trước' },
        { word: 'auto-reload', ipa: '/ˈɔː.təʊ rɪˈləʊd/', en: 'top counter value triggering rollover', vi: 'giá trị tự nạp lại (ARR)' },
        { word: 'input capture', ipa: '/ˈɪn.pʊt ˈkæp.tʃər/', en: 'latching counter value on edge event', vi: 'chốt giá trị đếm theo cạnh xung' },
        { word: 'jitter', ipa: '/ˈdʒɪt.ər/', en: 'short-term timing variation', vi: 'nhiễu trôi thời gian' }
      ],
      excerptEn: 'Hardware timers derive accurate periodic events by dividing the peripheral clock through a programmable prescaler before incrementing a counter up to the Auto-Reload Register (ARR). Hardware input capture measures external pulse widths without CPU polling jitter.',
      excerptVi: 'Bộ định thời phần cứng tạo ra các sự kiện định kỳ chính xác bằng cách chia xung nhịp ngoại vi qua bộ prescaler trước khi đếm tới thanh ghi ARR. Chế độ Input Capture đo độ rộng xung ngoài mà không bị trôi thời gian do CPU thăm dò.',
      quiz: [
        { q: 'With a 72 MHz timer clock, PSC = 71, and ARR = 999, what is the update frequency?', opts: ['1 kHz', '10 kHz', '100 Hz', '72 kHz'], ans: 0, exp: '72,000,000 / ((71+1) * (999+1)) = 72,000,000 / 72,000 = 1,000 Hz (1 kHz).' },
        { q: 'Which timer mode accurately measures the RPM of a quadrature motor encoder?', opts: ['Encoder Interface Mode', 'One-Pulse Mode', 'Watchdog Mode', 'Sleep Mode'], ans: 0, exp: 'Hardware Encoder Mode tracks both A/B phase edges and rotation direction automatically.' }
      ],
      writingPrompt: 'Explain in English why hardware timers outperform software for-loop delays.',
      sampleWriting: 'Hardware timers operate independently of the processor core and remain immune to compiler optimization levels or interrupt preemption, whereas software delay loops waste CPU cycles and produce unpredictable timing whenever code changes or interrupts occur.',
      interviewPrompt: 'Walk through how you configure a 1 ms periodic timer on an 84 MHz STM32F4 timer clock.'
    },
    {
      id: 'ee-05-dma', num: 5, title: 'Direct Memory Access (DMA)', badge: 'Performance',
      docRef: 'STMicroelectronics AN4031 (Using the STM32F2/F4/F7 DMA Controller)',
      docUrl: 'https://www.st.com/resource/en/application_note/an4031-using-the-stm32f2-stm32f4-and-stm32f7-series-dma-controller-stmicroelectronics.pdf',
      techVocab: [
        { word: 'offload', ipa: '/ˌɒfˈləʊd/', en: 'shift workload away from CPU', vi: 'giảm tải cho CPU' },
        { word: 'circular buffer', ipa: '/ˈsɜː.kjʊ.lər ˈbʌf.ər/', en: 'wrap-around continuous memory array', vi: 'bộ đệm vòng liên tục' },
        { word: 'bus contention', ipa: '/bʌs kənˈten.ʃən/', en: 'multiple masters competing for memory', vi: 'tranh chấp bus bộ nhớ' },
        { word: 'cache coherency', ipa: '/kæʃ kəʊˈhɪə.rən.si/', en: 'consistency between CPU cache and RAM', vi: 'nhất quán bộ nhớ đệm (Cortex-M7)' }
      ],
      excerptEn: 'A DMA controller transfers blocks of data directly between peripherals and SRAM without CPU intervention per byte. Pairing Circular Mode with Half-Transfer and Transfer-Complete interrupts creates a seamless double-buffered pipeline for ADC sampling or UART streams.',
      excerptVi: 'Bộ điều khiển DMA chuyển thẳng từng khối dữ liệu giữa ngoại vi và SRAM mà không cần CPU can thiệp từng byte. Kết hợp chế độ Circular cùng ngắt Half-Transfer và Transfer-Complete tạo nên đường ống đệm kép mượt mà cho lấy mẫu ADC hoặc luồng UART.',
      quiz: [
        { q: 'Why do engineers use Half-Transfer (HT) and Transfer-Complete (TC) DMA interrupts?', opts: ['To process one half of the buffer while DMA safely fills the other half', 'To halve the ADC resolution', 'To double flash endurance', 'To turn off SRAM'], ans: 0, exp: 'Double-buffering via HT/TC prevents reading memory while DMA is overwriting it.' },
        { q: 'When transferring continuous ADC samples into an array, which increment flags are set?', opts: ['PINC=0, MINC=1', 'PINC=1, MINC=0', 'PINC=0, MINC=0', 'PINC=1, MINC=1'], ans: 0, exp: 'Peripheral ADC_DR is fixed (PINC=0), while destination RAM array advances (MINC=1).' }
      ],
      writingPrompt: 'Describe in English how DMA improves system responsiveness in a sensor-logging firmware.',
      sampleWriting: 'By autonomously transferring multi-channel ADC conversions directly into SRAM, DMA eliminates thousands of per-sample interrupts every second. This frees the processor to execute digital filtering, communication stacks, or enter low-power sleep states between buffer completions.',
      interviewPrompt: 'Explain what happens on Cortex-M7 if D-Cache is enabled and you forget to invalidate cache before reading a DMA RX buffer.'
    },
    {
      id: 'ee-06-uart', num: 6, title: 'UART Asynchronous Serial', badge: 'Protocol',
      docRef: 'STMicroelectronics RM0008 (USART Functional Description)',
      docUrl: 'https://www.st.com/resource/en/reference_manual/rm0008-stm32f101xx-stm32f102xx-stm32f103xx-stm32f105xx-and-stm32f107xx-advanced-armbased-32bit-mcus-stmicroelectronics.pdf',
      techVocab: [
        { word: 'asynchronous', ipa: '/ˌeɪˈsɪŋ.krə.nəs/', en: 'no shared clock wire', vi: 'bất đồng bộ (không dây clock chung)' },
        { word: 'framing error', ipa: '/ˈfreɪ.mɪŋ ˈer.ər/', en: 'missing expected stop bit', vi: 'lỗi khung truyền' },
        { word: 'oversampling', ipa: '/ˌəʊ.vəˈsɑːm.plɪŋ/', en: 'sampling each bit multiple times', vi: 'lấy mẫu nhiều lần mỗi bit' },
        { word: 'flow control', ipa: '/fləʊ kənˈtrəʊl/', en: 'RTS/CTS handshake pausing TX', vi: 'điều khiển luồng phần cứng' }
      ],
      excerptEn: 'UART transmits bytes asynchronously over separate TX and RX lines framed by a low start bit and one or more high stop bits. Because no clock signal is shared, both endpoints must agree on baud rate within roughly ±2% cumulative tolerance to avoid framing errors.',
      excerptVi: 'UART truyền từng byte bất đồng bộ qua hai dây TX và RX tách biệt, đóng khung bằng 1 bit Start mức thấp và 1 hoặc nhiều bit Stop mức cao. Do không có dây clock chung, hai đầu phải thống nhất tốc độ baud với tổng sai số dưới khoảng ±2% để tránh lỗi khung.',
      quiz: [
        { q: 'What triggers a UART Framing Error (FE)?', opts: ['The receiver fails to detect a valid HIGH stop bit at the expected time', 'The TX buffer is empty', 'Both sides use 115200 bps', 'Parity is disabled'], ans: 0, exp: 'Baud mismatch or line noise shifts sampling so the stop bit reads LOW.' },
        { q: 'How many total bits are transmitted per byte in standard 8N1 framing?', opts: ['10 bits', '8 bits', '9 bits', '12 bits'], ans: 0, exp: '1 Start + 8 Data + 0 Parity + 1 Stop = 10 bits per byte.' }
      ],
      writingPrompt: 'Explain in English how UART IDLE Line detection combined with DMA receives variable-length packets.',
      sampleWriting: 'When receiving variable-length serial frames, configuring UART RX in circular DMA mode alongside the IDLE Line interrupt allows hardware to store incoming bytes automatically and notify the CPU only once the line stays idle for one full frame duration.',
      interviewPrompt: 'Why can internal HSI RC oscillators cause UART failures at high temperature?'
    },
    {
      id: 'ee-07-spi', num: 7, title: 'SPI Full-Duplex Synchronous Bus', badge: 'Protocol',
      docRef: 'Analog Devices MT-031 & Motorola SPI Block Guide',
      docUrl: 'https://www.analog.com/en/resources/analog-dialogue/articles/introduction-to-spi-interface.html',
      techVocab: [
        { word: 'full-duplex', ipa: '/ˌfʊl ˈdjuː.pleks/', en: 'simultaneous TX and RX', vi: 'song công toàn phần' },
        { word: 'clock polarity', ipa: '/klɒk pəˈlær.ə.ti/', en: 'idle state of SCK (CPOL)', vi: 'cực tính xung nhịp lúc nghỉ' },
        { word: 'chip select', ipa: '/tʃɪp sɪˈlekt/', en: 'active-low slave enable line', vi: 'chân chọn thiết bị Slave' },
        { word: 'daisy-chain', ipa: '/ˈdeɪ.zi tʃeɪn/', en: 'serial cascaded slave topology', vi: 'nối tiếp chuỗi Slave' }
      ],
      excerptEn: 'Serial Peripheral Interface (SPI) achieves multi-megahertz full-duplex throughput using four push-pull lines: SCK, MOSI, MISO, and an active-low Chip Select per slave. Matching CPOL and CPHA modes between controller and peripheral is mandatory for reliable bit sampling.',
      excerptVi: 'Giao thức SPI đạt tốc độ song công toàn phần hàng chục MHz nhờ 4 đường đẩy-kéo: SCK, MOSI, MISO và 1 chân Chip Select tích cực thấp cho mỗi thiết bị Slave. Khớp đúng chế độ CPOL và CPHA giữa Master và Slave là bắt buộc để chốt bit tin cậy.',
      quiz: [
        { q: 'Why is SPI generally much faster than I2C?', opts: ['SPI uses active push-pull drivers instead of passive pull-up resistors', 'SPI uses fewer wires', 'SPI has built-in ACK bits', 'SPI requires no clock'], ans: 0, exp: 'Push-pull outputs drive rising edges rapidly without RC pull-up rise-time limits.' },
        { q: 'What is a key drawback of SPI when connecting 8 separate sensors?', opts: ['It typically requires 8 separate Chip Select pins (unless daisy-chained)', 'It cannot send 8-bit bytes', 'It is half-duplex only', 'It requires 120 Ω terminators'], ans: 0, exp: 'Each independent SPI slave needs a dedicated CS/NSS line.' }
      ],
      writingPrompt: 'Compare SPI and I2C in 3 sentences focusing on speed, wiring, and addressing.',
      sampleWriting: 'SPI delivers significantly higher full-duplex throughput than I2C because its push-pull drivers achieve fast signal transitions, whereas I2C relies on open-drain lines with pull-up resistors. However, I2C simplifies PCB routing for multi-sensor boards by addressing dozens of devices over just two shared wires, while SPI requires a separate chip-select line per peripheral.',
      interviewPrompt: 'Explain how to determine SPI Mode 0, 1, 2, or 3 from a sensor datasheet timing diagram.'
    },
    {
      id: 'ee-08-i2c', num: 8, title: 'I2C Two-Wire Open-Drain Bus', badge: 'Protocol',
      docRef: 'NXP UM10204 (I2C-bus Specification and User Manual Rev. 7.0)',
      docUrl: 'https://www.nxp.com/docs/en/user-guide/UM10204.pdf',
      techVocab: [
        { word: 'open-drain', ipa: '/ˌəʊ.pən ˈdreɪn/', en: 'pulls LOW actively, floats HIGH via resistor', vi: 'cực máng hở (chỉ kéo LOW)' },
        { word: 'clock stretching', ipa: '/klɒk ˈstretʃ.ɪŋ/', en: 'slave holds SCL LOW to pause master', vi: 'kéo giữ xung clock để xin thêm thời gian' },
        { word: 'bus capacitance', ipa: '/bʌs kəˈpæs.ɪ.təns/', en: 'parasitic capacitance limiting rise time', vi: 'điện dung ký sinh đường bus' },
        { word: 'arbitration', ipa: '/ˌɑː.bɪˈtreɪ.ʃən/', en: 'collision resolution among multi-masters', vi: 'phân xử tranh chấp đa chủ' }
      ],
      excerptEn: 'I2C interconnects multiple sensors over two bidirectional open-drain lines (SDA and SCL) pulled high through external resistors. Selecting pull-up values balances rising-edge speed against bus capacitance and maximum sink current defined in NXP UM10204.',
      excerptVi: 'I2C kết nối nhiều cảm biến qua hai đường cực máng hở hai chiều (SDA và SCL) được kéo lên mức cao qua điện trở ngoài. Chọn giá trị điện trở kéo lên là sự cân bằng giữa tốc độ sườn lên theo điện dung bus và dòng hút tối đa theo tài liệu NXP UM10204.',
      quiz: [
        { q: 'Why must I2C pins be configured as Open-Drain instead of Push-Pull?', opts: ['To prevent short-circuit contention when multiple devices share SDA/SCL', 'To increase voltage to 12V', 'To eliminate pull-up resistors', 'To enable differential signaling'], ans: 0, exp: 'Open-drain wired-AND allows safe ACK, arbitration, and clock stretching without Vcc-to-GND shorts.' },
        { q: 'How do you recover an I2C bus if a slave stays stuck holding SDA LOW after an MCU reset?', opts: ['Toggle SCL up to 9 clock pulses as GPIO followed by a STOP condition', 'Remove the pull-up resistors', 'Swap SDA and SCL', 'Double the I2C frequency'], ans: 0, exp: 'NXP UM10204 recommends clocking up to 9 SCL pulses so the slave finishes its interrupted byte and releases SDA.' }
      ],
      writingPrompt: 'Explain in English how pull-up resistor sizing affects I2C signal integrity at 400 kHz Fast Mode.',
      sampleWriting: 'In 400 kHz I2C Fast Mode, overly large pull-up resistors combine with parasitic trace capacitance to create slow RC rising edges that violate the 300 ns maximum rise-time specification. Conversely, overly small resistors exceed the 3 mA sink current limit and raise the logic-low voltage above the valid threshold.',
      interviewPrompt: 'Explain I2C Repeated Start and why sensors like MPU6050 require it for register reads.'
    },
    {
      id: 'ee-09-can', num: 9, title: 'CAN Bus Differential Networking', badge: 'Automotive',
      docRef: 'Bosch CAN 2.0B & Texas Instruments SLLA270 (CAN Physical Layer)',
      docUrl: 'https://www.ti.com/lit/an/slla270/slla270.pdf',
      techVocab: [
        { word: 'differential pair', ipa: '/ˌdɪf.əˈren.ʃəl peər/', en: 'two complementary signal conductors', vi: 'cặp dây vi sai' },
        { word: 'dominant / recessive', ipa: '/ˈdɒm.ɪ.nənt/', en: 'logic 0 overrides logic 1 on bus', vi: 'bit trội (0) áp chế bit lặn (1)' },
        { word: 'termination resistor', ipa: '/ˌtɜː.mɪˈneɪ.ʃən/', en: '120 Ω impedance matching load at bus ends', vi: 'điện trở đầu cuối chống phản xạ' },
        { word: 'common-mode noise', ipa: '/ˈkɒm.ən məʊd/', en: 'interference induced equally on both wires', vi: 'nhiễu đồng pha trên cả 2 dây' }
      ],
      excerptEn: 'Controller Area Network (CAN) uses twisted-pair differential signaling (CANH/CANL) terminated with 120 Ω resistors at both physical ends to reject common-mode electromagnetic noise. Non-destructive bitwise arbitration guarantees that lower message IDs win bus access without collision corruption.',
      excerptVi: 'Mạng CAN dùng tín hiệu vi sai xoắn đôi (CANH/CANL) chặn đầu cuối bằng điện trở 120 Ω ở hai đầu vật lý để triệt tiêu nhiễu điện từ đồng pha. Cơ chế phân xử theo từng bit không phá hủy đảm bảo khung có ID nhỏ hơn luôn thắng quyền truyền mà không hỏng dữ liệu.',
      quiz: [
        { q: 'What resistance should a multimeter read between CANH and CANL on a properly terminated powered-off bus?', opts: ['~60 Ω (two 120 Ω resistors in parallel)', '240 Ω', '0 Ω short', '10 kΩ'], ans: 0, exp: 'Two 120 Ω end terminators in parallel equal 60 Ω.' },
        { q: 'If Node A transmits ID 0x100 and Node B transmits ID 0x200 simultaneously, which wins arbitration?', opts: ['Node A (0x100 — lower ID has dominant 0 bit earlier)', 'Node B (0x200)', 'Both frames collide and are destroyed', 'Random selection'], ans: 0, exp: 'Dominant bit (0) overrides recessive bit (1), so lower numerical IDs always have higher priority.' }
      ],
      writingPrompt: 'Explain in English why differential twisted-pair wiring makes CAN resilient in automotive environments.',
      sampleWriting: 'Because electromagnetic interference couples almost identically onto both tightly twisted CANH and CANL conductors, the differential transceiver cancels this common-mode noise by measuring only the voltage difference between the two lines, preserving reliable telemetry near high-current motors and ignition systems.',
      interviewPrompt: 'Explain Error Active, Error Passive, and Bus-Off states in CAN fault confinement.'
    },
    {
      id: 'ee-10-adc', num: 10, title: 'Analog-to-Digital Conversion (ADC)', badge: 'Mixed-Signal',
      docRef: 'STMicroelectronics AN2834 (How to Optimize ADC Accuracy in STM32)',
      docUrl: 'https://www.st.com/resource/en/application_note/an2834-how-to-optimize-the-adc-accuracy-in-the-stm32-mcus-stmicroelectronics.pdf',
      techVocab: [
        { word: 'quantization', ipa: '/ˌkwɒn.taɪˈzeɪ.ʃən/', en: 'mapping continuous voltage to discrete steps', vi: 'lượng tử hóa tín hiệu' },
        { word: 'aliasing', ipa: '/ˈeɪ.li.ə.sɪŋ/', en: 'high frequency folding below Nyquist rate', vi: 'hiện tượng răng cưa tần số' },
        { word: 'sampling capacitor', ipa: '/ˈsɑːm.plɪŋ kəˈpæs.ɪ.tər/', en: 'internal hold capacitor charged during sample', vi: 'tụ lấy mẫu giữ áp bên trong ADC' },
        { word: 'effective number of bits', ipa: '/ɪˈfek.tɪv/', en: 'real dynamic resolution (ENOB)', vi: 'số bit hiệu dụng thực tế' }
      ],
      excerptEn: 'A Successive Approximation Register (SAR) ADC charges an internal sampling capacitor through the external source impedance during the acquisition window. Exceeding the datasheet source-impedance limit prevents full settling and introduces severe measurement error unless sampling time is extended or an op-amp buffer is added.',
      excerptVi: 'ADC kiểu SAR nạp tụ lấy mẫu bên trong thông qua trở kháng nguồn ngoài trong cửa sổ thời gian lấy mẫu. Vượt quá giới hạn trở kháng nguồn trong datasheet sẽ làm tụ chưa nạp đầy và gây sai số đo nghiêm trọng trừ khi tăng thời gian lấy mẫu hoặc thêm Op-Amp đệm.',
      quiz: [
        { q: 'According to the Nyquist-Shannon theorem, to capture a 5 kHz signal without aliasing you must sample at:', opts: ['Strictly > 10 kSPS (practically 25–50 kSPS with anti-aliasing filter)', '2.5 kSPS', '5 kSPS exact', '1 kSPS'], ans: 0, exp: 'Sampling frequency must exceed twice the highest signal bandwidth, plus margin for filter roll-off.' },
        { q: 'How can you reduce ADC noise from a high-impedance 100 kΩ battery voltage divider?', opts: ['Extend ADC sampling cycles and add a 10–100 nF filter capacitor or unity-gain op-amp buffer', 'Remove the ground connection', 'Short VREF+ to GND', 'Decrease sampling time to 1.5 cycles'], ans: 0, exp: 'A local capacitor or buffer supplies the brief charge pulse required by the SAR sampling cap.' }
      ],
      writingPrompt: 'Explain in English the purpose of an anti-aliasing filter before an MCU ADC pin.',
      sampleWriting: 'An analog low-pass anti-aliasing filter attenuates spectral components above half the sampling frequency before digitization, preventing high-frequency noise from folding back into the baseband where digital filtering can no longer separate it from the true sensor signal.',
      interviewPrompt: 'Explain why a 12-bit STM32 ADC rarely achieves 12.0 bits of real ENOB on a noisy PCB.'
    },
    {
      id: 'ee-11-pwm', num: 11, title: 'Pulse Width Modulation (PWM)', badge: 'Control',
      docRef: 'STMicroelectronics RM0090 (Advanced-Control Timers TIM1/TIM8 & Dead-Time)',
      docUrl: 'https://www.st.com/resource/en/reference_manual/rm0090-stm32f405415-stm32f407417-stm32f427437-and-stm32f429439-advanced-armbased-32bit-mcus-stmicroelectronics.pdf',
      techVocab: [
        { word: 'duty cycle', ipa: '/ˈdjuː.ti ˈsaɪ.kəl/', en: 'percentage of period spent HIGH', vi: 'tỷ lệ chu kỳ mức cao' },
        { word: 'dead-time', ipa: '/ded taɪm/', en: 'brief off gap preventing shoot-through', vi: 'thời gian chết chống trùng dẫn' },
        { word: 'shoot-through', ipa: '/ʃuːt θruː/', en: 'high-side and low-side MOSFETs on together', vi: 'trùng dẫn ngắn mạch nguồn' },
        { word: 'complementary', ipa: '/ˌkɒm.plɪˈmen.tər.i/', en: 'inverted paired outputs', vi: 'tín hiệu bù đảo pha' }
      ],
      excerptEn: 'Pulse Width Modulation controls average power delivered to motors, LEDs, or switching converters by varying the duty cycle of a fixed-frequency square wave. In half-bridge drivers, hardware dead-time insertion prevents destructive shoot-through currents when high-side and low-side switches transition.',
      excerptVi: 'Điều chế độ rộng xung (PWM) điều khiển công suất trung bình cấp cho động cơ, LED hoặc bộ nguồn xung bằng cách thay đổi tỷ lệ mức cao của sóng vuông tần số cố định. Trong mạch cầu nửa, chèn thời gian chết phần cứng giúp tránh dòng trùng dẫn phá hủy MOSFET khi chuyển mạch.',
      quiz: [
        { q: 'Why do motor engineers often choose a PWM frequency above 20 kHz?', opts: ['To move switching acoustic noise above human hearing range', 'Because MOSFETs have zero loss above 20 kHz', 'To reduce timer clock requirements', 'Because DC motors require 20 kHz AC'], ans: 0, exp: 'Frequencies ≥ 20 kHz eliminate audible whining from motor windings.' },
        { q: 'What failure does hardware dead-time prevent in a synchronous half-bridge?', opts: ['Shoot-through short circuit from Vin to GND through both MOSFETs', 'I2C address collision', 'Flash wear', 'UART framing error'], ans: 0, exp: 'Dead-time ensures one MOSFET fully turns off before the complementary switch turns on.' }
      ],
      writingPrompt: 'Explain in English the trade-off between PWM switching frequency and switching power loss.',
      sampleWriting: 'Increasing PWM frequency shrinks passive filter components and removes audible motor whine, yet it directly increases MOSFET switching losses and reduces timer duty-cycle bit resolution for a fixed counter clock.',
      interviewPrompt: 'Explain how STM32 TIM1 Break Input (BKIN) protects a motor driver during overcurrent faults.'
    },
    {
      id: 'ee-12-power', num: 12, title: 'Power Supply Design (LDO vs Buck)', badge: 'Power',
      docRef: 'Texas Instruments SLVA477B (Basic Calculation of a Buck Converter Power Stage)',
      docUrl: 'https://www.ti.com/lit/an/slva477b/slva477b.pdf',
      techVocab: [
        { word: 'dropout voltage', ipa: '/ˈdrɒp.aʊt/', en: 'minimum Vin-Vout headroom for LDO', vi: 'điện áp sụt tối thiểu của LDO' },
        { word: 'quiescent current', ipa: '/kwiˈes.ənt/', en: 'no-load internal operating current', vi: 'dòng tiêu thụ không tải' },
        { word: 'PSRR', ipa: '/ˌpiː.es.ɑːrˈɑːr/', en: 'Power Supply Rejection Ratio', vi: 'hệ số loại bỏ nhiễu nguồn' },
        { word: 'hot loop', ipa: '/hɒt luːp/', en: 'high di/dt switching current path', vi: 'vòng dòng chuyển mạch biến thiên nhanh' }
      ],
      excerptEn: 'Linear regulators (LDOs) offer ultra-low output ripple and high PSRR for noise-sensitive analog rails, but dissipate excess voltage strictly as heat: P = (Vin − Vout) × Iload. Switching buck converters achieve 85–95% efficiency for larger step-down ratios at the cost of switching ripple and strict hot-loop PCB layout.',
      excerptVi: 'IC ổn áp tuyến tính (LDO) mang lại độ gợn áp cực thấp và PSRR cao cho nhánh analog nhạy nhiễu, nhưng tiêu tán toàn bộ phần áp dư thành nhiệt: P = (Vin − Vout) × Iload. Mạch hạ áp xung Buck đạt hiệu suất 85–95% khi giảm áp lớn nhưng đòi hỏi tối ưu vòng dòng nóng trên PCB.',
      quiz: [
        { q: 'An LDO steps 12 V down to 3.3 V at 0.5 A. How much heat must it dissipate?', opts: ['4.35 W (needs Buck instead!)', '0.5 W', '1.65 W', '0.1 W'], ans: 0, exp: '(12 - 3.3) * 0.5 = 4.35 W — far too hot for a typical SOT-223/DPAK LDO without huge heatsinking.' },
        { q: 'What is the #1 PCB layout priority in a switching Buck converter?', opts: ['Minimize the area of the high di/dt input cap–switch–catch diode hot loop', 'Put input capacitors 5 cm away', 'Use thin 6 mil traces for power', 'Split the ground plane under the inductor'], ans: 0, exp: 'A compact hot loop minimizes parasitic inductance, voltage ringing, and radiated EMI.' }
      ],
      writingPrompt: 'Explain in English when you would cascade a Buck converter followed by an LDO.',
      sampleWriting: 'In mixed-signal systems stepping 24 V down to a precision 3.3 V analog rail, designers often use a high-efficiency buck converter to drop 24 V to 3.8 V and then follow it with a high-PSRR LDO to achieve both low thermal loss and clean low-noise voltage.',
      interviewPrompt: 'How do you select inductor saturation current (I_sat) and RMS current for a 2A Buck stage?'
    },
    {
      id: 'ee-13-pcb-layout', num: 13, title: 'PCB Layout & Multilayer Stackup', badge: 'PCB Design',
      docRef: 'IPC-2221A Generic Standard on Printed Board Design & KiCad Documentation',
      docUrl: 'https://docs.kicad.org/',
      techVocab: [
        { word: 'decoupling capacitor', ipa: '/diːˈkʌp.lɪŋ/', en: 'local charge reservoir near IC power pins', vi: 'tụ lọc nguồn đặt sát chân IC' },
        { word: 'thermal relief', ipa: '/ˈθɜː.məl rɪˈliːf/', en: 'spoked pad connection easing soldering', vi: 'chân nối nhiệt giúp dễ hàn' },
        { word: 'stackup', ipa: '/ˈstæk.ʌp/', en: 'vertical arrangement of copper and dielectric', vi: 'cấu trúc xếp lớp PCB' },
        { word: 'creepage / clearance', ipa: '/ˈkriː.pɪdʒ/', en: 'surface vs air insulation spacing', vi: 'khoảng cách rò bề mặt / phóng điện không khí' }
      ],
      excerptEn: 'Effective PCB layout begins with functional component partitioning—separating switching power, high-speed digital, and sensitive analog blocks—before routing a single trace. On 4-layer boards, placing an unbroken ground reference plane on Layer 2 tightly coupled to Layer 1 drastically lowers loop inductance and simplifies routing.',
      excerptVi: 'Thiết kế layout PCB hiệu quả bắt đầu từ phân vùng linh kiện theo chức năng — tách nguồn xung, số tốc độ cao và analog nhạy nhiễu — trước khi đi bất kỳ đường mạch nào. Trên mạch 4 lớp, đặt mặt phẳng GND nguyên vẹn ở Lớp 2 sát Lớp 1 giúp giảm mạnh cảm kháng vòng và đi dây gọn gàng.',
      quiz: [
        { q: 'Where should a 100 nF ceramic decoupling capacitor be placed relative to an MCU VDD/VSS pin pair?', opts: ['As close as physically possible with short, wide traces and direct vias to the ground plane', 'Grouped together in a neat row at the board edge', 'Only near the USB connector', 'In series with the clock trace'], ans: 0, exp: 'Loop inductance increases with trace length, defeating high-frequency decoupling.' },
        { q: 'What is the most recommended standard 4-layer stackup for general STM32/CAN/USB boards?', opts: ['L1 Signal — L2 Solid GND — L3 Power/Signal — L4 Signal/GND', 'L1 Power — L2 Signal — L3 Signal — L4 Power', 'All 4 layers mixed randomly', 'Split L2 into 5 isolated islands'], ans: 0, exp: 'L1 Signal over L2 Solid GND gives tight reference coupling and clean return paths.' }
      ],
      writingPrompt: 'Explain in English why splitting the ground plane underneath a digital-analog boundary often makes EMI worse.',
      sampleWriting: 'Splitting a ground plane forces any trace crossing the gap to detour around the slot for its high-frequency return current, creating a large radiating loop antenna. Instead, partitioning analog and digital components over one continuous solid ground plane naturally keeps return currents localized underneath their respective traces.',
      interviewPrompt: 'Walk through your placement order for a 4-layer STM32 + Buck + CAN PCB.'
    },
    {
      id: 'ee-14-si', num: 14, title: 'Signal Integrity & Return Path', badge: 'High-Speed',
      docRef: 'Eric Bogatin — Signal and Power Integrity & TI High-Speed Layout Guidelines (SPRAAR7)',
      docUrl: 'https://www.ti.com/lit/an/spraar7i/spraar7i.pdf',
      techVocab: [
        { word: 'characteristic impedance', ipa: '/ˌkær.ək.təˈrɪs.tɪk ɪmˈpiː.dəns/', en: 'Z0 determined by trace geometry and Er', vi: 'trở kháng đặc tính (50 Ω / 90 Ω)' },
        { word: 'crosstalk', ipa: '/ˈkrɒs.tɔːk/', en: 'unwanted coupling between adjacent traces', vi: 'nhiễu xuyên âm giữa 2 đường mạch' },
        { word: 'reflection', ipa: '/rɪˈflek.ʃən/', en: 'signal bounce from impedance mismatch', vi: 'phản xạ tín hiệu gây ringing' },
        { word: 'return current', ipa: '/rɪˈtɜːn ˈkʌr.ənt/', en: 'high-frequency mirror path directly below trace', vi: 'dòng hồi về bám sát dưới đường tín hiệu' }
      ],
      excerptEn: 'At fast edge rise times (< 2 ns), PCB traces behave as transmission lines rather than simple wires: high-frequency return current flows along the path of least inductance directly beneath the signal trace. Maintaining continuous reference planes, matching characteristic impedance (e.g., 90 Ω USB differential), and applying 3W spacing suppress ringing and crosstalk.',
      excerptVi: 'Khi thời gian cạnh lên nhanh (< 2 ns), đường mạch PCB hoạt động như đường truyền sóng thay vì dây dẫn đơn thuần: dòng hồi về tần số cao chạy theo đường cảm kháng nhỏ nhất ngay bên dưới đường tín hiệu. Giữ mặt tham chiếu liền mạch, phối hợp trở kháng (như USB vi sai 90 Ω) và giữ khoảng cách 3W giúp triệt ringing và xuyên âm.',
      quiz: [
        { q: 'Which path does high-frequency return current take on a solid ground plane?', opts: ['Path of least inductance — directly underneath the signal trace', 'Shortest DC straight line between pins regardless of trace route', 'Only around the outer board perimeter', 'Through the solder mask'], ans: 0, exp: 'At high frequency, inductive reactance ωL dominates over DC resistance R.' },
        { q: 'What determines whether a trace needs transmission-line impedance analysis?', opts: ['Signal edge rise time (t_r) relative to trace propagation delay, not just clock frequency', 'DC supply voltage only', 'PCB solder mask color', 'Copper weight only'], ans: 0, exp: 'Even a 1 MHz clock with a 0.5 ns fast rise time contains high-frequency harmonics requiring SI care.' }
      ],
      writingPrompt: 'Explain in English why adding a 22–33 Ω series source termination resistor near an SPI SCK driver reduces ringing.',
      sampleWriting: 'Placing a small 22–33 Ω series resistor right at the driver output matches the driver’s low output impedance to the ~50 Ω trace characteristic impedance, damping overshoot and reflections at the receiver without drawing steady-state DC current.',
      interviewPrompt: 'What happens when a high-speed differential pair transitions from Layer 1 to Layer 4 without nearby GND stitching vias?'
    },
    {
      id: 'ee-15-emi-emc', num: 15, title: 'EMI / EMC & ESD Protection', badge: 'Compliance',
      docRef: 'Henry Ott — Electromagnetic Compatibility Engineering & TI SLYT512',
      docUrl: 'https://www.ti.com/lit/an/slyt512/slyt512.pdf',
      techVocab: [
        { word: 'radiated emission', ipa: '/ˈreɪ.di.eɪ.tɪd/', en: 'RF energy broadcast into space', vi: 'phát xạ nhiễu điện từ' },
        { word: 'susceptibility', ipa: '/səˌsep.təˈbɪl.ə.ti/', en: 'vulnerability to external interference', vi: 'độ nhạy cảm với nhiễu ngoài' },
        { word: 'TVS diode', ipa: '/tiː.viːˈes/', en: 'Transient Voltage Suppression clamp', vi: 'đi-ốt kẹp xung quá áp ESD' },
        { word: 'common-mode choke', ipa: '/tʃəʊk/', en: 'coupled inductor blocking common-mode RF', vi: 'cuộn chặn nhiễu đồng pha' }
      ],
      excerptEn: 'Electromagnetic Compatibility (EMC) ensures a product neither emits disruptive interference nor malfunctions under electrostatic discharge (ESD) or RF fields. Placing TVS diodes directly at external connectors before any signal reaches the MCU shunts multi-kilovolt ESD transients safely into chassis/ground.',
      excerptVi: 'Tương thích điện từ (EMC) đảm bảo sản phẩm vừa không phát xạ nhiễu gây hại cho thiết bị khác vừa không trục trặc khi gặp phóng tĩnh điện (ESD) hay trường RF. Đặt đi-ốt TVS ngay sát cổng kết nối ngoài trước khi tín hiệu vào MCU giúp xả an toàn xung ESD hàng nghìn Volt xuống mass.',
      quiz: [
        { q: 'Where must an ESD TVS diode be positioned on a USB or CAN connector trace?', opts: ['Immediately at the connector entry pin, BEFORE the trace continues to the IC/transceiver', 'Right next to the MCU after 10 cm of trace', 'On the opposite corner of the board', 'Only on the 3.3V power LED'], ans: 0, exp: 'Clamping ESD right at the connector stops high-voltage transients from coupling across the PCB.' },
        { q: 'Which single change most dramatically reduces radiated EMI from a high-speed clock loop?', opts: ['Shrinking the current loop area using an adjacent unbroken ground plane', 'Painting the enclosure black', 'Increasing trace length', 'Removing decoupling capacitors'], ans: 0, exp: 'Radiated magnetic field strength scales proportionally with current loop area A.' }
      ],
      writingPrompt: 'Explain in English the difference between Conducted Emissions and Radiated Emissions in EMC testing.',
      sampleWriting: 'Conducted emissions travel out of a product along attached power or data cables (typically measured from 150 kHz to 30 MHz), whereas radiated emissions propagate through free space as electromagnetic waves from PCB current loops and unshielded cables acting as antennas (typically 30 MHz to 1 GHz+).',
      interviewPrompt: 'Your board fails FCC/CISPR radiated emissions at 144 MHz (2nd harmonic of 72 MHz clock). What 3 steps do you take to diagnose and fix it?'
    }
  ];

  window.LexiApp.ENGLISH_ENGINEERING_BRIDGE_V36 = {
    topics: TOPICS
  };
})();
