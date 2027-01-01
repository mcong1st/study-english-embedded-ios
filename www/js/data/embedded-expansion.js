window.LexiApp = window.LexiApp || {};

/* Bản mở rộng trọng tâm (v20): Bổ sung 21 bài giảng cốt lõi (tổng 52 bài) + Lý thuyết sâu + 6 bài Code tay (tổng 24 bài)
 * Tập trung 100% kiến thức thực chiến đi làm, loại bỏ lý thuyết hàn lâm lan man.
 */
(function () {
  const data = window.LexiApp.EMBEDDED_DATA;
  const deep = window.LexiApp.EMBEDDED_DEEP_THEORY;
  const labs = window.LexiApp.EMBEDDED_CODING_LABS;
  if (!data || !deep || !labs) return;

  const extraLessonsByPhase = {
    E1: [
      {
        id: 'e1-l7',
        tag: 'Kỹ năng lõi',
        title: 'Kỹ năng Đọc Datasheet & Sơ đồ Nguyên lý (Schematic Reading) trong 5 phút',
        desc: 'Biết chính xác 5 mục phải đọc đầu tiên trong một Datasheet 200 trang (Absolute Maximum Ratings, Recommended Operating Conditions, Pinout, Electrical Characteristics, Typical Application Circuit) và cách lần dây qua Net Label / Power Rail trên sơ đồ nguyên lý thực tế.',
        formula: 'Quy tắc 5 phút: Max Ratings (chống cháy) → Operating (điều kiện chạy) → Pinout → Typical Circuit → Timing',
        lab: 'Tải Datasheet thật của IC AMS1117-3.3 và STM32F103C8T6, tự khoanh vùng điện áp tối đa chân GPIO, chân 5V-tolerant và tụ lọc khuyến nghị.'
      },
      {
        id: 'e1-l8',
        tag: 'Đo kiểm',
        title: 'Sử dụng Đồng hồ Vạn năng (DMM) & Máy hiện sóng (Oscilloscope) cơ bản',
        desc: 'Làm chủ 4 thang đo sống còn của DMM: Đo thông mạch (khi CHƯA cấp nguồn!), đo áp DC, đo điện trở/diode và đo dòng (nhớ cắm đúng lỗ mA/10A để không đứt cầu chì). Hiểu nguyên tắc Trigger, Timebase, Volts/Div và que đo 10× trên Oscilloscope để bắt nhiễu nguồn & xung PWM.',
        formula: 'Đo áp = song song | Đo dòng = nối tiếp | Đo thông mạch/trở = NGẮT NGUỒN hoàn toàn trước khi đo!',
        lab: 'Thực hành đo sụt áp qua LED, đo dòng tiêu thụ thực tế của mạch Breadboard và đo điện trở Pull-up khi ngắt điện.'
      },
      {
        id: 'e1-l9',
        tag: 'C Nhúng',
        title: 'Struct Padding/Alignment, Union, Endianness & Đóng gói nhị phân (Serialization)',
        desc: 'Hiểu tại sao `sizeof(struct { uint8_t a; uint32_t b; })` lại bằng 8 byte thay vì 5 byte (căn chỉnh bộ nhớ ARM 4-byte), sự khác biệt Little-Endian vs Big-Endian khi giao tiếp giữa MCU với mạng/PC và cách đóng gói từng byte an toàn không phụ thuộc compiler.',
        formula: 'Mẹo tiết kiệm RAM: Xếp trường dữ liệu từ lớn → nhỏ (uint32_t → uint16_t → uint8_t) để giảm tối đa byte đệm!',
        lab: 'Viết chương trình C in kích thước 2 struct cùng trường nhưng khác thứ tự khai báo và kiểm chứng địa chỉ từng trường bằng `offsetof()`.'
      },
      {
        id: 'e1-l10',
        tag: 'C Nhúng',
        title: 'Phạm vi biến (static/extern/const) & Bản đồ Bộ nhớ Flash / RAM (Stack vs Heap)',
        desc: 'Phân biệt chính xác nơi lưu trữ từng loại biến: `const` nằm ở Flash (`.rodata`), biến toàn cục nằm ở `.data`/`.bss` (RAM tĩnh), biến cục bộ nằm trên Stack (tự hủy khi thoát hàm — tuyệt đối không trả về con trỏ tới biến cục bộ!). Hiểu lý do kỹ sư nhúng tránh `malloc()` và cách dùng `static` đóng gói biến nội bộ file `.c`.',
        formula: 'Flash = .text (Code) + .rodata (const) + bản gốc .data  |  RAM = .data + .bss + Stack + Heap',
        lab: 'Biên dịch 1 file C bằng GCC rồi chạy `size a.out` (hoặc `arm-none-eabi-size`), thử thêm từ khóa `const` cho mảng 2KB và quan sát sự dịch chuyển từ RAM sang Flash.'
      }
    ],
    E2: [
      {
        id: 'e2-l7',
        tag: 'Ngắt chuyên sâu',
        title: 'Hệ thống Ngắt NVIC, EXTI, Phân cấp Ưu tiên & Quy tắc vàng viết ISR',
        desc: 'Tách sâu cơ chế ngắt ARM Cortex-M: phần cứng tự lưu 8 thanh ghi lên Stack trong 12 chu kỳ xung, khái niệm Preemption Priority (ngắt lồng nhau) vs Sub-priority, cơ chế cờ Pending (Write-1-to-Clear) và cách chuyển công việc nặng từ ISR sang vòng lặp `main()` bằng cờ `volatile` hoặc Ring Buffer.',
        formula: 'Cortex-M: Số ưu tiên càng NHỎ → quyền ưu tiên càng CAO (0 là cao nhất, 15 là thấp nhất)',
        lab: 'Viết 2 ngắt ngoài EXTI khác mức ưu tiên trên STM32 và kiểm chứng quy tắc không bao giờ gọi `HAL_Delay()` bên trong ISR.'
      },
      {
        id: 'e2-l8',
        tag: 'Giao tiếp I2C',
        title: 'Chuẩn I2C Chuyên sâu: Open-Drain, Khung truyền 7-bit, ACK/NACK & Cứu treo Bus',
        desc: 'Đi sâu vào từng nhịp xung I2C: tính điện trở kéo lên Pull-up (thường 4.7kΩ cho 100kHz, 2.2kΩ cho 400kHz), hiểu rõ Start, Repeated Start, địa chỉ 7-bit + bit R/W (tại sao STM32 hay cần `addr << 1`), cách phát hiện NACK và thủ thuật phát 9 xung clock SCL giải phóng Slave khi bus kẹt SDA = 0.',
        formula: 'Byte địa chỉ trên dây = (Addr_7bit << 1) | R/W  (0 = Write, 1 = Read)',
        lab: 'Viết I2C Bus Scanner (0x03–0x77) + tự viết hàm đọc thanh ghi cảm biến BMP280/DS3231 và giải mã từng bit ACK/NACK trên PulseView.'
      },
      {
        id: 'e2-l9',
        tag: 'Giao tiếp SPI',
        title: 'Chuẩn SPI Tốc độ cao: 4 Mode CPOL/CPHA, Chip Select & Flash ngoài W25Qxx',
        desc: 'Hiểu bản chất thanh ghi dịch vòng (Shift Register) song công của SPI: mỗi lần gửi 1 byte ra MOSI là đồng thời nhận 1 byte về MISO. Làm chủ 4 chế độ CPOL/CPHA, quản lý chân CS cho nhiều thiết bị trên 1 bus và đặc thù bộ nhớ NOR Flash (phải `Write Enable 0x06` và `Sector Erase 4KB` trước khi ghi Page 256B).',
        formula: 'Mode 0 (CPOL=0, CPHA=0) & Mode 3 (CPOL=1, CPHA=1) chiếm >90% linh kiện SPI thực tế',
        lab: 'Giao tiếp chip nhớ SPI Flash W25Q32 đọc đúng JEDEC ID `0xEF4016`, lưu cấu hình và tắt mở nguồn đọc kiểm chứng.'
      },
      {
        id: 'e2-l10',
        tag: 'Giao tiếp CAN',
        title: 'Chuẩn CAN Bus 2.0 Cơ bản: Tín hiệu Vi sai, Arbitration & Bộ lọc ID Phần cứng',
        desc: 'Nắm kiến thức nền tảng cực giá trị cho công nghiệp & ô tô: tại sao CAN chạy 2 dây vi sai CAN_H/CAN_L chống nhiễu mạnh, vai trò IC Transceiver (TJA1050/SN65HVD230) và 2 điện trở đầu cuối 120Ω, cơ chế phân xử ID không mất dữ liệu (ID nhỏ thắng bus) và cách cài đặt CAN Filter trên STM32 để không bị ngập ngắt.',
        formula: 'Tổng trở đo giữa CAN_H và CAN_L khi ngắt nguồn (có 2 đầu cuối 120Ω song song) phải bằng ~60Ω!',
        lab: 'Cấu hình CAN chế độ Loopback Mode ngay trên 1 board STM32 duy nhất (chưa cần mua 2 board!) để tự gửi và nhận lại khung CAN ID 0x123.'
      },
      {
        id: 'e2-l11',
        tag: 'Debug thực chiến',
        title: 'Kỹ năng Debug Phần cứng Đỉnh cao: SWD Breakpoint, SFR View & Logic Analyzer',
        desc: 'Bỏ thói quen chèn `printf()` đoán mò: học dùng ST-Link đặt Hardware Breakpoint, theo dõi biến trực tiếp không dừng CPU bằng Live Expressions, mở cửa sổ SFR kiểm tra từng bit thanh ghi RCC/GPIO/TIM thật đang chạy trong chip, và đặt Trigger cạnh xuống trên PulseView để bắt chính xác khung lỗi.',
        formula: 'Debug chuẩn kỹ sư = Quan sát trạng thái thật (SFR + Memory + Logic Analyzer) → Suy luận → Sửa 1 lần trúng đích',
        lab: 'Cố tình tạo 2 lỗi (sai Baudrate UART & sai địa chỉ I2C) rồi tự dùng PulseView + SFR View tìm ra nguyên nhân trong < 3 phút.'
      }
    ],
    E3: [
      {
        id: 'e3-l6',
        tag: 'Bảo vệ mạch',
        title: 'Mạch Bảo vệ Phần cứng Bền bỉ: Chống ngược cực P-MOSFET, TVS ESD & Cách ly',
        desc: 'Biến mạch thử nghiệm thành mạch công nghiệp không dễ chết: dùng P-MOSFET chống ngược cực gần như không sụt áp (tốt hơn hẳn Diode 0.7V!), bố trí Diode TVS ngay sát cổng USB/RS485/nút nhấn ngoài để xả xung tĩnh điện ESD xuống GND, và dùng Optocoupler/Relay cách ly khi đóng cắt tải AC/24V.',
        formula: 'Đặt Diode TVS càng sát cổng kết nối ngoài (Connector) càng tốt — dòng ESD đi thẳng xuống GND trước khi chạm IC!',
        lab: 'Mô phỏng mạch chống ngược cực dùng P-MOSFET trên LTspice (thử đảo ngược nguồn 12V và kiểm tra Vout = 0V).'
      },
      {
        id: 'e3-l7',
        tag: 'Nguồn xung & EMI',
        title: 'Layout Nguồn Xung Buck & Nguyên lý Đường Hồi Tiếp GND (Chống nhiễu EMI)',
        desc: 'Hiểu tại sao 80% lỗi nhiễu treo mạch xuất phát từ Layout nguồn xung & GND: xác định và thu nhỏ tối đa diện tích vòng lặp chuyển mạch cao tần (Hot Loop: tụ đầu vào → IC Buck → cuộn cảm/diode), quy tắc đặt đường hồi tiếp `FB` xa cuộn cảm, và cách phân vùng Analog/Digital trên chung 1 Solid GND Plane thay vì cắt đứt GND sai cách.',
        formula: 'Dòng cao tần luôn chảy về GND ngay BÊN DƯỚI đường dây tín hiệu (đường có độ tự cảm nhỏ nhất, không phải ngắn nhất!)',
        lab: 'Soi mẫu layout nguồn Buck (như MP1584 / TPS5430) trên Datasheet và tự bố trí lại khối nguồn 24V→5V trên Altium/KiCad.'
      },
      {
        id: 'e3-l8',
        tag: 'Sản xuất PCBA',
        title: 'Kiểm duyệt DFM/DFA, Soi Gerber Viewer & Chuẩn bị Hồ sơ Đặt hàn PCBA (JLCPCB)',
        desc: 'Bước chốt hạ trước khi tiêu tiền đặt mạch: tự mở Gerber Viewer kiểm tra từng lớp đồng, mặt nạ hàn (Solder Mask), chữ in (Silkscreen không đè lên pad), lỗ khoan; xuất đúng định dạng BOM + CPL (Pick & Place) và kiểm tra góc xoay (Rotation) linh kiện SMD khi dùng dịch vụ hàn máy PCBA.',
        formula: 'Checklist 5 giây trước khi đặt mạch: Đủ file Drill (.drl)? Đúng kích thước viền (Edge.Cuts)? Pin 1 IC rõ? Không chữ đè pad?',
        lab: 'Tải bộ Gerber + BOM + CPL của Đồ án 4 lên trình xem thử trực tuyến của JLCPCB để kiểm tra mô phỏng 3D lắp ráp.'
      }
    ],
    E4: [
      {
        id: 'e4-l5',
        tag: 'FreeRTOS nâng cao',
        title: 'Software Timers, Event Groups, Quản lý Heap (heap_4) & Chống Deadlock',
        desc: 'Nắm trọn bộ công cụ hoàn thiện hệ thống RTOS thực tế: dùng Software Timer cho các tác vụ định kỳ nhẹ không cần tạo thêm Task tốn Stack; dùng Event Groups làm cơ chế "Check-in" giám sát nhiều Task trước khi làm mới Watchdog; chọn `heap_4.c` (hỗ trợ ghép khối trống chống phân mảnh) và quy tắc khóa nhiều Mutex theo thứ tự cố định để diệt tận gốc Deadlock.',
        formula: 'Quy tắc diệt Deadlock: Mọi Task cần khóa >1 Mutex phải luôn lấy theo ĐÚNG 1 thứ tự toàn cục (vd: Mutex A trước → Mutex B sau)',
        lab: 'Xây dựng hệ thống giám sát 3 Task bằng `xEventGroupSync` / `xEventGroupWaitBits` kết hợp IWDG Watchdog.'
      },
      {
        id: 'e4-l6',
        tag: 'Chất lượng FW',
        title: 'Hệ thống Log Siêu tốc (SEGGER RTT / Macro Level) & Unit Test Logic C trên PC',
        desc: 'Kỹ sư chuyên nghiệp không in `printf` bừa bãi rồi xóa tay: xây bộ Macro Log phân cấp (`LOG_ERR`, `LOG_WARN`, `LOG_INFO`, `LOG_DBG`) tắt gọn bằng 1 `#define` ở bản Release, biết dùng SEGGER RTT in log tốc độ µs qua dây SWD, và dùng framework **Unity** chạy kiểm thử tự động các module thuật toán (CRC, Parser, Ring Buffer, FSM) ngay trên PC trong 1 giây.',
        formula: '#if LOG_LEVEL >= LOG_LEVEL_INFO  →  tắt toàn bộ chuỗi log thừa tiết kiệm hàng KB Flash ở bản Release!',
        lab: 'Viết 10 ca Unit Test (Unity hoặc `assert.h`) chạy trên GCC PC để kiểm thử tự động module Ring Buffer & CRC8.'
      }
    ],
    E5: [
      {
        id: 'e5-l4',
        tag: 'BLE / IoT',
        title: 'Bluetooth Low Energy (BLE): Kiến trúc GAP/GATT, Notify & Cấu hình Wi-Fi từ Điện thoại',
        desc: 'Rất nhiều sản phẩm IoT thực tế không có màn hình/bàn phím để nhập mật khẩu Wi-Fi. Hiểu rõ 2 tầng cốt lõi của BLE trên ESP32: GAP (Quảng bá Advertising & Kết nối) và GATT (Service + Characteristic với quyền Read/Write/Notify) để kết nối trực tiếp với App nRF Connect trên điện thoại.',
        formula: 'GATT Hierarchy: Peripheral Device → Service (UUID) → Characteristic (Read / Write / Notify)',
        lab: 'Tạo 1 BLE GATT Server trên ESP32 phát dữ liệu cảm biến qua Notify và nhận chuỗi cấu hình từ ứng dụng nRF Connect trên điện thoại.'
      },
      {
        id: 'e5-l5',
        tag: 'Gỡ lỗi sập chip',
        title: 'Bắt & Giải phẫu Lỗi HardFault trên ARM Cortex-M (Đọc Stack Frame, PC & CFSR)',
        desc: 'Khi vi điều khiển rơi vào `HardFault_Handler()` và treo cứng, đừng hoảng loạn: lõi Cortex-M đã tự động đẩy 8 thanh ghi (`R0, R1, R2, R3, R12, LR, PC, xPSR`) lên Stack ngay thời điểm xảy ra tai nạn! Học cách trích `PC` (địa chỉ chính xác dòng C gây sập) và đọc thanh ghi lỗi `SCB->CFSR` (phát hiện chia cho 0, truy cập địa chỉ sai, con trỏ NULL) rồi tra bằng `arm-none-eabi-addr2line`.',
        formula: 'arm-none-eabi-addr2line -e firmware.elf -a -f 0x08001A4C  →  Chỉ thẳng tên hàm & số dòng C gây crash!',
        lab: 'Cố tình gây 1 lỗi dereference con trỏ NULL trên STM32, bắt trong `HardFault_Handler` tùy biến và dùng `addr2line` tìm ra đúng dòng code lỗi.'
      }
    ],
    'B2.1': [
      {
        id: 'b2-l8',
        tag: 'Linux Network & CAN',
        title: '[Hướng B] Lập trình Mạng Socket TCP/UDP & SocketCAN trong Linux C/C++',
        desc: 'Hầu hết thiết bị Embedded Linux đóng vai trò Gateway kết nối mạng công nghiệp với Cloud. Làm chủ Socket chuẩn POSIX (`socket, bind, listen, accept, select/poll/epoll`) và đặc biệt là **SocketCAN** (`PF_CAN`) — đọc/ghi mạng CAN Bus trên Linux bằng đúng API Socket quen thuộc (`can0` / `vcan0` giả lập ngay trên PC!).',
        formula: 'Giả lập CAN ngay trên Ubuntu không cần phần cứng: sudo modprobe vcan && sudo ip link add dev vcan0 type vcan && sudo ip link set up vcan0',
        lab: 'Tạo giao diện `vcan0` trên Ubuntu, viết app C++ gửi/nhận khung CAN qua SocketCAN và kiểm chứng bằng `candump vcan0`.'
      },
      {
        id: 'b2-l9',
        tag: 'U-Boot thực chiến',
        title: '[Hướng B] U-Boot Chuyên sâu: Biến môi trường & Boot qua Mạng TFTP + NFS',
        desc: 'Trong quá trình phát triển Linux Kernel/Driver, nếu mỗi lần sửa code phải rút thẻ SD ra chép lại sẽ cực kỳ tốn thời gian. Thiết lập U-Boot tải Kernel + Device Tree qua **TFTP** và gắn RootFS trực tiếp từ thư mục trên máy Ubuntu qua **NFS** — sửa code trên PC, bấm Reset board là chạy bản mới trong 5 giây!',
        formula: 'U-Boot flow: setenv bootcmd "tftp 0x82000000 zImage; tftp 0x88000000 board.dtb; bootz 0x82000000 - 0x88000000"',
        lab: 'Luyện tương tác U-Boot shell trên QEMU/BeagleBone: dùng `printenv`, `setenv`, `saveenv`, `bdinfo` và cấu hình boot tự động.'
      }
    ],
    'B2.2': [
      {
        id: 'b2-l10',
        tag: 'Platform Driver',
        title: '[Hướng B] Linux Platform Driver, Ngắt IRQ trong Kernel & Driver GPIO/I2C (gpiod)',
        desc: 'Bước nhảy từ Driver cơ bản sang Driver phần cứng công nghiệp: ghép cặp Driver với Device Tree thông qua bảng `of_device_id` (khi khớp chuỗi `compatible`, Kernel tự gọi hàm `probe()`!), quản lý tài nguyên tự động không rò rỉ bằng API `devm_*` (`devm_gpiod_get`, `devm_request_irq`) và xử lý Top-half / Bottom-half (Threaded IRQ / Workqueue) cho công việc chậm.',
        formula: 'API devm_* (Device-Managed Resources): Kernel tự động thu hồi GPIO/IRQ/RAM khi remove driver — chống rò rỉ 100%!',
        lab: 'Viết Platform Driver kết nối nút nhấn trên Raspberry Pi bằng `devm_request_threaded_irq()` in sự kiện ra `dmesg`.'
      }
    ],
    'B2.3': [
      {
        id: 'b2-l11',
        tag: 'Debug Linux',
        title: '[Hướng B] Bộ 4 Công cụ Gỡ lỗi Embedded Linux: dmesg, strace, gdbserver & valgrind',
        desc: 'Nắm trọn bộ vũ khí bắt bệnh hệ thống Embedded Linux thực chiến: `dmesg -w` theo dõi log nhân & lỗi probe Driver; `strace` soi từng System Call (`open/ioctl/read`) xem chương trình đang lỗi quyền hay thiếu file nào; `gdbserver` debug từ xa từ VS Code trên PC sang bo mạch ARM; và `valgrind` / AddressSanitizer bắt tận gốc rò rỉ bộ nhớ (Memory Leak).',
        formula: 'Trên board ARM: gdbserver :2345 ./my_app  |  Trên PC: gdb-multiarch ./my_app → target remote <IP>:2345',
        lab: 'Chạy `strace` và `valgrind --leak-check=full` lên ứng dụng C++ Bài 17 để kiểm chứng 0 byte rò rỉ bộ nhớ khi nhấn Ctrl+C.'
      },
      {
        id: 'b2-l12',
        tag: 'Automotive Chuẩn',
        title: '[Hướng B] Kiến trúc AUTOSAR Classic (MCAL/BSW/RTE/SWC), V-Model & Kiểm thử HIL',
        desc: 'Bức tranh gọn gàng, thực tế giúp bạn đọc hiểu ngay JD và quy trình làm việc tại các công ty Automotive (Bosch, FPT Automotive, LG, VinFast, Renesas): vai trò 3 tầng AUTOSAR (SWC độc lập phần cứng, RTE làm keo dán giao tiếp, BSW/MCAL điều khiển thanh ghi MCU), quy trình phát triển V-Model (Yêu cầu ↔ Test tương ứng từng tầng) và kiểm thử phần cứng vòng kín HIL (Hardware-in-the-Loop).',
        formula: 'V-Model: System Req ↔ System Test | Architecture ↔ Integration Test | Unit Design ↔ Unit Test (Code)',
        lab: 'Vẽ sơ đồ phân lớp lại 1 bài điều khiển quạt nhiệt độ theo tư duy AUTOSAR (SWC điều khiển ↔ RTE ↔ MCAL ADC/PWM).'
      }
    ]
  };

  // Inject extra lessons cleanly into EMBEDDED_DATA.phases (idempotent)
  data.phases.forEach((p) => {
    const extras = extraLessonsByPhase[p.id];
    if (!extras) return;
    const existingIds = new Set(p.lessons.map((l) => l.id));
    extras.forEach((l) => {
      if (!existingIds.has(l.id)) p.lessons.push(l);
    });
  });

  // Add matching deep theory for ALL 21 new lessons!
  Object.assign(deep.lessons, {
    'e1-l7': {
      mechanism: 'Datasheet được viết cho kỹ sư tra cứu, KHÔNG phải tiểu thuyết để đọc từ trang 1 đến trang 200! Thứ tự đọc chuẩn: (1) Trang 1 Features & Block Diagram xem chip làm được gì, (2) bảng Absolute Maximum Ratings (vượt là cháy chip vĩnh viễn!), (3) Recommended Operating Conditions (dải áp/nhiệt chạy ổn định), (4) Pinout & Pin Description (đặc biệt chú ý ký hiệu FT = 5V-tolerant trên STM32), (5) Typical Application Schematic (mạch mẫu chính hãng đã kiểm chứng).',
      handCode: `/* Mẹo đọc nhanh Datasheet STM32F103C8T6:
 * - VDD operating: 2.0V .. 3.6V (Max tuyệt đối: 4.0V -> cắm 5V vào VDD là chết ngay!)
 * - Chân ghi "FT" (Five-volt Tolerant): nhận tín hiệu logic 5V an toàn (như RX UART 5V).
 * - Chân ghi "TTa" (3.3V Analog/ADC): KHÔNG chịu 5V -> vượt 3.6V là hỏng khối ADC!
 * - Reference Manual (RM0008): dùng tra chi tiết TỪNG BIT thanh ghi (Datasheet không có!).
 */`,
      pitfalls: [
        'Nhầm giữa Datasheet (thông số điện, sơ đồ chân, kích thước cơ khí) và Reference Manual (bản đồ thanh ghi từng bit để lập trình).',
        'Tin mù sơ đồ chân ảnh trên Google thay vì kiểm tra Pinout trong Datasheet chính hãng theo đúng gói chân (LQFP48 vs LQFP64).'
      ],
      vibeRule: 'Bạn có thể tải file PDF Datasheet cho AI tóm tắt bảng thông số hoặc danh sách thanh ghi, nhưng PHẢI tự mở đúng số trang gốc đối chiếu lại chân nguồn và địa chỉ thanh ghi.'
    },
    'e1-l8': {
      mechanism: 'Đồng hồ vạn năng (DMM) là "đôi mắt" đầu tiên của kỹ sư phần cứng: đo điện áp mắc song song 2 que vào điểm cần đo và GND; đo dòng mắc nối tiếp (chuyển que đỏ sang lỗ A/mA); đo thông mạch/điện trở đồng hồ tự phát dòng nhỏ nên BẮT BUỘC ngắt nguồn mạch trước khi đo. Khi tín hiệu thay đổi nhanh (PWM, nhiễu gợn nguồn Buck, dao động thạch anh), DMM chỉ hiện giá trị trung bình — lúc đó cần Oscilloscope đặt chế độ Edge Trigger để "đóng băng" dạng sóng trên màn hình.',
      handCode: `/* Quy tắc 4 KHÔNG để không bao giờ làm hỏng đồng hồ & mạch:
 * 1. KHÔNG đo thông mạch / điện trở khi mạch đang cấp điện!
 * 2. KHÔNG để que đỏ ở lỗ đo dòng (10A/mA) rồi chọc song song đo áp 5V/12V -> ngắn mạch nổ cầu chì đồng hồ!
 * 3. Khi đo Oscilloscope: kẹp cá sấu (GND) của que đo luôn nối với GND đất -> tuyệt đối không kẹp vào dây nóng AC!
 * 4. Luôn gạt que đo Oscilloscope sang chế độ 10× khi đo xung tốc độ cao/thạch anh để giảm tải điện dung ký sinh.
 */`,
      pitfalls: [
        'Quên chuyển que đỏ từ lỗ đo dòng về lỗ V/Ω sau khi đo dòng → lần đo áp kế tiếp làm chập cháy nguồn mạch ngay lập tức.',
        'Đo mạch thạch anh bằng que Oscilloscope ở chế độ 1× (điện dung ~100pF) làm tắt luôn dao động thạch anh và tưởng nhầm mạch hỏng!'
      ],
      vibeRule: 'Kỹ năng đo kiểm thực tế không thể Vibe hộ — hãy rèn phản xạ đo nguồn & thông mạch thành thói quen tự động trước mọi lần nạp code.'
    },
    'e1-l9': {
      mechanism: 'CPU ARM Cortex-M đọc từ 32-bit nhanh nhất ở địa chỉ chia hết cho 4 (4-byte aligned). Vì vậy trình biên dịch tự động chèn các byte trống (Padding) vào giữa các trường trong `struct`. Nếu bạn ép thẳng `(uint8_t*)&my_struct` gửi qua UART sang PC/Python, các byte đệm ẩn này làm lệch toàn bộ dữ liệu! Luôn đóng gói từng byte tường minh (Serialization) và quy ước chung thứ tự byte (thường là Little-Endian cho MCU/PC, Big-Endian cho giao thức mạng TCP/IP).',
      handCode: `#include <stdio.h>
#include <stdint.h>
#include <stddef.h>

typedef struct { uint8_t a; uint32_t b; uint8_t c; } bad_t;  // 12 bytes (lãng phí 6 byte padding!)
typedef struct { uint32_t b; uint8_t a; uint8_t c; } good_t; //  8 bytes (tiết kiệm 33% RAM!)

/* Đóng gói uint32_t sang mảng byte Little-Endian an toàn 100% mọi nền tảng: */
static inline void put_u32_le(uint8_t *dst, uint32_t v) {
    dst[0] = (uint8_t)(v & 0xFFU);
    dst[1] = (uint8_t)((v >> 8U) & 0xFFU);
    dst[2] = (uint8_t)((v >> 16U) & 0xFFU);
    dst[3] = (uint8_t)((v >> 24U) & 0xFFU);
}`,
      pitfalls: [
        'Lạm dụng `__attribute__((packed))` bừa bãi trên ARM Cortex-M0 → truy cập con trỏ 32-bit không căn chỉnh địa chỉ gây HardFault ngay lập tức!',
        'Quên kiểm tra thứ tự byte khi giao tiếp cảm biến I2C (đa số cảm biến như MPU6050, SHT30 gửi byte cao MSB trước — Big-Endian!).'
      ],
      vibeRule: 'Sau khi hiểu Alignment & Endianness, bạn có thể Vibe sinh các cặp hàm `encode_* / decode_*` cho hàng chục gói tin cảm biến và tự kiểm tra bằng `offsetof` / Unit Test.'
    },
    'e1-l10': {
      mechanism: 'Trên MCU chỉ có 20KB–128KB SRAM nhưng có 64KB–512KB Flash. Mọi bảng tra (LUT), font màn hình OLED, chuỗi cố định nếu quên thêm từ khóa `const` sẽ bị copy vào vùng `.data` đốt sạch RAM quý giá! Từ khóa `static` có 2 nghĩa cực hữu ích: (1) ở cấp file (`static int x;`), nó giấu biến/hàm riêng trong file `.c` đó giúp tránh đụng tên toàn cục (Encapsulation); (2) ở trong hàm, nó giữ nguyên giá trị giữa các lần gọi hàm mà nằm ở RAM tĩnh (không tốn Stack).',
      handCode: `/* So sánh tiết kiệm RAM trên STM32: */
const uint8_t OLED_FONT_5X7[480] = { /* ... */ }; // Nằm 100% trong FLASH (.rodata), tốn 0 byte RAM!

static uint32_t s_internal_counter = 0; // Chỉ nhìn thấy trong file .c này (đóng gói sạch)

/* LỖI KINH ĐIỂN - TUYỆT ĐỐI TRÁNH: */
// char *bad_func(void) { char tmp[32] = "err"; return tmp; } // tmp bị hủy ngay khi thoát hàm (Dangling Pointer)!`,
      pitfalls: [
        'Khai báo bảng font OLED hay mảng hình ảnh 4KB mà quên chữ `const` → chiếm mất 4KB RAM vô ích.',
        'Trả về địa chỉ của biến cục bộ (nằm trên Stack) ra ngoài hàm → dữ liệu bị ghi đè ngẫu nhiên cực khó debug.'
      ],
      vibeRule: 'Mỗi khi Vibe code C cho MCU, kiểm tra 2 điểm: mọi bảng hằng số đã có `const` chưa? Có hàm nào cấp phát mảng cục bộ quá lớn (>512B) trên Stack không?'
    },
    'e2-l7': {
      mechanism: 'Khi tín hiệu kích hoạt EXTI/Timer/UART, bộ điều khiển ngắt NVIC so sánh Preemption Priority với tác vụ hiện tại. Nếu cao hơn, CPU tự động tạm dừng lệnh hiện tại, đẩy 8 thanh ghi ngữ cảnh lên Stack trong đúng 12 chu kỳ xung, nhảy vào địa chỉ ISR trong Vector Table, chạy xong thì tự động khôi phục 8 thanh ghi và quay lại chỗ cũ. Nếu ngắt A đang chạy và có ngắt B có Preemption Priority CAO HƠN (số nhỏ hơn) ập đến, B sẽ ngắt ngang A (Nested Interrupt).',
      handCode: `/* Cấu hình nhóm ưu tiên NVIC chuẩn (4 bit Preemption, 0 bit Sub-priority — khuyến nghị cho FreeRTOS): */
NVIC_SetPriorityGrouping(3U); // Priority Group 4: 0..15 mức Preemption độc lập

/* Nguyên tắc: SysTick (ưu tiên cao cho HAL_Delay) > Giao tiếp tốc độ cao > Nút nhấn */
NVIC_SetPriority(USART1_IRQn, 5U);
NVIC_EnableIRQ(USART1_IRQn);`,
      pitfalls: [
        'Gọi `printf()` hay `HAL_I2C_Master_Transmit()` bên trong ISR → giữ CPU quá lâu làm mất dữ liệu các ngắt tốc độ cao khác hoặc gây Deadlock.',
        'Không biết trên ARM Cortex-M, mức ưu tiên `0` là CAO NHẤT chứ không phải thấp nhất!'
      ],
      vibeRule: 'Bạn tự quy hoạch bảng mức ưu tiên NVIC cho toàn dự án (ví dụ: DMA/UART = 5, Timer = 6, EXTI nút nhấn = 8); khi Vibe code ISR, kiểm tra 100% ISR chỉ gán cờ hoặc đẩy Queue/RingBuffer.'
    },
    'e2-l8': {
      mechanism: 'Bus I2C chỉ gồm 2 dây Open-Drain (SDA truyền dữ liệu, SCL cấp xung nhịp) kéo lên 3.3V bằng điện trở Pull-up. Mọi giao dịch đều do Master chủ động: phát START → gửi 7-bit địa chỉ + 1 bit R/W → ở nhịp thứ 9 Master thả SDA để Slave kéo xuống 0 báo ACK (nếu giữ ở 1 là NACK — sai địa chỉ hoặc IC chưa cấp nguồn!). Khi đọc thanh ghi của cảm biến, Master phải gửi địa chỉ thanh ghi ở chế độ Write trước, rồi phát REPEATED START chuyển sang Read để nhận dữ liệu.',
      handCode: `/* Tính điện trở kéo lên I2C thực tế (3.3V):
 * - Standard Mode (100 kHz): 4.7 kΩ (chạy ổn định cho đa số mạch Breadboard/PCB nhỏ)
 * - Fast Mode (400 kHz):     2.2 kΩ (giúp sườn lên của xung vuông gọn sắc, không bị bo tròn!)
 * - Mẹo: Nếu trên mạch gắn 3 module I2C đã có sẵn trở kéo lên 10kΩ song song -> tổng trở tương đương = 3.3kΩ (đủ tốt!).
 */`,
      pitfalls: [
        'Quên điện trở kéo lên ngoài (chỉ bật Pull-up nội ~40kΩ của STM32) → xung bị méo dạng tam giác, chạy 100kHz đã lỗi liên tục.',
        'Chưa xử lý lỗi Bus Hang (SDA bị Slave giữ 0 sau khi MCU reset giữa chừng) → phải có hàm phát 9 xung SCL lúc khởi động.'
      ],
      vibeRule: 'Khi Vibe viết driver cho bất kỳ cảm biến I2C mới nào, luôn yêu cầu AI trích đúng địa chỉ 7-bit và mã thanh ghi `WHO_AM_I` từ Datasheet rồi kiểm chứng ngay bằng Logic Analyzer.'
    },
    'e2-l9': {
      mechanism: 'Bên trong cả Master và Slave SPI đều là một thanh ghi dịch 8-bit nối thành vòng tròn qua 2 dây MOSI và MISO. Mỗi nhịp xung SCK do Master tạo ra, 1 bit bị đẩy từ Master sang Slave đồng thời 1 bit từ Slave đẩy về Master. Vì vậy SPI luôn Full-Duplex và muốn ĐỌC dữ liệu, Master bắt buộc phải gửi byte rác `0xFF` để tạo xung nhịp! Chân CS (Active-Low) chọn đúng 1 Slave được phép nói trên dây MISO.',
      handCode: `/* Quy trình ghi 1 trang vào SPI Flash W25Q32 (nhớ 3 bước bắt buộc!):
 * 1. Sector Erase (nếu vùng nhớ chưa trống 0xFF):
 *    CS=0 -> 0x06 (Write Enable) -> CS=1
 *    CS=0 -> 0x20 + Addr[23:16] + Addr[15:8] + Addr[7:0] -> CS=1 -> wait_busy() (~45ms)
 * 2. Page Program (tối đa 256 byte, KHÔNG vượt biên 0xXX00):
 *    CS=0 -> 0x06 (Write Enable) -> CS=1
 *    CS=0 -> 0x02 + Addr(3 bytes) + Data[0..n-1] -> CS=1 -> wait_busy() (~3ms)
 */`,
      pitfalls: [
        'Ghi trực tiếp dữ liệu mới lên vùng NOR Flash đã có dữ liệu cũ mà không Erase Sector trước → bit chỉ đổi được từ `1→0` (không đổi được `0→1`), dữ liệu đọc ra bị sai nát!',
        'Chọn sai CPOL/CPHA → dữ liệu đọc ra bị dịch đi 1 bit (ví dụ `0xEF` đọc thành `0x77` hoặc `0xDE`).'
      ],
      vibeRule: 'Hiểu bản chất Shift Register + đặc thù Erase/Page 256B trước; sau đó có thể Vibe sinh lớp trừu tượng gắn thư viện **LittleFS** lên trên W25Q32 để lưu file JSON/Log cực chuyên nghiệp!'
    },
    'e2-l10': {
      mechanism: 'Vi điều khiển STM32 chỉ có khối CAN Controller xuất mức logic `CAN_TX/CAN_RX` 3.3V — bắt buộc đi qua IC **CAN Transceiver** (như TJA1050/SN65HVD230) để biến thành cặp tín hiệu vi sai `CAN_H / CAN_L` chống nhiễu cực mạnh trên quãng đường hàng trăm mét. Khi 2 node phát cùng lúc, cơ chế **Arbitration** theo bit trội (0 thắng 1) đảm bảo gói tin có ID nhỏ hơn tiếp tục truyền bình thường mà không hề xảy ra va chạm mất gói!',
      handCode: `/* Cấu hình CAN Loopback & Filter chấp nhận tất cả ID trên STM32 (test chỉ với 1 board!):
 * - Mode: CAN_MODE_LOOPBACK (gói phát ra tự quay vòng về FIFO0 -> test logic cực nhanh!)
 * - Filter Bank 0: Mode = IDMASK, Scale = 32-bit, IdHigh=0, IdLow=0, MaskHigh=0, MaskLow=0
 * - QUAN TRỌNG: Trên STM32, nếu KHÔNG cấu hình ít nhất 1 Filter Bank, CAN sẽ KHÔNG BAO GIỜ nhận bất kỳ gói tin nào!
 */`,
      pitfalls: [
        'Quên cấu hình CAN Hardware Filter trên STM32 → gửi đi thấy trên Logic Analyzer nhưng FIFO nhận luôn trống trơn 0 gói!',
        'Nối trực tiếp 2 chân `CAN_TX`/`CAN_RX` giữa 2 board mà không có IC Transceiver và điện trở kết thúc 120Ω.'
      ],
      vibeRule: 'Tự test qua được chế độ Loopback và tính được Bit Timing (Prescaler, BS1, BS2 cho 500kbps) trước khi dùng AI sinh bộ giải mã tín hiệu từ file `.dbc` công nghiệp.'
    },
    'e2-l11': {
      mechanism: 'Debug nhúng chuyên nghiệp dựa trên dữ liệu đo thực tế thay vì đoán mò. Qua giao diện SWD (chỉ 2 dây SWDIO + SWCLK), bộ nạp ST-Link dừng trực tiếp lõi ARM Cortex-M tại Hardware Breakpoint, cho phép bạn soi giá trị thật của mọi thanh ghi ngoại vi (cửa sổ SFRs) và từng ô RAM. Bên ngoài chip, Logic Analyzer 24MHz (kết hợp PulseView) ghi lại hàng triệu mẫu mức logic 0/1 theo thời gian và tự giải mã thành chữ/số Hex của UART, I2C, SPI, CAN!',
      handCode: `/* Quy trình Debug thần tốc 3 phút khi ngoại vi không chạy:
 * 1. Mở SFR View trong STM32CubeIDE -> kiểm tra bit Clock trong RCC đã lên 1 chưa?
 * 2. Kiểm tra thanh ghi GPIO (MODER/AFR) xem chân đã chuyển đúng sang Alternate Function chưa?
 * 3. Kẹp Logic Analyzer (đừng quên dây GND!) -> đặt Trigger Falling Edge -> soi sóng giải mã trên PulseView!
 */`,
      pitfalls: [
        'Kẹp các kênh CH0–CH7 của Logic Analyzer vào mạch nhưng QUÊN kẹp dây GND chung → tín hiệu bắt toàn nhiễu rác hoặc không thấy gì.',
        'Đặt tốc độ lấy mẫu (Sample Rate) của Logic Analyzer quá thấp (phải đặt tối thiểu ≥ 4× tần số tín hiệu cần đo; ví dụ SPI 4MHz cần lấy mẫu 16–24MHz).'
      ],
      vibeRule: 'Khi gặp bug khó, hãy copy ảnh/log khung giải mã thực tế từ PulseView và giá trị thanh ghi SFR đưa cho AI phân tích — kết quả chẩn đoán chính xác gấp 10 lần hỏi chung chung!'
    },
    'e3-l6': {
      mechanism: 'Một mạch điện tử rời khỏi bàn thí nghiệm sẽ đối mặt với 3 sát thủ: cắm ngược nguồn, phóng tĩnh điện từ tay người (ESD lên tới 8kV–15kV!) và xung nhiễu khi đóng cắt tải cảm/động cơ. Dùng P-MOSFET mắc ngược nguồn vào (Drain về nguồn vào, Source ra mạch, Gate kéo xuống GND qua trở + Zener 12V nếu nguồn >15V) cho sụt áp cực nhỏ (<0.05V) thay vì mất 0.7V như Diode thường. Diode TVS (như USBLC6-2SC6 cho USB, SMBJ5.0A cho nguồn 5V) có thời gian đáp ứng cỡ pico-giây, kẹp chặt xung sét/ESD xuống GND trước khi vào tới chip.',
      handCode: `/* Mạch chống ngược cực P-MOSFET (Low-loss Reverse Polarity Protection):
 * - Cắm ĐÚNG (+12V vào Drain): Diode thân dẫn trước -> Source lên ~11.3V -> Vgs = 0 - 11.3V = -11.3V -> P-MOS MỞ HOÀN TOÀN!
 * - Cắm NGƯỢC (-12V vào Drain): Diode thân chặn & Vgs > 0 -> P-MOS KHÓA CHẶT -> bảo vệ 100% mạch phía sau!
 * - Nếu Vin > 18V: thêm Zener 12V giữa Gate–Source + trở 100kΩ xuống GND để bảo vệ cực Gate không vượt Vgs(max) ±20V.
 */`,
      pitfalls: [
        'Đặt Diode TVS bảo vệ USB/RS485 ở tận sát chân MCU thay vì đặt ngay sát cổng cắm ngoài (Connector) → xung ESD kịp lan sang các đường mạch khác trên đường đi.',
        'Dùng P-MOSFET chống ngược cực cho nguồn 24V mà quên Zener bảo vệ cực Gate → Vgs = -24V làm thủng lớp oxit cực Gate ngay lần cắm đầu tiên!'
      ],
      vibeRule: 'Luôn kiểm tra 3 thông số của TVS trong Datasheet (Working Voltage V_rwm > V_mạch, Clamping Voltage V_c < V_max_IC, Capacitance thấp cho USB/CAN) trước khi chốt BOM.'
    },
    'e3-l7': {
      mechanism: 'Mạch nguồn xung Buck đóng cắt dòng hàng Ampe ở tần số 300kHz–2MHz, tạo ra dòng biến thiên cực gắt (di/dt lớn) trong vòng lặp **Hot Loop** (tụ gốm đầu vào `Cin` → công tắc trên/dưới trong IC Buck → GND tụ `Cin`). Vòng lặp này càng rộng thì nó phát sóng nhiễu EMI càng mạnh! Quy tắc vàng: đặt tụ `Cin` sát chân VIN & GND của IC Buck nhất có thể, đi đường đồng rộng dạng Polygon cho node `SW` (chuyển mạch) thật ngắn gọn, và kéo đường phản hồi `FB` từ sau tụ đầu ra tránh xa cuộn cảm.',
      handCode: `/* Quy tắc Layout Nguồn Buck 4 điểm vàng:
 * 1. Tụ Cin (10uF + 100nF) đặt SÁT CHÂN VIN & GND của IC Buck (< 2mm).
 * 2. Node chuyển mạch SW (nối ra cuộn cảm L) phải NGẮN và GỌN nhất có thể (đừng phủ đồng rộng quá vì nó phát nhiễu điện trường!).
 * 3. Đường Feedback (FB) đi vòng xa cuộn cảm L, đặt cầu trở chia áp FB sát chân FB của IC.
 * 4. Dùng chung 1 Solid GND Plane liên tục và phân vùng đặt linh kiện Analog riêng 1 góc (tránh cắt rãnh chia đôi GND nếu chưa thành thạo!).
 */`,
      pitfalls: [
        'Cắt đôi mặt phẳng GND thành AGND và DGND rồi để dây SPI chạy bắc cầu qua khe cắt → biến khe cắt thành ăng-ten bức xạ nhiễu cực mạnh!',
        'Kéo dây `FB` luồn ngay dưới bụng cuộn cảm Buck → nhiễu từ trường cảm ứng vào chân hồi tiếp làm điện áp đầu ra dao động hỗn loạn.'
      ],
      vibeRule: 'Mọi Datasheet IC Buck uy tín (TI, MPS) đều có mục **Layout Example** mẫu — hãy bám sát 95% hình layout mẫu chính hãng đó!'
    },
    'e3-l8': {
      mechanism: 'DFM (Design for Manufacturability) đảm bảo nhà máy gia công đúng như bạn vẽ mà không bị lỗi chập mạch hay tróc pad. Trước khi bấm đặt hàng trên JLCPCB/PCBWay, mở bộ file Gerber đã xuất bằng trình xem độc lập (Gerber Viewer trong KiCad hoặc trang web nhà máy) kiểm tra từng lớp. Nếu dùng dịch vụ hàn máy PCBA, file **CPL (Centroid / Pick-and-Place)** chứa tọa độ (X, Y) và góc xoay (Rotation) — các thư viện khác nhau đôi khi lệch góc 90°/180° nên BẮT BUỘC xem bản dựng 3D Assembly Preview của nhà máy!',
      handCode: `/* Bộ 4 tệp chuẩn bàn giao sản xuất phần cứng (Release Package):
 * 1. gerber_v1.0.zip : Top/Bottom Copper, Inner1/2, SolderMask, Silkscreen, Paste, Edge.Cuts, Drill (.drl)
 * 2. BOM_v1.0.csv    : Designator, Value, Footprint, LCSC Part # (Cxxxx)
 * 3. CPL_v1.0.csv    : Designator, Mid X, Mid Y, Layer, Rotation
 * 4. Schematic_v1.0.pdf + Ảnh 3D Top/Bottom để lưu trong /hardware của GitHub!
 */`,
      pitfalls: [
        'Quên kiểm tra bản dựng 3D PCBA → IC LQFP hoặc Diode bị máy gắn xoay ngược 180°, nhận mạch về phải khò tháo hàn lại toàn bộ!',
        'Không bỏ chọn lớp `F.Fab` hoặc để chữ Silkscreen nhỏ dưới 0.8mm làm mờ nhòe không đọc được ký hiệu linh kiện.'
      ],
      vibeRule: 'Bạn có thể cài plugin miễn phí **JLCPCB Tools** ngay trong KiCad/Altium để xuất trọn bộ Gerber + BOM + CPL tự động chuẩn hóa góc xoay trong 1 cú click!'
    },
    'e4-l5': {
      mechanism: 'FreeRTOS cung cấp 5 mô hình cấp phát Heap (`heap_1`..`heap_5`): trong thực tế công nghiệp, **`heap_4.c`** là lựa chọn tiêu chuẩn vì nó hỗ trợ giải phóng và tự động gộp các vùng trống liền kề chống phân mảnh bộ nhớ. **Event Groups** lưu 24 cờ bit nguyên tử trong 1 biến duy nhất — cực kỳ hoàn hảo để làm "Trạm kiểm soát Watchdog": mỗi Task định kỳ bật 1 bit của mình lên, Task Watchdog chỉ refresh IWDG khi TẤT CẢ các bit đều đã bật!',
      handCode: `/* Giám sát sức khỏe đa Task bằng Event Groups + Watchdog: */
#define BIT_SENSOR_OK   (1U << 0)
#define BIT_COMM_OK     (1U << 1)
#define ALL_TASKS_OK    (BIT_SENSOR_OK | BIT_COMM_OK)

void vWatchdogTask(void *arg) {
    for (;;) {
        EventBits_t bits = xEventGroupWaitBits(xHealthEvt, ALL_TASKS_OK, pdTRUE, pdTRUE, pdMS_TO_TICKS(1000));
        if ((bits & ALL_TASKS_OK) == ALL_TASKS_OK) {
            iwdg_refresh(); // Chỉ cho Watchdog ăn khi CẢ 2 Task đều khỏe mạnh!
        }
    }
}`,
      pitfalls: [
        'Để Callback của Software Timer gọi hàm chặn/chờ (`vTaskDelay`, `xQueueReceive` với timeout > 0) → làm đứng luôn Timer Daemon Task của toàn hệ thống!',
        'Khóa 2 Mutex theo thứ tự ngược nhau ở 2 Task khác nhau tạo Deadlock khó phát hiện cho tới khi chạy tải nặng.'
      ],
      vibeRule: 'Vẽ sơ đồ quan hệ sở hữu Mutex & Event Bits bằng tay trước, sau đó Vibe sinh khung Task Watchdog cực gọn và an toàn.'
    },
    'e4-l6': {
      mechanism: 'Trên hệ thống nhúng, việc gỡ lỗi sẽ nhanh gấp 5 lần khi bạn tách phần logic thuần C (Parser, CRC, Ring Buffer, bộ lọc, FSM) ra khỏi phần cứng để chạy **Unit Test ngay trên PC** bằng GCC trong < 1 giây! Còn khi chạy trên chip thật, **SEGGER RTT** ghi chuỗi log trực tiếp vào 1 Ring Buffer trong SRAM để mạch nạp đọc lên PC qua dây SWD với tốc độ chỉ vài micro-giây (không tốn chân UART, không làm chậm thời gian thực).',
      handCode: `/* Bộ Macro Logging phân cấp không tốn Flash khi tắt ở bản Release: */
#define LOG_LEVEL 3 // 0=OFF, 1=ERR, 2=WARN, 3=INFO, 4=DBG
#if LOG_LEVEL >= 1
  #define LOG_E(fmt, ...) printf("[ERR] " fmt "\\r\\n", ##__VA_ARGS__)
#else
  #define LOG_E(fmt, ...) ((void)0)
#endif
#if LOG_LEVEL >= 3
  #define LOG_I(fmt, ...) printf("[INF] " fmt "\\r\\n", ##__VA_ARGS__)
#else
  #define LOG_I(fmt, ...) ((void)0)
#endif`,
      pitfalls: [
        'Để nguyên hàng chục câu `printf` debug ở bản sản phẩm cuối cùng → phình Flash 10–15KB và làm lệch nhịp thời gian thực.',
        'Viết mã trộn chặt thanh ghi phần cứng vào giữa thuật toán khiến không thể chạy Unit Test trên PC.'
      ],
      vibeRule: 'Đây là nơi **Vibe Coding phát huy sức mạnh khủng nhất**: sau khi bạn viết xong module C thuần (Parser/FSM/RingBuffer), hãy nhờ AI sinh 20 ca Unit Test phủ sạch mọi trường hợp biên (Edge Cases) bằng Unity!'
    },
    'e5-l4': {
      mechanism: 'Khác với Bluetooth Classic truyền âm thanh tốn pin, **BLE (Bluetooth Low Energy)** được thiết kế cho thiết bị IoT gửi các gói dữ liệu nhỏ vài chục byte và ngủ ngay. Gồm 2 lớp: **GAP** lo việc phát sóng quảng bá (Advertising) để điện thoại quét thấy tên thiết bị và thiết lập kết nối; **GATT** tổ chức dữ liệu như 1 bảng gồm các **Service** (vd: Battery Service) chứa các **Characteristic** (Read/Write/Notify — Notify cho phép ESP32 tự chủ động đẩy dữ liệu mới lên điện thoại mà điện thoại không cần hỏi liên tục).',
      handCode: `/* Luồng BLE GATT phổ biến trong sản phẩm thực tế (ESP-IDF NimBLE):
 * 1. Thiết bị bật nguồn -> GAP Advertising phát tên "EMB-NODE-01" (300ms/lần).
 * 2. Điện thoại (App nRF Connect / Flutter) kết nối -> đọc danh sách GATT Services.
 * 3. Điện thoại ghi SSID/Pass vào Characteristic [Write] -> ESP32 lưu NVS & nối Wi-Fi.
 * 4. ESP32 gửi nhiệt độ/trạng thái lên điện thoại qua Characteristic [Notify].
 */`,
      pitfalls: [
        'Dùng ngăn xếp Bluedroid quá nặng khi chỉ cần BLE → nên chọn **NimBLE** trong ESP-IDF (tiết kiệm >50KB RAM và hàng trăm KB Flash!).',
        'Gửi dữ liệu vượt quá kích thước MTU mặc định (23 byte → chỉ còn 20 byte payload) mà chưa thương lượng MTU Exchange.'
      ],
      vibeRule: 'Hiểu rõ cấu trúc GAP/GATT/UUID & MTU trước; dùng các ví dụ chuẩn `nimble/bleprph` của ESP-IDF làm gốc rồi Vibe mở rộng thêm các Characteristic cho ứng dụng của bạn.'
    },
    'e5-l5': {
      mechanism: 'Khi CPU ARM Cortex-M gặp lỗi nghiêm trọng (chia cho 0 khi bật DIV_0_TRP, truy cập con trỏ NULL/địa chỉ không tồn tại, nhảy vào hàm địa chỉ chẵn, tràn Stack), nó lập tức nhảy vào `HardFault_Handler()`. Trước khi nhảy, phần cứng tự động lưu 8 thanh ghi lên Stack hiện tại (MSP hoặc PSP): trong đó **`stack[6]` chính là `PC` (địa chỉ lệnh gây sập)** và **`stack[5]` là `LR` (nơi gọi hàm trước đó)**. Đọc thêm `SCB->CFSR` (Configurable Fault Status Register) sẽ cho biết chính xác loại lỗi (MemManage / BusFault / UsageFault)!',
      handCode: `/* Trích xuất khung Stack trong HardFault_Handler (ARM Cortex-M3/M4): */
void hardfault_c_handler(uint32_t *sp) {
    volatile uint32_t r0   = sp[0], r1 = sp[1], r2 = sp[2], r3 = sp[3];
    volatile uint32_t r12  = sp[4], lr = sp[5], pc = sp[6], psr = sp[7];
    volatile uint32_t cfsr = SCB->CFSR;   // Bit lỗi chi tiết (Usage/Bus/MemFault)
    volatile uint32_t bfar = SCB->BFAR;   // Địa chỉ bộ nhớ truy cập sai (nếu BFARVALID=1)
    (void)r0;(void)r1;(void)r2;(void)r3;(void)r12;(void)lr;(void)pc;(void)psr;(void)cfsr;(void)bfar;
    __BKPT(0); // Tự dừng ngay trong Debugger để đọc trực tiếp pc, lr, cfsr!
    while (1) {}
}`,
      pitfalls: [
        'Để nguyên `while(1) {}` rỗng mặc định trong `HardFault_Handler()` nên mỗi lần chip treo chỉ biết tắt nguồn bật lại mà không bao giờ tìm ra nguyên nhân.',
        'Trong hệ thống FreeRTOS, Task chạy bằng **PSP** còn ngắt chạy bằng **MSP** → phải kiểm tra bit 2 của `LR` (`EXC_RETURN`) trong đoạn assembly wrapper để chọn đúng `MSP` hay `PSP`!'
      ],
      vibeRule: 'Lưu sẵn 1 file `fault_handler.c` dùng chung cho mọi dự án STM32; khi dính crash, bạn chỉ cần chạy `arm-none-eabi-addr2line` ra đúng dòng lỗi rồi sửa dứt điểm.'
    },
    'b2-l8': {
      mechanism: 'Trên Embedded Linux, cả mạng IP (TCP/UDP) lẫn mạng ô tô **SocketCAN** đều dùng chung giao diện POSIX Socket siêu nhất quán (`socket()`, `bind()`, `read()`, `write()`). Khi bật giao diện `can0` (hoặc `vcan0` giả lập trên Ubuntu), mỗi lệnh `read(sock, &frame, sizeof(struct can_frame))` trả về trọn vẹn 1 khung CAN gồm `can_id`, `can_dlc` và 8 byte `data[]` mà không phải đụng một dòng thanh ghi nào!',
      handCode: `/* Gửi 1 khung CAN ID 0x123 qua SocketCAN trên Linux C/C++: */
#include <linux/can.h>
#include <linux/can/raw.h>
#include <sys/socket.h>
#include <net/if.h>
#include <sys/ioctl.h>
#include <string.h>
#include <unistd.h>

int send_can_sample(int s) {
    struct can_frame f = {0};
    f.can_id  = 0x123;
    f.can_dlc = 2;
    f.data[0] = 0xAA; f.data[1] = 0x55;
    return (int)write(s, &f, sizeof(f));
}`,
      pitfalls: [
        'Quên xử lý đọc thiếu byte (Short Read / Partial Write) trên TCP Socket vì TCP là luồng byte liên tục chứ không phải từng gói rời như UDP/CAN.',
        'Chưa bật link CAN trước khi chạy app (`sudo ip link set can0 up type can bitrate 500000`) dẫn tới lỗi `Network is down`.'
      ],
      vibeRule: 'Tự chạy thành công vòng gửi/nhận trên `vcan0` bằng tay trước; sau đó có thể Vibe mở rộng thêm `epoll` phục vụ đồng thời nhiều kết nối TCP + CAN.'
    },
    'b2-l9': {
      mechanism: 'U-Boot là bootloader tiêu chuẩn trên hầu hết bo mạch ARM Linux. Điểm mạnh nhất của U-Boot khi phát triển là **Netboot**: thay vì rút thẻ SD cắm vào máy tính chép lại Kernel mới mỗi 5 phút, U-Boot kết nối Ethernet tới máy PC Ubuntu, tải `zImage`/`Image` và `.dtb` qua giao thức **TFTP** trong 1 giây, rồi truyền tham số `root=/dev/nfs nfsroot=...` để Linux gắn trực tiếp thư mục RootFS trên ổ cứng PC!',
      handCode: `# Các lệnh U-Boot thực chiến hay dùng nhất trên console UART:
=> printenv                # Xem toàn bộ biến môi trường boot
=> setenv serverip 192.168.1.10
=> setenv ipaddr   192.168.1.50
=> ping 192.168.1.10       # Kiểm tra mạng giữa board và máy Ubuntu
=> tftp 0x82000000 zImage  # Tải Kernel mới trực tiếp vào RAM
=> saveenv                 # Lưu cấu hình xuống thẻ SD/eMMC`,
      pitfalls: [
        'Nạp `zImage` và `.dtb` vào 2 địa chỉ RAM quá gần nhau khiến Kernel lúc giải nén ghi đè làm hỏng Device Tree → treo im lặng ngay dòng `Starting kernel ...`!',
        'Tường lửa Ubuntu chặn cổng UDP 69 (TFTP) hoặc chưa bật dịch vụ `nfs-kernel-server`.'
      ],
      vibeRule: 'Thiết lập thành công môi trường TFTP + NFS 1 lần sẽ tiết kiệm cho bạn hàng chục giờ đồng hồ trong suốt quá trình học Kernel & Driver.'
    },
    'b2-l10': {
      mechanism: 'Trong nhân Linux hiện đại, bạn không bao giờ gán cứng địa chỉ chân GPIO trong code C của Driver. Thay vào đó, bạn viết **Platform Driver** khai báo bảng `of_device_id` chứa chuỗi `compatible`. Khi khởi động, Kernel đọc Device Tree thấy node trùng `compatible` → tự động gọi hàm `probe(struct platform_device *pdev)` của bạn! Bên trong `probe`, dùng bộ hàm `devm_*` (`devm_gpiod_get`, `devm_request_threaded_irq`) để mọi tài nguyên tự giải phóng sạch sẽ khi gỡ driver.',
      handCode: `/* Ghép cặp Device Tree <-> Linux Platform Driver bằng bảng of_device_id: */
static const struct of_device_id my_btn_ids[] = {
    { .compatible = "custom,emb-button" },
    { /* sentinel */ }
};
MODULE_DEVICE_TABLE(of, my_btn_ids);

static struct platform_driver my_btn_driver = {
    .probe  = my_btn_probe,
    .driver = { .name = "emb-button", .of_match_table = my_btn_ids },
};
module_platform_driver(my_btn_driver);`,
      pitfalls: [
        'Quên dòng `{ /* sentinel */ }` kết thúc mảng `of_device_id` → Kernel đọc tràn bộ nhớ khi quét bảng!',
        'Thực hiện thao tác chậm (đọc I2C, ngủ `msleep`) ngay trong Top-half Hard IRQ thay vì dùng `devm_request_threaded_irq()` (Threaded Bottom-half).'
      ],
      vibeRule: 'Nắm chắc vòng đời `probe()`/`remove()` và `devm_*`; khi Vibe viết Platform Driver, luôn kiểm tra mọi giá trị lỗi qua `IS_ERR()` và `PTR_ERR()`.'
    },
    'b2-l11': {
      mechanism: 'Môi trường Linux cho bạn sức mạnh chẩn đoán vượt xa vi điều khiển nếu biết dùng đúng 4 lệnh: `dmesg -w` hiển thị log từ Kernel/Driver theo thời gian thực; `strace ./app` in ra từng System Call mà ứng dụng gọi xuống nhân (bắt ngay lỗi thiếu quyền `EACCES`, sai đường dẫn `ENOENT`, sai `ioctl`); `gdbserver` cho phép đặt breakpoint trực tiếp trên bo mạch ARM từ máy tính Ubuntu; và `valgrind` / `-fsanitize=address` phát hiện 100% lỗi rò rỉ bộ nhớ và truy cập vượt mảng.',
      handCode: `# 4 lệnh debug kinh điển của kỹ sư Embedded Linux:
dmesg -wH                          # Xem log Kernel/Driver realtime có mốc giờ dễ đọc
strace -e trace=openat,ioctl,read ./my_sensor_app
valgrind --leak-check=full ./my_sensor_app
gdbserver :2345 ./my_sensor_app    # Mở cổng remote debug từ PC`,
      pitfalls: [
        'Biên dịch không có cờ `-g` khiến `gdbserver` không hiện được tên biến và số dòng C khi debug.',
        'Bỏ qua cảnh báo memory leak nhỏ (vài chục byte/phút) trong dịch vụ chạy nền 24/7 → sau 2 tuần chạy ngoài hiện trường sẽ cạn sạch RAM và bị OOM Killer giết chết!'
      ],
      vibeRule: 'Luôn chạy `valgrind` hoặc `-fsanitize=address,undefined` kiểm tra mọi đoạn code C/C++ (đặc biệt code do AI Vibe sinh ra) trước khi đóng gói vào ảnh Yocto!'
    },
    'b2-l12': {
      mechanism: 'Trong một chiếc ô tô hiện đại có 50–100 hộp điều khiển ECU do nhiều nhà cung cấp khác nhau làm. **AUTOSAR Classic** chuẩn hóa phần mềm thành 3 tầng cứng: **SWC** (Software Components — thuật toán phanh ABS, điều hòa, quản lý pin độc lập hoàn toàn với chip), **RTE** (Runtime Environment — tầng trung gian tự sinh kết nối các SWC), và **BSW/MCAL** (Driver thanh ghi cấp thấp cho từng hãng chip Infineon/NXP/Renesas). Toàn bộ dự án vận hành theo quy trình **V-Model** có truy xuất nguồn gốc (Traceability) và kiểm thử thực tế trên giàn giả lập tín hiệu xe **HIL**.',
      handCode: `/* So sánh ánh xạ trực tiếp từ Hướng A (STM32) sang AUTOSAR Classic:
 * - STM32 Register/HAL Driver  <==>  MCAL (Dio, Adc, Pwm, Can, Spi)
 * - Middleware / CAN Stack     <==>  BSW Services (Com, Dcm/UDS, Dem, Os)
 * - Callback / Queue Glue      <==>  RTE (Rte_Read_*, Rte_Write_*)
 * - Logic ứng dụng / FSM       <==>  SWC (Application Software Component)
 */`,
      pitfalls: [
        'Học thuộc lòng hàng trăm từ viết tắt AUTOSAR mà chưa vững nền C nhúng, thanh ghi MCU và CAN Bus ở Hướng A → rất dễ bị lan man và rỗng gốc!',
        'Không hiểu sự khác biệt giữa AUTOSAR Classic (MCU thời gian thực cứng, C) và AUTOSAR Adaptive (SoC mạnh chạy POSIX/Linux, C++).'
      ],
      vibeRule: 'Chỉ học sâu AUTOSAR khi bạn đã vững Hướng A + CAN Bus và nhắm tới doanh nghiệp Automotive; bạn có thể dùng kiến thức MCAL/BSW/RTE để thiết kế kiến trúc phần mềm sạch hơn ngay từ các dự án STM32.'
    }
  });

  // Add 6 new super-practical coding labs (total 18 -> 24 labs!)
  const extraLabs = [
    {
      id: 'lab-19',
      stage: 'E1',
      difficulty: 'Cơ bản',
      title: 'Bài 19: Trình Kiểm tra Thiết kế Phần cứng bằng C (Tính trở LED, Công suất LDO & Tải MOSFET)',
      objective: 'Kết hợp lập trình C với tính toán điện tử thực tế: tự động cảnh báo cháy linh kiện trước khi lắp mạch.',
      problem: 'Viết chương trình C chứa 2 hàm kiểm định thiết kế: (1) `check_ldo_thermal(double vin, double vout, double i_ma, double p_max_w)` tính công suất nhiệt `P = (Vin - Vout) * I` và cảnh báo chuyển sang nguồn Buck nếu vượt `p_max_w`; (2) `calc_voltage_divider_adc(double vin_max, double vref_adc, double r2_ohm)` tính `R1` tối thiểu để điện áp vào chân ADC không bao giờ vượt quá `vref_adc` (3.3V).',
      starterCode: `#include <stdio.h>
#include <stdbool.h>

bool check_ldo_thermal(double vin, double vout, double i_ma, double p_max_w) {
    // TODO: Tính công suất tiêu tán P_w = (vin - vout) * (i_ma / 1000.0) và hiệu suất (%)
    return false;
}

double calc_min_r1(double vin_max, double vref_adc, double r2_ohm) {
    // TODO: Từ Vout = Vin * R2 / (R1 + R2) <= Vref -> suy ra R1 >= R2 * (Vin/Vref - 1)
    return 0.0;
}`,
      hints: [
        'Hiệu suất lý thuyết của LDO xấp xỉ `(vout / vin) * 100.0` (chỉ ~27% khi hạ 12V xuống 3.3V!).',
        'Công thức suy ngược cầu phân áp: `R1 = R2 * ((vin_max / vref_adc) - 1.0)`. Luôn thêm hệ số an toàn 10% (ví dụ giới hạn Vout ở 3.0V thay vì sát nút 3.3V).',
        'Kiểm tra trường hợp biên `vin <= vout` để tránh chia cho 0 hoặc ra số âm.'
      ],
      solutionCode: `#include <stdio.h>
#include <stdbool.h>

bool check_ldo_thermal(double vin, double vout, double i_ma, double p_max_w) {
    if (vin <= vout || i_ma < 0.0) return false;
    double p_loss = (vin - vout) * (i_ma / 1000.0);
    double eff    = (vout / vin) * 100.0;
    printf("LDO %.1fV->%.1fV @ %.0fmA: P_nhiet=%.2fW | Hieu suat=%.1f%% => %s\\n",
           vin, vout, i_ma, p_loss, eff, (p_loss <= p_max_w) ? "AN TOAN" : "QUA NONG - DUNG BUCK!");
    return p_loss <= p_max_w;
}

double calc_min_r1(double vin_max, double vref_adc, double r2_ohm) {
    if (vin_max <= vref_adc || vref_adc <= 0.0) return 0.0;
    return r2_ohm * ((vin_max / vref_adc) - 1.0);
}

int main(void) {
    check_ldo_thermal(5.0,  3.3, 150.0, 0.8); // 0.25W -> OK
    check_ldo_thermal(24.0, 3.3, 300.0, 0.8); // 6.21W -> CẢNH BÁO DÙNG BUCK!
    double r1 = calc_min_r1(16.8, 3.0, 10000.0); // Pin 4S đầy 16.8V -> giới hạn 3.0V an toàn cho ADC 3.3V
    printf("Pin 4S (16.8V) voi R2=10k -> Chon R1 >= %.0f Ohm (chuan E24: 47k hoặc 51k)\\n", r1);
    return 0;
}`,
      explain: 'Bài tập nhỏ này biến các công thức điện tử trừu tượng thành công cụ kiểm định thật bạn có thể chạy lại mỗi lần thiết kế mạch nguồn hay cầu phân áp đo pin.',
      practiceChallenge: 'Thêm mảng giá trị điện trở chuẩn E24 (`10, 12, 15, 18, 22, 27, 33, 39, 47, 51, 56, 68, 82`) để chương trình tự gợi ý giá trị điện trở thương mại gần nhất lớn hơn `r1`.',
      vibePrompt: 'Viết công cụ CLI C99 `hw_calc.c` tính nhanh: (1) trở hạn dòng LED, (2) công suất LDO vs Buck, (3) cầu phân áp chọn giá trị điện trở chuẩn E24, (4) tần số cắt bộ lọc RC và tụ tải thạch anh.',
      vibeChecklist: [
        'Kiểm tra mọi phép tính đều có đơn vị rõ ràng (mA vs A, kΩ vs Ω, pF vs F).',
        'Thử nhập số âm hoặc `vin < vout` xác nhận chương trình không bị chia cho 0.'
      ]
    },
    {
      id: 'lab-20',
      stage: 'E2',
      difficulty: 'Trung bình',
      title: 'Bài 20: CAN Bus 2.0 Loopback & Bộ lọc ID Phần cứng trên STM32',
      objective: 'Nắm trọn luồng cấu hình Bit Timing, Hardware Filter và gửi/nhận khung CAN mà chỉ cần 1 board STM32 duy nhất.',
      problem: 'Cấu hình bộ điều khiển `bxCAN` (STM32F103) ở chế độ **Loopback** (500 kbps với `PCLK1 = 36 MHz`), thiết lập Filter Bank 0 chỉ chấp nhận dải ID từ `0x100` đến `0x10F` (dùng ID Mask), rồi gửi thử 2 gói tin `ID = 0x105` (phải vào FIFO0!) và `ID = 0x205` (phải bị bộ lọc chặn lại!).',
      starterCode: `/* Gợi ý Bit Timing 500kbps từ PCLK1 = 36 MHz:
 * 36 MHz / Prescaler(4) = 9 MHz -> 18 Time Quanta (1 Sync + 12 BS1 + 5 BS2) = 500 kbps!
 * Filter ID Mask cho 0x100..0x10F:
 *   ID   = 0x100 (so khớp 7 bit cao 0x10x)
 *   MASK = 0x7F0 (1 = bắt buộc khớp, 0 = bỏ qua 4 bit thấp 0..F)
 */
typedef struct { uint16_t std_id; uint8_t dlc; uint8_t data[8]; } can_msg_t;

int can_software_filter_sim(uint16_t rx_id, uint16_t filter_id, uint16_t filter_mask) {
    // TODO: Trả 1 nếu (rx_id & filter_mask) == (filter_id & filter_mask)
    return 0;
}`,
      hints: [
        'Nguyên lý Hardware Filter của STM32 giống hệt phép Bitwise `(rx_id & mask) == (filter_id & mask)` — hiểu logic này là cấu hình `sFilterConfig` không bao giờ sai!',
        'Trên thanh ghi `CAN_FiR1` (32-bit mode) của STM32, Standard ID 11-bit phải dịch trái **5 bit** (vào bit `[31:21]` của thanh ghi 32-bit, tức `std_id << 5` ở 16-bit cao!).',
        'Trong chế độ `CAN_MODE_LOOPBACK`, gói tin phát ra tự quay vòng về FIFO nhận bên trong chip — bạn test code 100% trước khi đấu dây thật.'
      ],
      solutionCode: `#include <stdio.h>
#include <stdint.h>

/* Minh họa logic lọc phần cứng CAN ID-Mask & chuẩn bị giá trị nạp vào thanh ghi STM32 */
int can_filter_match(uint16_t rx_id, uint16_t filter_id, uint16_t filter_mask) {
    return ((rx_id & filter_mask) == (filter_id & filter_mask)) ? 1 : 0;
}

/* Quy đổi Standard ID 11-bit sang 2 thanh ghi 16-bit (FilterIdHigh / FilterMaskIdHigh) của STM32 bxCAN: */
static inline uint16_t stm32_can_stdid_to_reg(uint16_t std11) {
    return (uint16_t)((std11 & 0x7FFU) << 5U);
}

int main(void) {
    uint16_t f_id   = 0x100U;
    uint16_t f_mask = 0x7F0U; // Chỉ nhận 0x100 .. 0x10F
    printf("STM32 FilterIdHigh=0x%04X | FilterMaskIdHigh=0x%04X\\n",
           stm32_can_stdid_to_reg(f_id), stm32_can_stdid_to_reg(f_mask));

    uint16_t tests[] = { 0x100, 0x105, 0x10F, 0x110, 0x205 };
    for (int i = 0; i < 5; i++) {
        printf("  RX ID 0x%03X -> %s\\n", tests[i],
               can_filter_match(tests[i], f_id, f_mask) ? "ACCEPT (Vao FIFO0)" : "DROP");
    }
    return 0;
}`,
      explain: 'Hiểu rõ phép dịch `std11 << 5` và công thức Bit Timing (`f_CAN = PCLK1 / (Prescaler × (1 + BS1 + BS2))`) giúp bạn làm chủ hoàn toàn bộ điều khiển CAN STM32 thay vì mò mẫm.',
      practiceChallenge: 'Nạp chạy thật ở chế độ `CAN_MODE_LOOPBACK` trên STM32F103/F407, kiểm tra ngắt `USB_LP_CAN1_RX0_IRQHandler` chỉ bắn khi gửi ID `0x105` và im lặng khi gửi `0x205`.',
      vibePrompt: 'Viết module bsp_can.h/.c cho STM32F103 (36MHz APB1, 500kbps) hỗ trợ cấu hình tối đa 4 dải Filter ID-Mask, gửi gói tin không chặn qua 3 TX Mailbox và nhận gói qua ngắt FIFO0 đẩy vào Ring Buffer.',
      vibeChecklist: [
        'Kiểm tra Sample Point (`(1 + BS1) / (1 + BS1 + BS2)`) nằm trong khoảng chuẩn công nghiệp 75%–87.5%.',
        'Xác nhận đã gọi `HAL_CAN_Start()` và `HAL_CAN_ActivateNotification()` (nếu dùng HAL) sau khi cấu hình Filter.'
      ]
    },
    {
      id: 'lab-21',
      stage: 'E4',
      difficulty: 'Trung bình',
      title: 'Bài 21: FreeRTOS Event Group + Watchdog Supervisor (Phát hiện Task bị treo)',
      objective: 'Xây dựng cơ chế tự phục hồi chuẩn công nghiệp: chỉ làm mới Watchdog khi MỌI Task quan trọng đều còn sống.',
      problem: 'Giả sử hệ thống có 2 Task công việc (`vSensorTask`, `vNetTask`) và 1 Task giám sát `vSupervisorTask`. Mỗi khi hoàn thành 1 chu kỳ, 2 Task công việc gọi `xEventGroupSetBits(xAliveGrp, BIT_x)`. Task giám sát chờ cả 2 bit bật trong tối đa 1500ms: nếu đủ cả 2 thì gọi `iwdg_refresh()`, nếu thiếu dù chỉ 1 Task → ghi log cảnh báo và **không cho Watchdog ăn** để chip tự reset sạch sẽ!',
      starterCode: `#include "FreeRTOS.h"
#include "task.h"
#include "event_groups.h"

#define BIT_SENSOR  (1U << 0)
#define BIT_NET     (1U << 1)
#define BIT_ALL     (BIT_SENSOR | BIT_NET)

static EventGroupHandle_t xAliveGrp = NULL;

void vSupervisorTask(void *arg) {
    // TODO: Dùng xEventGroupWaitBits(..., xClearOnExit=pdTRUE, xWaitForAllBits=pdTRUE, timeout)
}`,
      hints: [
        'Tham số thứ 3 (`xClearOnExit = pdTRUE`) tự động xóa sạch các bit về 0 sau khi đã kiểm tra đủ cả 2 Task để chờ chu kỳ kế tiếp!',
        'Tham số thứ 4 (`xWaitForAllBits = pdTRUE`) yêu cầu TẤT CẢ bit trong `BIT_ALL` đều phải bật lên.',
        'Đặt thời gian timeout của phần cứng IWDG lớn hơn chu kỳ giám sát (ví dụ Supervisor chờ 1500ms, IWDG cứng đặt 3000ms).'
      ],
      solutionCode: `#include "FreeRTOS.h"
#include "task.h"
#include "event_groups.h"
#include <stdio.h>

#define BIT_SENSOR  (1U << 0)
#define BIT_NET     (1U << 1)
#define BIT_ALL     (BIT_SENSOR | BIT_NET)

static EventGroupHandle_t xAliveGrp = NULL;

void vSensorTask(void *arg) {
    (void)arg;
    for (;;) {
        /* ... đọc cảm biến ... */
        xEventGroupSetBits(xAliveGrp, BIT_SENSOR);
        vTaskDelay(pdMS_TO_TICKS(500));
    }
}

void vNetTask(void *arg) {
    (void)arg;
    for (;;) {
        /* ... xử lý giao tiếp ... */
        xEventGroupSetBits(xAliveGrp, BIT_NET);
        vTaskDelay(pdMS_TO_TICKS(800));
    }
}

void vSupervisorTask(void *arg) {
    (void)arg;
    for (;;) {
        EventBits_t bits = xEventGroupWaitBits(
            xAliveGrp, BIT_ALL, pdTRUE, pdTRUE, pdMS_TO_TICKS(1500)
        );
        if ((bits & BIT_ALL) == BIT_ALL) {
            iwdg_refresh(); // Mọi Task đều sống -> gia hạn Watchdog
        } else {
            printf("[WDT] Task treo! bits=0x%02X -> Cho IWDG reset he thong!\\r\\n", (unsigned)bits);
            /* Cố tình không gọi iwdg_refresh() để IWDG thực hiện Hard Reset */
        }
    }
}`,
      explain: 'Đây là kiến trúc Watchdog tiêu chuẩn của sản phẩm IoT/công nghiệp thực thụ: nếu 1 Task bị kẹt ở vòng lặp vô hạn hoặc Deadlock, toàn bộ thiết bị tự hồi sinh trong vòng 3 giây thay vì nằm chết mãi ngoài hiện trường.',
      practiceChallenge: 'Thử cố tình chèn `while(1){}` vào `vNetTask` khi nhấn nút để kiểm chứng `vSupervisorTask` in ra đúng `bits=0x01` (biết đích danh `vNetTask` chết!) và IWDG tự reset board.',
      vibePrompt: 'Xây dựng module watchdog_mgr.h/.c cho FreeRTOS cho phép đăng ký động tối đa 8 Task với thời gian nhịp tim (heartbeat timeout) riêng, ghi nguyên nhân Task nào treo vào Backup Register trước khi reset để đọc lại sau khi khởi động!',
      vibeChecklist: [
        'Xác nhận `vSupervisorTask` có mức ưu tiên cao hơn các Task công việc thông thường để không bị chậm trễ khi kiểm tra.',
        'Xác nhận KHÔNG có nơi nào khác trong toàn dự án tự ý gọi `iwdg_refresh()`.'
      ]
    },
    {
      id: 'lab-22',
      stage: 'E5',
      difficulty: 'Nâng cao',
      title: 'Bài 22: Bộ Giải mã Lỗi HardFault (Trích Stack Frame MSP/PSP & Thanh ghi CFSR)',
      objective: 'Tự làm chủ kỹ năng truy vết lỗi crash cấp lõi ARM Cortex-M như kỹ sư Senior.',
      problem: 'Viết hàm assembly nhỏ trong `HardFault_Handler` kiểm tra bit 2 của `LR` (`TST LR, #4`) để chọn đúng Stack Pointer (`MSP` hay `PSP` khi dùng FreeRTOS), rồi truyền vào hàm C `hardfault_dump(uint32_t *sp)` in ra `PC`, `LR`, `CFSR` và phân loại nguyên nhân lỗi (DIVBYZERO / UNALIGNED / IMPRECISERR / DACCVIOL).',
      starterCode: `#include "stm32f4xx.h"
#include <stdio.h>

/* Wrapper chọn đúng MSP (khi đang ở Handler) hoặc PSP (khi lỗi xảy ra trong FreeRTOS Task) */
__attribute__((naked)) void HardFault_Handler(void) {
    __asm volatile (
        "tst lr, #4         \\n"
        "ite eq             \\n"
        "mrseq r0, msp      \\n"
        "mrsne r0, psp      \\n"
        "b hardfault_dump   \\n"
    );
}

void hardfault_dump(uint32_t *sp) {
    // TODO: Đọc sp[5] (LR), sp[6] (PC), SCB->CFSR và giải mã bit lỗi
}`,
      hints: [
        'Khung Stack phần cứng ARM Cortex-M luôn có đúng thứ tự 8 từ: `[0]=R0, [1]=R1, [2]=R2, [3]=R3, [4]=R12, [5]=LR, [6]=PC, [7]=xPSR`.',
        'Trong thanh ghi `SCB->CFSR` (32-bit): byte thấp `[7:0]` là MemManage Fault, byte `[15:8]` là BusFault, 16 bit cao `[31:16]` là UsageFault (bit 25 = Chia cho 0 `DIVBYZERO`, bit 16 = Lệnh không hợp lệ `UNDEFINSTR`).',
        'Dùng lệnh `arm-none-eabi-addr2line -e build/app.elf -f <giá_trị_PC>` trên máy tính để đổi thẳng địa chỉ Hex thành tên hàm và số dòng C!'
      ],
      solutionCode: `#include "stm32f4xx.h"
#include <stdio.h>

__attribute__((naked)) void HardFault_Handler(void) {
    __asm volatile (
        "tst lr, #4         \\n"
        "ite eq             \\n"
        "mrseq r0, msp      \\n"
        "mrsne r0, psp      \\n"
        "b hardfault_dump   \\n"
    );
}

void hardfault_dump(uint32_t *sp) {
    volatile uint32_t pc   = sp[6];
    volatile uint32_t lr   = sp[5];
    volatile uint32_t cfsr = SCB->CFSR;
    volatile uint32_t hfsr = SCB->HFSR;
    volatile uint32_t bfar = SCB->BFAR;

    /* Lưu ý: Trong thực tế nên in qua UART polling thuần thanh ghi (không dùng ngắt/DMA!) */
    printf("\\r\\n=== HARDFAULT DETECTED ===\\r\\n");
    printf("PC   = 0x%08lX  (Tra bang addr2line!)\\r\\n", (unsigned long)pc);
    printf("LR   = 0x%08lX\\r\\n", (unsigned long)lr);
    printf("CFSR = 0x%08lX | HFSR = 0x%08lX\\r\\n", (unsigned long)cfsr, (unsigned long)hfsr);
    if (cfsr & (1UL << 25)) printf("-> UsageFault: DIVBYZERO (Chia cho 0!)\\r\\n");
    if (cfsr & (1UL << 16)) printf("-> UsageFault: UNDEFINSTR (Nhay vao dia chi sai!)\\r\\n");
    if (cfsr & (1UL << 15)) printf("-> BusFault Addr (BFAR) = 0x%08lX\\r\\n", (unsigned long)bfar);

    __BKPT(0); // Dừng lại nếu đang gắn ST-Link Debugger
    while (1) {}
}`,
      explain: 'Bí quyết quan trọng nhất khi in log trong `HardFault_Handler`: KHÔNG được gọi hàm gửi UART dùng ngắt/DMA hay Mutex vì toàn bộ ngắt có ưu tiên thấp hơn HardFault đã bị khóa cứng — phải dùng hàm gửi polling thanh ghi trực tiếp (`while(!(SR & TXE)); DR = c;`).',
      practiceChallenge: 'Bật bit `SCB->CCR |= SCB_CCR_DIV_0_TRP_Msk;` rồi thử thực hiện phép chia cho biến `volatile int z = 0; int x = 10 / z;` để nhìn `hardfault_dump` bắt sống lỗi `DIVBYZERO` và địa chỉ `PC`!',
      vibePrompt: 'Viết file crash_dump.c hoàn chỉnh (chỉ dùng UART polling thuần thanh ghi, không lệ thuộc printf/HAL) tương thích STM32F4 + FreeRTOS, tự động ghi 64 byte báo cáo lỗi vào vùng SRAM không khởi tạo (`.noinit`) để in ra sau khi Watchdog reset.',
      vibeChecklist: [
        'Đảm bảo hàm `HardFault_Handler` có thuộc tính `__attribute__((naked))` để compiler không tự đẩy thêm thanh ghi làm lệch con trỏ `sp`.',
        'Không gọi bất kỳ hàm FreeRTOS hay hàm chờ ngắt nào bên trong `hardfault_dump`.'
      ]
    },
    {
      id: 'lab-23',
      stage: 'B2',
      difficulty: 'Trung bình',
      title: 'Bài 23 [Hướng B]: Linux SocketCAN Gateway (Đọc khung CAN từ vcan0 & Đẩy log chuẩn)',
      objective: 'Thực hành giao tiếp mạng CAN công nghiệp trên Embedded Linux ngay trên máy Ubuntu/WSL không cần mua thêm phần cứng.',
      problem: 'Viết chương trình C++ mở socket `PF_CAN` gắn vào giao diện `vcan0` (tạo bằng `ip link add dev vcan0 type vcan`), cài bộ lọc Kernel `CAN_RAW_FILTER` chỉ nhận ID `0x100..0x10F`, rồi đọc liên tục từng `struct can_frame` giải mã nhiệt độ 16-bit Little-Endian (từ 2 byte đầu `data[0..1]`) và in ra màn hình.',
      starterCode: `#include <iostream>
#include <cstring>
#include <unistd.h>
#include <net/if.h>
#include <sys/ioctl.h>
#include <sys/socket.h>
#include <linux/can.h>
#include <linux/can/raw.h>

int main() {
    int s = socket(PF_CAN, SOCK_RAW, CAN_RAW);
    // TODO 1: Dùng ioctl(s, SIOCGIFINDEX, &ifr) lấy chỉ số giao diện "vcan0"
    // TODO 2: setsockopt(s, SOL_CAN_RAW, CAN_RAW_FILTER, ...) chỉ nhận 0x100 mask 0x7F0
    // TODO 3: bind() và vòng lặp read() giải mã temp_x100 từ frame.data[0..1]
    return 0;
}`,
      hints: [
        'Lệnh tạo mạng CAN ảo trên Ubuntu: `sudo modprobe vcan && sudo ip link add dev vcan0 type vcan && sudo ip link set up vcan0`.',
        'Lệnh bắn gói tin giả lập để test app của bạn (cài gói `can-utils`): `cansend vcan0 105#E809` (`0x09E8` = 2536 → `25.36°C`!).',
        'Dùng `struct can_filter rfilter = { .can_id = 0x100, .can_mask = 0x7F0 };` để Kernel lọc bỏ gói rác ngay trước khi đánh thức ứng dụng!'
      ],
      solutionCode: `#include <iostream>
#include <cstdint>
#include <cstring>
#include <unistd.h>
#include <net/if.h>
#include <sys/ioctl.h>
#include <sys/socket.h>
#include <linux/can.h>
#include <linux/can/raw.h>

int main() {
    int s = socket(PF_CAN, SOCK_RAW, CAN_RAW);
    if (s < 0) { perror("socket PF_CAN"); return 1; }

    struct ifreq ifr {};
    std::strncpy(ifr.ifr_name, "vcan0", IFNAMSIZ - 1);
    if (ioctl(s, SIOCGIFINDEX, &ifr) < 0) {
        perror("ioctl SIOCGIFINDEX (da bat vcan0 chua?)");
        close(s); return 1;
    }

    struct can_filter rfilter {};
    rfilter.can_id   = 0x100;
    rfilter.can_mask = 0x7F0; // Chấp nhận 0x100..0x10F
    setsockopt(s, SOL_CAN_RAW, CAN_RAW_FILTER, &rfilter, sizeof(rfilter));

    struct sockaddr_can addr {};
    addr.can_family  = AF_CAN;
    addr.can_ifindex = ifr.ifr_ifindex;
    if (bind(s, reinterpret_cast<struct sockaddr *>(&addr), sizeof(addr)) < 0) {
        perror("bind can"); close(s); return 1;
    }

    std::cout << "Listening on vcan0 (ID 0x100..0x10F)...\\n";
    struct can_frame frame {};
    while (read(s, &frame, sizeof(frame)) == static_cast<ssize_t>(sizeof(frame))) {
        if (frame.can_dlc >= 2) {
            int16_t raw = static_cast<int16_t>(frame.data[0] | (frame.data[1] << 8));
            std::cout << "ID=0x" << std::hex << frame.can_id << std::dec
                      << " | Temp=" << (raw / 100.0) << " C\\n";
        }
    }
    close(s);
    return 0;
}`,
      explain: 'Bằng `vcan0` + `can-utils`, bạn học và kiểm thử trọn vẹn lập trình Automotive/Industrial CAN trên Linux mà không tốn 1 đồng mua phần cứng đắt đỏ; khi có Raspberry Pi gắn mạch MCP2515, bạn chỉ việc đổi `"vcan0"` thành `"can0"` là chạy ngay!',
      practiceChallenge: 'Kết hợp thêm `poll()` có timeout 2 giây để phát hiện mất kết nối cảm biến CAN (nếu quá 2 giây không nhận được khung nào thì in cảnh báo `[ALERT] Sensor CAN Timeout`).',
      vibePrompt: 'Xây dựng ứng dụng Linux C++17 SocketCAN Gateway dùng `poll()` giám sát `can0`, giải mã nhiều ID thành JSON đẩy lên MQTT Broker (libmosquitto), hỗ trợ thoát sạch bằng SIGTERM và kèm tệp systemd service.',
      vibeChecklist: [
        'Kiểm tra xem `frame.can_dlc` có được kiểm tra độ dài tối thiểu trước khi truy cập `frame.data[i]` không.',
        'Chạy `valgrind --leak-check=full` và nhấn Ctrl+C xác nhận giải phóng 100% tài nguyên.'
      ]
    },
    {
      id: 'lab-24',
      stage: 'B2',
      difficulty: 'Nâng cao',
      title: 'Bài 24 [Hướng B]: Đóng gói Dịch vụ Nhúng vào Yocto Meta-Layer & systemd Tự Khởi động',
      objective: 'Hoàn thiện mảnh ghép cuối cùng của Kỹ sư Embedded Linux: đưa code C/C++ tự viết vào ảnh hệ điều hành Linux sản xuất.',
      problem: 'Viết hoàn chỉnh bộ 3 file cấu hình để tích hợp ứng dụng C++ Gateway vào ảnh Linux bằng **Yocto Project**: (1) `CMakeLists.txt` hỗ trợ Cross-Compile cài vào `${CMAKE_INSTALL_BINDIR}`, (2) tệp `emb-gateway.service` của `systemd` tự khởi động lại sau 3 giây nếu crash, (3) tệp Recipe `emb-gateway_1.0.bb` thừa kế `cmake` và `systemd`.',
      starterCode: `# Tệp meta-custom/recipes-apps/emb-gateway/emb-gateway_1.0.bb
SUMMARY = "Embedded C++ Sensor Gateway"
LICENSE = "MIT"
LIC_FILES_CHKSUM = "file://\${COMMON_LICENSE_DIR}/MIT;md5=0835ade698e0bcf8506ecda2f7b4f302"

# TODO 1: Khai báo SRC_URI chứa main.cpp, CMakeLists.txt và emb-gateway.service
# TODO 2: inherit cmake systemd
# TODO 3: Cấu hình SYSTEMD_SERVICE:\${PN} và do_install:append()`,
      hints: [
        'Yocto phiên bản Kirkstone/Scarthgap (4.0/5.0+) dùng dấu hai chấm `:` thay cho dấu gạch dưới `_` trong các override (`do_install:append()`, `SYSTEMD_SERVICE:${PN}`).',
        'Trong `do_install:append()`: cài tệp `.service` vào `${D}${systemd_system_unitdir}/` với quyền `0644`.',
        'Thêm `IMAGE_INSTALL:append = " emb-gateway"` vào `conf/local.conf` (hoặc image recipe riêng) rồi chạy `bitbake core-image-minimal`.'
      ],
      solutionCode: `# === 1. meta-custom/recipes-apps/emb-gateway/emb-gateway_1.0.bb ===
SUMMARY = "Embedded C++ Sensor Gateway"
LICENSE = "MIT"
LIC_FILES_CHKSUM = "file://\${COMMON_LICENSE_DIR}/MIT;md5=0835ade698e0bcf8506ecda2f7b4f302"

SRC_URI = " \\
    file://CMakeLists.txt \\
    file://main.cpp \\
    file://emb-gateway.service \\
"
S = "\${WORKDIR}"

inherit cmake systemd

SYSTEMD_SERVICE:\${PN} = "emb-gateway.service"
SYSTEMD_AUTO_ENABLE:\${PN} = "enable"

do_install:append() {
    install -d \${D}\${systemd_system_unitdir}
    install -m 0644 \${WORKDIR}/emb-gateway.service \${D}\${systemd_system_unitdir}/
}

# === 2. files/CMakeLists.txt ===
# cmake_minimum_required(VERSION 3.16)
# project(emb-gateway LANGUAGES CXX)
# set(CMAKE_CXX_STANDARD 17)
# add_executable(emb-gateway main.cpp)
# install(TARGETS emb-gateway RUNTIME DESTINATION bin)

# === 3. files/emb-gateway.service ===
# [Unit]
# Description=Embedded Sensor Gateway
# After=network-online.target
# [Service]
# ExecStart=/usr/bin/emb-gateway
# Restart=always
# RestartSec=3
# [Install]
# WantedBy=multi-user.target`,
      explain: 'Nắm được bộ 3 file Recipe `.bb` + `CMakeLists.txt` + `systemd.service` này là bạn đã nắm 80% quy trình đóng gói ứng dụng thực tế tại các công ty làm sản phẩm Embedded Linux (Camera AI, Router, EV Charger, Automotive IVI)!',
      practiceChallenge: 'Thử chạy `devtool add` và `bitbake emb-gateway` trên máy ảo Ubuntu, sau đó kiểm tra thư mục `tmp/work/.../image/usr/bin/` xem nhị phân ARM64 đã được đóng gói đúng chưa.',
      vibePrompt: 'Tạo cấu trúc đầy đủ cho 1 Yocto Scarthgap custom layer `meta-emb-product` gồm layer.conf, recipe ứng dụng CMake + systemd và 1 recipe kernel module `.bb` kế thừa `inherit module`.',
      vibeChecklist: [
        'Kiểm tra cú pháp override của Yocto 4.0+ dùng dấu `:` (`do_install:append`, `FILES:${PN}`) chứ không dùng cú pháp cũ `_append`.',
        'Kiểm tra `LAYERSERIES_COMPAT_meta-emb-product` trong `layer.conf` khớp đúng phiên bản Yocto bạn đang dùng (vd: `scarthgap`).'
      ]
    }
  ];

  const existingLabIds = new Set(labs.map((x) => x.id));
  extraLabs.forEach((lb) => {
    if (!existingLabIds.has(lb.id)) labs.push(lb);
  });
})();
