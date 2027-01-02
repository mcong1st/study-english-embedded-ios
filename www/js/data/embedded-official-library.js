window.LexiApp = window.LexiApp || {};

/* Thư viện 32 Tài liệu Gốc Chính thống cho Kỹ sư Nhúng & Thiết kế Mạch PCB (v31)
 * Phân nhóm theo 9 Hãng / Tổ chức tiêu chuẩn quốc tế giúp học đúng gốc, không học lan man!
 */
(function () {
  window.LexiApp.EMBEDDED_OFFICIAL_DOCS = [
    // ARM (3)
    { id: 'doc-01', vendor: 'ARM', code: 'ARM DDI 0403E', title: 'ARMv7-M Architecture Reference Manual', mapTo: 'E2 · Core, NVIC, HardFault', focus: 'Mô hình thanh ghi R0–R15/xPSR, Exception Stacking 8 từ, SCB->CFSR/BFAR/VTOR và lệnh Memory Barrier DMB/DSB/ISB.' },
    { id: 'doc-02', vendor: 'ARM', code: 'ARM 100166', title: 'Cortex-M4 Technical Reference Manual (TRM)', mapTo: 'E2 · Pipeline & FPU', focus: 'Đường ống 3 tầng, Bus Matrix I-Code/D-Code/System, FPU phần cứng đơn chính xác và độ trễ ngắt Tail-Chaining.' },
    { id: 'doc-03', vendor: 'ARM', code: 'CMSIS-Core v6', title: 'ARM Cortex Microcontroller Software Interface Standard', mapTo: 'E2 · Bare-Metal & Porting', focus: 'Chuẩn truy xuất thanh ghi lõi `__disable_irq()`, `NVIC_SetPriority()`, `SysTick_Config()` thống nhất mọi hãng chip Cortex-M.' },

    // STMicroelectronics (5)
    { id: 'doc-04', vendor: 'STMicroelectronics', code: 'RM0090', title: 'STM32F405/407/415/417 Reference Manual', mapTo: 'E2 · Toàn bộ Ngoại vi STM32', focus: 'Bản đồ thanh ghi RCC Clock Tree, Flash Wait States, GPIO BSRR, Timer PWM/Dead-time, DMA Stream/Channel, ADC & CAN.' },
    { id: 'doc-05', vendor: 'STMicroelectronics', code: 'AN4488', title: 'Getting Started with STM32F4xxxx MCU Hardware Development', mapTo: 'PCB Cấp 1 & 4 · Min-Sys', focus: 'Sơ đồ cấp nguồn VDD/VDDA/VCAP 2.2 µF, mạch NRST 100 nF, chân BOOT0 và khuyến nghị bố trí SWD chuẩn hãng.' },
    { id: 'doc-06', vendor: 'STMicroelectronics', code: 'AN2867', title: 'Oscillator Design Guide for STM8 and STM32 MCUs/MPUs', mapTo: 'PCB Cấp 4 · Thạch anh', focus: 'Tính tụ tải C1/C2 theo C_L và C_stray, kiểm chứng Gain Margin ≥ 5, Guard Ring và đảo đất cục bộ cho HSE/LSE.' },
    { id: 'doc-07', vendor: 'STMicroelectronics', code: 'AN4031', title: 'Using the STM32F2, F4 and F7 Series DMA Controller', mapTo: 'E2 · Circular DMA & Cache', focus: 'Cấu trúc Double-Buffer/Circular DMA, ưu tiên Bus Matrix, và xử lý D-Cache Coherency trên Cortex-M7.' },
    { id: 'doc-08', vendor: 'STMicroelectronics', code: 'AN5165', title: 'Development of RF Hardware Using STM32WB', mapTo: 'PCB Cấp 9 · RF & SMPS', focus: 'Phối hợp trở kháng RF, lọc sóng hài, xoay vuông góc cuộn cảm SMPS nội và mảng Via dưới Exposed Pad.' },

    // Texas Instruments (6)
    { id: 'doc-09', vendor: 'Texas Instruments', code: 'SNVA021 (AN-1149)', title: 'Layout Guidelines for Switching Power Supplies', mapTo: 'PCB Cấp 6 · Nguồn Buck', focus: 'Thu gọn Input Hot Loop dI/dt, tối thiểu hóa nút SW dV/dt, kéo đường Kelvin Feedback và nối 1 điểm PGND/AGND.' },
    { id: 'doc-10', vendor: 'Texas Instruments', code: 'SLPA005', title: 'Reducing Ringing Through PCB Layout Techniques', mapTo: 'PCB Cấp 6 · Chống Ringing', focus: 'Cơ chế cộng hưởng 100–300 MHz ở nút SW, dùng L2 Solid GND làm mặt dòng ảnh, điện trở R_boot và RC Snubber.' },
    { id: 'doc-11', vendor: 'Texas Instruments', code: 'SLVA477', title: 'Basic Calculation of a Buck Converter\'s Power Stage', mapTo: 'PCB Cấp 6 · Tính Cuộn cảm/Tụ', focus: 'Công thức tính Duty Cycle, độ tự cảm L, dòng đỉnh I_peak để chọn I_sat và tính dòng ripple tụ đầu vào/đầu ra.' },
    { id: 'doc-12', vendor: 'Texas Instruments', code: 'SLVA680', title: 'ESD Protection Layout Guide', mapTo: 'PCB Cấp 10 · Chống ESD 8 kV', focus: 'Phương trình V_ESD = V_br + I·R_dyn + (L2+L3)·dI/dt, đi dây Flow-Through (L2=0), multi-via L3 và vùng cấm dây chưa bảo vệ.' },
    { id: 'doc-13', vendor: 'Texas Instruments', code: 'SLUA271', title: 'QFN and SON PCB Attachment Application Report', mapTo: 'PCB Cấp 3 · Footprint QFN', focus: 'Ưu thế NSMD, bề rộng pad ≤ 0.28 mm cho pitch 0.5 mm, chia lưới paste 50–70% Windowpane và mảng Thermal Via.' },
    { id: 'doc-14', vendor: 'Texas Instruments', code: 'SPRAAR7 / SLLA414', title: 'High-Speed Interface Layout Guidelines (USB / HDMI / Diff Pairs)', mapTo: 'PCB Cấp 11 · High-Speed', focus: 'USB 2.0 90 Ω ±15%, giới hạn Intra-Pair Skew, bù Serpentine tại đầu lệch và chống hiệu ứng Fiber Weave.' },

    // Analog Devices (3)
    { id: 'doc-15', vendor: 'Analog Devices', code: 'MT-031', title: 'Grounding Data Converters and Solving the Mystery of AGND and DGND', mapTo: 'PCB Cấp 8 · Mixed-Signal', focus: 'Giải thích bản chất chân AGND/DGND bên trong chip và quy tắc 1 mặt Solid GND + phân vùng vật lý linh kiện.' },
    { id: 'doc-16', vendor: 'Analog Devices', code: 'MT-101', title: 'Decoupling Techniques', mapTo: 'PCB Cấp 4 · Tụ Bypass', focus: 'Điện cảm vòng gắn tụ L_mount, tần số tự cộng hưởng SRF và cách đặt tụ decoupling sát cặp chân VDD/VSS.' },
    { id: 'doc-17', vendor: 'Analog Devices', code: 'AN-1142', title: 'Techniques for High Speed ADC PCB Layout', mapTo: 'PCB Cấp 8 · ADC & VREF', focus: 'Thiết kế tầng RC Charge Bucket tụ C0G sát chân AIN chống Charge Kickback và cấp nguồn VREF+ siêu sạch.' },

    // Espressif, Nordic & Murata (4)
    { id: 'doc-18', vendor: 'Espressif & RF', code: 'ESP32-S3 HDG', title: 'Espressif ESP32 / ESP32-S3 Hardware Design Guidelines', mapTo: 'PCB Cấp 1 & 9 · Wi-Fi/BLE', focus: 'Chân Strapping Boot, đường RF 50 Ω CPWG trên L2 GND, lọc hài S21 < −35 dB @ 4.8/7.2 GHz và Keepout ăng-ten.' },
    { id: 'doc-19', vendor: 'Espressif & RF', code: 'Nordic nWP017', title: 'Antenna Tuning & Ground Plane Counterpoise White Paper', mapTo: 'PCB Cấp 9 · Ăng-ten & VNA', focus: 'Mặt phẳng GND là nửa kia của ăng-ten (≥ λ/4), bố trí mạng π-Matching và kỹ thuật đo VNA trong vỏ thật.' },
    { id: 'doc-20', vendor: 'Espressif & RF', code: 'TI SWRA117 / SWRA640', title: '2.4 GHz Inverted-F Antenna & RF/SMPS Coexistence', mapTo: 'PCB Cấp 9 · Ăng-ten IFA', focus: 'Kích thước chuẩn ăng-ten IFA 15.2×5.7 mm, bù Detuning vỏ nhựa 100–200 MHz và chống nguồn xung làm mất > 5 dB độ nhạy.' },
    { id: 'doc-21', vendor: 'Espressif & RF', code: 'Murata SimSurfing', title: 'MLCC DC Bias, Temperature & Flex Cracking Technical Guide', mapTo: 'PCB Cấp 2 & 12 · Tụ MLCC', focus: 'Đồ thị tụt dung lượng DC Bias tụ X7R/X5R, ưu thế C0G/NP0 và luật đặt tụ cách mép V-Cut ≥ 4 mm chống nứt gốm.' },

    // NXP & Protocols (2)
    { id: 'doc-22', vendor: 'NXP & Bus', code: 'NXP UM10204', title: 'I2C-bus Specification and User Manual', mapTo: 'E2/E3 & PCB Cấp 7 · I2C', focus: 'Công thức chuẩn R_p_min và R_p_max theo C_bus/t_r (100k/400k/1M) và quy trình 9 xung SCL giải cứu bus bị treo.' },
    { id: 'doc-23', vendor: 'NXP & Bus', code: 'TI SLUP419', title: 'Demystifying Clearance and Creepage Distance for High-Voltage', mapTo: 'PCB Cấp 5 · Cách ly 230VAC', focus: 'Phân biệt rõ IPC-2221B với chuẩn an toàn sản phẩm IEC 62368-1, Pollution Degree, CTI và khoét rãnh cách ly.' },

    // FreeRTOS, MISRA & Embedded Linux (4)
    { id: 'doc-24', vendor: 'RTOS & Linux', code: 'FreeRTOS Book', title: 'Mastering the FreeRTOS Real Time Kernel (Official Reference)', mapTo: 'E4 · RTOS Thực chiến', focus: 'Scheduler chiếm quyền, Mutex kế thừa ưu tiên, StreamBuffer/TaskNotify FromISR và kiểm tra Stack High-Water Mark.' },
    { id: 'doc-25', vendor: 'RTOS & Linux', code: 'MISRA-C:2012', title: 'Guidelines for the Use of the C Language in Critical Systems', mapTo: 'E5 · Firmware Công nghiệp', focus: 'Tránh Undefined Behavior, ép kiểu tường minh, không cấp phát động `malloc()` sau init và kiểm tra mọi giá trị trả về.' },
    { id: 'doc-26', vendor: 'RTOS & Linux', code: 'Linux Kernel Docs', title: 'Device Tree Bindings, Driver Model, libgpiod & SocketCAN', mapTo: 'Hướng B · Embedded Linux', focus: 'Viết nút Device Tree chuẩn `.dtsi`, Character/Platform Driver, giao tiếp `libgpiod v2`, `spidev` và mạng `SocketCAN`.' },
    { id: 'doc-27', vendor: 'RTOS & Linux', code: 'Yocto Project Docs', title: 'Yocto Project Mega-Manual & BitBake User Manual', mapTo: 'Hướng B · Build Linux Image', focus: 'Tạo custom meta-layer, recipe `.bb`, tối ưu rootfs Read-Only SquashFS và cập nhật OTA A/B bằng RAUC/Mender.' },

    // IPC, IEC & Textbooks (5)
    { id: 'doc-28', vendor: 'IPC & Textbooks', code: 'IPC-2152 & IPC-2221B', title: 'Current-Carrying Capacity & Generic PCB Design Standard', mapTo: 'PCB Cấp 5 · Độ rộng & Khe hở', focus: 'Biểu đồ chịu dòng có mặt phẳng đồng tản nhiệt (IPC-2152) và Bảng 6-1 khoảng cách điện áp đỉnh B1/B2/B4 (IPC-2221B).' },
    { id: 'doc-29', vendor: 'IPC & Textbooks', code: 'IPC-7351B & IPC-7525', title: 'Surface Mount Land Pattern & Stencil Design Standards', mapTo: 'PCB Cấp 3 · Footprint & SMT', focus: '3 cấp mật độ Land Pattern A/B/C, Courtyard, đặt tên chuẩn và tỷ số Stencil Area Ratio ≥ 0.66 / Aspect Ratio ≥ 1.5.' },
    { id: 'doc-30', vendor: 'IPC & Textbooks', code: 'IPC-6012 & IEC 62368-1', title: 'Rigid PCB Qualification (Class 2/3) & Product Safety Insulation', mapTo: 'PCB Cấp 5 & 12 · Gia công', focus: 'Annular Ring, mạ lỗ 20 vs 25 µm, cong vênh ≤ 0.75%, và yêu cầu Creepage/Clearance an toàn điện lưới 230 VAC.' },
    { id: 'doc-31', vendor: 'IPC & Textbooks', code: 'Henry W. Ott (Wiley)', title: 'Electromagnetic Compatibility Engineering', mapTo: 'PCB Cấp 4, 8, 10 & Stackup', focus: 'Bức xạ DM vs CM (5 µA trên cáp trượt FCC!), phân vùng Mixed-Signal, Stackup 2–8 lớp và đo Pre-Compliance.' },
    { id: 'doc-32', vendor: 'IPC & Textbooks', code: 'Eric Bogatin & Rick Hartley', title: 'Signal and Power Integrity — Simplified & Proper Grounding', mapTo: 'PCB Cấp 7, 11 & Stackup', focus: 'Năng lượng truyền trong điện môi (Poynting Vector), f_knee = 0.5/t_r, Luật 3H Crosstalk, PDN Z_target và Stackup 4L-B.' }
  ];
})();
