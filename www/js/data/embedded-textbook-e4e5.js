window.LexiApp = window.LexiApp || {};
window.LexiApp.EMBEDDED_TEXTBOOK = window.LexiApp.EMBEDDED_TEXTBOOK || {};

/* Giáo trình Chuyên sâu Toàn tập — Chặng E4 (9 bài: Kiến trúc Firmware & FreeRTOS) & E5 (7 bài: ESP-IDF, OTA, BLE, HardFault, Safety, Low-Power) */
Object.assign(window.LexiApp.EMBEDDED_TEXTBOOK, {
  // ==================== PHASE E4 (9 BÀI) ====================
  'e4-l1': {
    readMin: 14,
    chapters: [
      {
        title: 'Chương 1: Kiến trúc Firmware 4 Tầng (HAL → Driver → Middleware → App) & Quy tắc Phụ thuộc Một Chiều',
        paragraphs: [
          'Code nhúng của người mới thường nhồi toàn bộ logic đọc nút nhấn, giao tiếp I2C, màn hình OLED và điều khiển động cơ vào duy nhất file `main.c` dài 2.000 dòng — chỉ cần đổi từ cảm biến `DHT22` sang `SHT31` hoặc đổi chip từ `STM32F1` sang `STM32G4` là phải đập đi viết lại từ đầu! Kiến trúc công nghiệp tách cứng Firmware thành **4 tầng phụ thuộc một chiều từ trên xuống**:',
          '(1) **HAL / BSP (Board Support Package):** bọc toàn bộ thanh ghi & thư viện của hãng chip (`hal_i2c.c`, `hal_gpio.c`, `board_pinout.h`); (2) **Device Drivers:** điều khiển từng IC ngoài (`sht31.c`, `w25q64.c`, `oled_ssd1306.c`) — **TUYỆT ĐỐI không `#include "stm32f4xx_hal.h"`**, chỉ gọi qua interface của tầng HAL!; (3) **Middleware / Services:** Ring Buffer, Modbus Parser, PID, Logger, Storage; (4) **Application Layer:** chứa **Máy Trạng Thái (FSM)** quyết định nghiệp vụ sản phẩm!'
        ]
      },
      {
        title: 'Chương 2: Thiết kế Máy Trạng Thái Hữu Hạn (FSM — Finite State Machine) Sạch & Bền Bỉ',
        paragraphs: [
          'Thay vì dùng hàng chục biến cờ `bool is_running, is_error, is_calibrating, is_paused;` rối như mạng nhện (tạo ra `2^4 = 16` tổ hợp mà nhiều tổ hợp vô lý gây bug!), kỹ sư dùng **FSM**: tại bất kỳ thời điểm nào, hệ thống chỉ nằm trong ĐÚNG 1 trạng thái (`IDLE`, `PREHEAT`, `RUNNING`, `FAULT`) và chuyển trạng thái chỉ khi nhận một **Sự kiện (`Event`)** hợp lệ!',
          'Mỗi trạng thái nên hỗ trợ rõ 3 pha: **`ENTRY`** (chạy đúng 1 lần khi mới bước vào trạng thái — ví dụ bật LED xanh, reset timer đếm giờ), **`DO / RUN`** (chạy trong suốt trạng thái), và **`EXIT`** (chạy đúng 1 lần khi rời khỏi trạng thái — ví dụ tắt van/động cơ bảo đảm an toàn!). Với sản phẩm phức tạp hơn, ta dùng **Table-Driven FSM** (bảng chuyển trạng thái `[State][Event] → {NextState, ActionFunc}`) cực kỳ dễ review, dễ viết Unit Test và tự sinh biểu đồ tài liệu!'
        ]
      },
      {
        title: 'Chương 3: Lập trình Non-Blocking (Super-Loop Cooperative) Không Bao Giờ Dùng `delay()`',
        paragraphs: [
          'Dù chưa dùng FreeRTOS, bạn vẫn làm được hệ thống chạy mượt 10 tác vụ song song (nháy LED, quét phím, đọc cảm biến, phục vụ UART, cập nhật màn hình) nhờ mô hình **Non-Blocking Super-Loop**: mỗi module có hàm `module_tick(uint32_t now_ms)` tự kiểm tra `(uint32_t)(now_ms - last_ms) >= period` rồi chạy gọn trong `< 1 ms` và trả quyền ngay cho vòng lặp `while(1)`!'
        ]
      }
    ],
    workedExample: 'Áp dụng Dependency Injection cho driver cảm biến `sht31.c`: định nghĩa `typedef struct { int (*i2c_tx)(uint8_t addr, const uint8_t *d, size_t n); int (*i2c_rx)(uint8_t addr, uint8_t *d, size_t n); } sht31_io_t;`. Khi chạy trên STM32 truyền hàm HAL STM32; khi chạy Unit Test trên PC bằng GCC truyền hàm giả lập (Mock) trả dữ liệu cố định → test được 100% logic CRC & chuyển đổi nhiệt độ mà không cần cắm mạch!',
    realWorldDebug: 'Chuyển trạng thái từ `RUNNING` sang `FAULT` nhưng thanh gia nhiệt vẫn tiếp tục đóng điện vì quên tắt PWM ở nhánh rẽ lỗi? Đặt lệnh tắt tải công suất ngay trong pha **`EXIT` của trạng thái `RUNNING`** (và cả `ENTRY` của `FAULT`) giúp bảo đảm dù đi theo bất kỳ nhánh lỗi nào tải cũng luôn được ngắt an toàn!',
    refs: ['Miro Samek — Practical UML Statecharts in C/C++ (Event-Driven Embedded Systems)', 'Elecia White — Making Embedded Systems (Chapter 4: Architecture)']
  },

  'e4-l2': {
    readMin: 14,
    chapters: [
      {
        title: 'Chương 1: Vòng Đời 4 Trạng Thái Của Task & Bộ Lập Lịch Chiếm Quyền (Preemptive Scheduler)',
        paragraphs: [
          'Trong **FreeRTOS**, mỗi Task là một vòng lặp vô hạn độc lập (`for(;;) { ... }`) sở hữu Stack riêng và nằm ở 1 trong 4 trạng thái: **`Running`** (đang chiếm CPU — trên MCU đơn nhân tại 1 thời điểm chỉ có ĐÚNG 1 Task đang chạy!), **`Ready`** (sẵn sàng chạy nhưng phải chờ Task ưu tiên cao hơn), **`Blocked`** (đang chủ động nhường CPU chờ thời gian `vTaskDelay` hoặc chờ dữ liệu từ Queue/Semaphore — tốn **0% CPU**!), và **`Suspended`** (bị tạm dừng chủ động).',
          'Với **Preemptive Scheduling** (`configUSE_PREEMPTION = 1`), ngay khoảnh khắc một Task ưu tiên cao chuyển từ `Blocked → Ready` (ví dụ ngắt UART vừa đẩy gói tin vào Queue), Scheduler lập tức cắt ngang Task ưu tiên thấp và trao CPU ngay cho Task ưu tiên cao! Nếu nhiều Task cùng mức ưu tiên và đều `Ready`, **Time Slicing** luân phiên chia CPU mỗi `1 Tick` (`1 ms`).'
        ]
      },
      {
        title: 'Chương 2: `vTaskDelay()` vs `vTaskDelayUntil()` & Cái Bẫy Trôi Nhịp Thời Gian (Drift)',
        paragraphs: [
          'Hàm `vTaskDelay(pdMS_TO_TICKS(10))` ngủ đúng `10 ms` kể từ **lúc kết thúc xử lý** — nếu công việc trong vòng lặp mất lúc `2 ms`, lúc `4 ms`, chu kỳ thực tế bị trôi thành `12 ms, 14 ms` (Drift)! Với vòng điều khiển PID hay lấy mẫu cảm biến cần chu kỳ chuẩn xác từng mili-giây, BẮT BUỘC dùng **`vTaskDelayUntil(&xLastWakeTime, pdMS_TO_TICKS(10))`**: nó tính mốc thức dậy tuyệt đối nên chu kỳ luôn khóa cứng đúng `10.00 ms`!'
        ]
      },
      {
        title: 'Chương 3: Chiến Lược Định Cỡ & Kiểm Soát Chống Tràn Stack Từng Task',
        paragraphs: [
          'Tràn Stack của 1 Task là nguyên nhân số 1 gây lỗi HardFault khó hiểu trong FreeRTOS (vì Stack của Task này đè sang TCB/Stack của Task khác!). Luôn triển khai đủ 3 lớp phòng thủ: (1) Hiểu đúng đơn vị `usStackDepth` tính bằng **Words (×4 byte trên ARM 32-bit)**; (2) Bật `#define configCHECK_FOR_STACK_OVERFLOW 2` (tự động tô đáy Stack bằng `0xA5` và gọi ngay `vApplicationStackOverflowHook()` nếu 16 byte cuối bị ghi đè!); (3) Chạy tải nặng nhất rồi gọi **`uxTaskGetStackHighWaterMark(NULL)`** kiểm tra số Word trống tối thiểu còn lại — luôn giữ dự phòng `≥ 25–30%`!'
        ]
      }
    ],
    workedExample: 'Lỗi treo hệ thống kinh điển của người mới dùng FreeRTOS: Tạo một Task ưu tiên cao (`Priority = 4`) chỉ có vòng `for(;;) { check_button(); }` mà **KHÔNG có lệnh `vTaskDelay()` hay chờ Queue/Semaphore** → Task này luôn ở trạng thái `Running` mãi mãi, gây **Starvation (chết đói CPU)** khiến toàn bộ các Task ưu tiên thấp hơn và cả Idle Task không bao giờ được chạy 1 chu kỳ nào!',
    realWorldDebug: 'FreeRTOS chạy ổn 10 phút rồi bỗng nhảy vào `vApplicationStackOverflowHook(xTask, pcTaskName)`? Nhìn ngay chuỗi tên `pcTaskName` để biết chính xác Task thủ phạm — 90% do Task đó gọi `snprintf("%f")` hoặc khai báo mảng cục bộ `char buf[512]` trên Stack! Tăng Stack hoặc đổi sang `static`/rút gọn hàm định dạng.',
    refs: ['Richard Barry — Mastering the FreeRTOS Real Time Kernel (Chapters 3 & 9)', 'FreeRTOS Official Docs — Stack Overflow Checking']
  },

  'e4-l3': {
    readMin: 15,
    chapters: [
      {
        title: 'Chương 1: Chọn Đúng Công Cụ Đồng Bộ — Queue vs Semaphore vs Task Notification vs Mutex',
        paragraphs: [
          'Người mới học FreeRTOS hay dùng chung Queue/Semaphore cho mọi thứ, nhưng mỗi công cụ sinh ra cho một bài toán hoàn toàn khác nhau: (1) **Queue (`xQueueSend/Receive`):** truyền **DỮ LIỆU** an toàn luồng theo cơ chế Copy-by-Value (nên với gói lớn > 32 byte, hãy gửi **con trỏ trỏ tới Memory Pool** thay vì copy cả mảng lớn!); (2) **Binary/Counting Semaphore:** báo hiệu **SỰ KIỆN (Signaling)** giữa ISR và Task (vd: "DMA đã thu xong!"); (3) **Direct-to-Task Notification (`xTaskNotifyGiveFromISR`):** thay thế Binary Semaphore cho giao tiếp 1-1 tới đúng 1 Task — **nhanh hơn 45% và tốn 0 byte RAM thêm**!; (4) **Mutex (`xSemaphoreCreateMutex`):** khóa bảo vệ **TÀI NGUYÊN DÙNG CHUNG** (bus SPI/I2C dùng chung cho nhiều cảm biến, cổng UART log)!'
        ]
      },
      {
        title: 'Chương 2: Priority Inversion (Sự cố Tàu Sao Hỏa Mars Pathfinder) & Priority Inheritance',
        paragraphs: [
          'Tại sao BẮT BUỘC dùng **Mutex** thay vì Binary Semaphore để bảo vệ bus SPI/UART dùng chung? Hãy xem kịch bản **Priority Inversion (Đảo ngược ưu tiên)**: Task Thấp `L` đang giữ khóa bus SPI; Task Cao `H` cần bus SPI nên bị `Blocked` chờ `L` trả khóa; bất ngờ Task Trung bình `M` (không liên quan gì tới SPI!) thức dậy chiếm CPU chạy miết → `L` không chạy được nên không trả khóa được → `H` bị kẹt chết dí sau `M` dù ưu tiên cao nhất!',
          '**Mutex** của FreeRTOS tích hợp sẵn cơ chế **Priority Inheritance (Kế thừa ưu tiên)**: ngay lúc `H` bị chặn chờ Mutex mà `L` đang cầm, Kernel tự động **nâng tạm ưu tiên của `L` lên ngang bằng `H`** để `L` đè bẹp `M`, chạy xong nhanh gọn rồi trả khóa cho `H`! *(Binary Semaphore KHÔNG có Priority Inheritance và cũng KHÔNG có khái niệm quyền sở hữu!)*'
        ]
      },
      {
        title: 'Chương 3: Phòng Tránh Deadlock Tuyệt Đối & Quy tắc Gọi `...FromISR()`',
        paragraphs: [
          '**Deadlock (Khóa chết)** xảy ra khi Task 1 cầm `Mutex_A` chờ `Mutex_B`, trong khi Task 2 cầm `Mutex_B` chờ `Mutex_A` → cả hai đứng hình vĩnh viễn! Hai luật vàng diệt 100% Deadlock: (1) **Luôn lấy nhiều Mutex theo ĐÚNG 1 thứ tự toàn cục cố định** (mọi Task đều lấy `Mutex_A` trước rồi mới tới `Mutex_B`); (2) **Luôn đặt Timeout hữu hạn** (vd `pdMS_TO_TICKS(500)`) thay vì `portMAX_DELAY` ở các khối giao tiếp ngoại vi để còn phát hiện & ghi log lỗi!',
          'Và nhớ luật thép với ngắt ISR: trong ISR **CẤM dùng Mutex** (vì ISR không thể Block chờ và không có Priority Inheritance!) và MỌI hàm Queue/Semaphore trong ISR bắt buộc dùng bản **`...FromISR(..., &xHigherPriorityTaskWoken)`** kết thúc bằng **`portYIELD_FROM_ISR(xHigherPriorityTaskWoken)`**!'
        ]
      }
    ],
    workedExample: 'Mô hình chuẩn công nghiệp đọc cảm biến từ ngắt ngoài `EXTI` → xử lý trong Task: Trong `EXTI_IRQHandler()`: `BaseType_t woken = pdFALSE; vTaskNotifyGiveFromISR(sensor_task_handle, &woken); portYIELD_FROM_ISR(woken);`. Trong `SensorTask`: `for(;;) { ulTaskNotifyTake(pdTRUE, portMAX_DELAY); read_spi_sensor(); }` — độ trễ chuyển vào Task chỉ vài micro-giây!',
    realWorldDebug: 'Gọi `xQueueSendFromISR()` từ ngắt UART thì chip treo cứng ngay trong `configASSERT()` bên trong `port.c`? Mở ngay `FreeRTOSConfig.h` kiểm tra `configLIBRARY_MAX_SYSCALL_INTERRUPT_PRIORITY` (thường = `5`): mọi ngắt có gọi API FreeRTOS PHẢI có NVIC Priority **`≥ 5`** (số lớn hơn hoặc bằng 5, tức ưu tiên thấp hơn)!',
    refs: ['Richard Barry — Mastering the FreeRTOS Real Time Kernel (Chapters 4–7)', 'FreeRTOS Official Docs — RTOS Task Notifications & Interrupt Management']
  },

  'e4-l4': {
    readMin: 13,
    chapters: [
      {
        title: 'Chương 1: Chuỗi Công Cụ `ARM-GCC` & Các Cờ Biên Dịch Bắt Buộc Cho Cortex-M',
        paragraphs: [
          'Dù dùng IDE nào (STM32CubeIDE, Keil, VS Code), đằng sau mọi nút Build đều là dòng lệnh Compiler! Với `arm-none-eabi-gcc`, bạn phải hiểu rõ từng nhóm cờ: (1) **Kiến trúc CPU & FPU:** `-mcpu=cortex-m4 -mthumb -mfpu=fpv4-sp-d16 -mfloat-abi=hard` (nếu thiếu cờ FPU, chip Cortex-M4F vẫn phải tính `float` bằng phần mềm chậm gấp 20 lần!); (2) **Tối ưu & Cắt code chết:** `-Os` (hoặc `-O2`) + `-ffunction-sections -fdata-sections` kết hợp Linker `-Wl,--gc-sections` cắt sạch mọi hàm HAL thừa giúp giảm 40–60% Flash!; (3) **Kỷ luật cảnh báo:** `-Wall -Wextra -Werror=implicit-function-declaration -Wshadow`; (4) **Thư viện C gọn cho Nhúng:** `--specs=nano.specs --specs=nosys.specs` (dùng `newlib-nano` tiết kiệm ~25KB Flash!).'
        ]
      },
      {
        title: 'Chương 2: Tự Động Hóa Build Với `CMake` + `Ninja` & Đọc File `.map`',
        paragraphs: [
          'Ngành nhúng hiện đại đã chuyển mạnh từ cấu hình click chuột trong IDE sang **CMake + Toolchain File (`arm-gcc-toolchain.cmake`)** vì một lý do tối quan trọng: **Reproducible Build & CI/CD** — đồng nghiệp tải repo Git về trên Windows/Linux/macOS hay máy chủ GitHub Actions chỉ cần chạy đúng 2 lệnh `cmake -B build -G Ninja` và `cmake --build build` là ra tệp `.bin` giống hệt từng byte!',
          'Sau khi build, luôn mở file **`.map`** (sinh bằng `-Wl,-Map=firmware.map`) hoặc chạy `arm-none-eabi-nm --size-sort -r firmware.elf | head -n 20` để biết chính xác 20 hàm/mảng nào đang ngốn Flash và RAM nhiều nhất trong dự án!'
        ]
      },
      {
        title: 'Chương 3: Quy Trình Git Chuyên Nghiệp Cho Dự Án Firmware & Phần Cứng',
        paragraphs: [
          'Áp dụng quy trình nhánh sạch: nhánh `main` luôn là bản biên dịch xanh (0 lỗi) và gắn thẻ phiên bản (`git tag v1.2.0`), mọi tính năng/sửa lỗi đều phát triển trên nhánh riêng (`feat/uart-dma`, `fix/i2c-recovery`), viết commit rõ ràng, KHÔNG commit thư mục `build/` hay file tạm IDE (cài kỹ `.gitignore`), và quản lý thư viện ngoài (FreeRTOS, CMSIS) bằng **`git submodule`** để khóa cố định phiên bản!'
        ]
      }
    ],
    workedExample: 'Lệnh tìm 10 biến RAM lớn nhất chiếm dụng SRAM trong `firmware.elf` bằng 1 dòng terminal: `arm-none-eabi-nm --size-sort --radix=d firmware.elf | grep -E " [bBdD] " | tail -n 10` — phát hiện ngay những mảng đệm bị quên `const` hoặc cấp phát thừa chỉ trong 2 giây!',
    realWorldDebug: 'Dùng `printf("T=%.2f", temp)` trên `newlib-nano` thấy không in ra số thực nào (chỉ in khoảng trắng `T=`)? Mặc định `newlib-nano` tắt định dạng `%f` để tiết kiệm ~10KB Flash! Nếu thực sự cần, thêm cờ Linker `-u _printf_float` — hoặc tốt hơn là in số nguyên `printf("T=%d.%02d", t/100, abs(t%100))` tốn 0 byte thêm!',
    refs: ['CMake Official Documentation — Cross Compiling for Embedded ARM', 'Memfault Interrupt — Best Practices for GCC Flags & Map File Analysis']
  },

  'e4-l5': {
    readMin: 13,
    chapters: [
      {
        title: 'Chương 1: Software Timers (Timer Daemon Task) & Event Groups (Đồng bộ Đa Sự Kiện)',
        paragraphs: [
          'Khi bạn cần 10 bộ hẹn giờ chậm (timeout kết nối Wi-Fi 10s, tắt đèn nền màn hình sau 30s, nháy LED báo lỗi 500ms) mà không muốn lãng phí 10 Hardware Timer hay 10 Task riêng, hãy dùng **FreeRTOS Software Timers (`xTimerCreate`)**! Tất cả Software Timer chạy tuần tự trong một Task hệ thống duy nhất (**Timer Service / Daemon Task `Tmr Svc`**). Lưu ý sống còn: **Hàm Callback của Software Timer KHÔNG BAO GIỜ được phép gọi lệnh Block (`vTaskDelay` hay chờ Queue với timeout > 0)** vì sẽ làm đóng băng toàn bộ các Software Timer khác!',
          '**Event Groups (`xEventGroupCreate`)** là 1 thanh ghi 24-bit cờ sự kiện siêu gọn cho phép 1 Task ngủ chờ **nhiều điều kiện xảy ra ĐỒNG THỜI (AND)** hoặc **1 trong nhiều điều kiện (OR)** — đây chính là công cụ hoàn hảo nhất để xây dựng **Watchdog Supervisor** (chỉ cho IWDG ăn khi CẢ 4 Task Sensor/Comms/UI/Control đều đã bật bit báo danh trong chu kỳ!).'
        ]
      },
      {
        title: 'Chương 2: Giải Phẫu 5 Mô Hình Quản Lý Heap Của FreeRTOS (`heap_1` → `heap_5`)',
        paragraphs: [
          'FreeRTOS không dùng `malloc()` mặc định của C (vốn không an toàn luồng và thiếu tính xác định) mà cung cấp 5 bộ quản lý bộ nhớ riêng: **`heap_1`** (chỉ cấp phát không thu hồi — chuẩn cho hệ thống chỉ tạo Task/Queue lúc khởi động rồi chạy mãi mãi!); **`heap_2`** (cũ, dễ phân mảnh — tránh dùng); **`heap_3`** (bọc `malloc/free` bằng `vTaskSuspendAll`); **`heap_4`** (PHỔ BIẾN NHẤT: tự động **gộp các khối trống liền kề — Coalescence** chống phân mảnh cực tốt!); và **`heap_5`** (giống `heap_4` nhưng gom được nhiều vùng RAM vật lý rời rạc nhau như SRAM1 + SRAM2 thành 1 Heap duy nhất!).',
          'Để đạt độ tin cậy cao nhất, bật `#define configSUPPORT_STATIC_ALLOCATION 1` và dùng `xTaskCreateStatic / xQueueCreateStatic` — toàn bộ RAM được kiểm tra ngay từ lúc Linker biên dịch, **0% nguy cơ thiếu Heap lúc chạy thật**!'
        ]
      }
    ],
    workedExample: 'Theo dõi sức khỏe bộ nhớ Heap theo thời gian thực bằng 2 hàm chuẩn của `heap_4`: `xPortGetFreeHeapSize()` (số byte đang trống hiện tại) và **`xPortGetMinimumEverFreeHeapSize()`** (mức trống thấp nhất từng chạm tới từ lúc bật nguồn — nếu con số này giảm dần đều mỗi ngày nghĩa là bạn đang bị **Memory Leak**!).',
    realWorldDebug: 'Tạo đến Task thứ 6 bằng `xTaskCreate()` thì hàm trả về `errCOULD_NOT_ALLOCATE_REQUIRED_MEMORY` và Task không chạy? Kiểm tra `configTOTAL_HEAP_SIZE` trong `FreeRTOSConfig.h` đã đầy (mặc định CubeMX thường chỉ cấp 15KB) — tăng `configTOTAL_HEAP_SIZE` hoặc giảm Stack thừa của các Task trước đó!',
    refs: ['FreeRTOS Official Docs — Memory Management (heap_1 to heap_5) & Event Groups', 'Richard Barry — Mastering the FreeRTOS Real Time Kernel (Ch. 2, 5 & 8)']
  },

  'e4-l6': {
    readMin: 13,
    chapters: [
      {
        title: 'Chương 1: Hệ Thống Log Siêu Tốc (SEGGER RTT / SWO) & Phân Cấp Macro Log',
        paragraphs: [
          'In log bằng `HAL_UART_Transmit` ở `115200 bps` tốn tới **`8.7 ms`** cho mỗi dòng 100 ký tự — đủ để phá hỏng hoàn toàn timing của vòng điều khiển động cơ hay làm mất gói BLE/CAN! Kỹ sư chuyên nghiệp dùng 2 vũ khí: (1) **SEGGER RTT (Real-Time Transfer)** (dùng bộ đệm vòng trong RAM, mạch nạp J-Link đọc thẳng qua SWD không dừng CPU — ghi 100 ký tự chỉ tốn **`< 2 µs`**, nhanh hơn UART 4.000 lần và tốn 0 chân UART!); (2) **Hệ thống Macro Log phân cấp (`LOG_ERR / LOG_WARN / LOG_INFO / LOG_DBG`)** gắn mốc thời gian `[ms]`: ở bản phát hành Release chỉ cần đặt `#define LOG_LEVEL LOG_LEVEL_WARN`, Compiler tự động **xóa sạch 100% lệnh `LOG_DBG`** khỏi mã máy (tốn 0 byte Flash, 0 chu kỳ CPU!).'
        ]
      },
      {
        title: 'Chương 2: Unit Test Logic C Trên PC Bằng `Unity` / `Ceedling` (Tách Cứng Khỏi Phần Cứng)',
        paragraphs: [
          'Tại sao cứ mỗi lần sửa 1 dòng thuật toán CRC, Parser gói tin, bộ lọc PID hay máy trạng thái FSM bạn lại phải biên dịch → nạp xuống STM32 → rút cắm cảm biến mất 5 phút? Với **Host-Based Unit Testing** (dùng framework siêu nhẹ **Unity** chỉ gồm 3 file C chạy thẳng bằng `gcc` trên PC/Linux/CI), bạn kiểm thử được hàng trăm ca biên khó tái hiện trên phần cứng thật (ví dụ: tràn `uint32_t` sau 49 ngày, gói tin UART bị đứt giữa chừng, sai CRC, cảm biến trả lỗi `-40°C / +125°C`) chỉ trong **`0.2 giây`**!',
          'Chìa khóa để viết code dễ Unit Test chính là kiến trúc 4 tầng ở Bài E4.1: giữ toàn bộ thuật toán thuần C chuẩn (`parser.c`, `pid.c`, `fsm.c`, `ringbuf.c`) tách rời hoàn toàn khỏi các file thanh ghi `stm32xxxx.h`!'
        ]
      }
    ],
    workedExample: 'Viết 1 bài Unit Test bắt bẫy biên cho hàm `ringbuf_push/pop` bằng GCC trên PC: `void test_wraparound_full(void) { /* Ghi 128 byte, đọc 64 byte, ghi thêm 64 byte -> phải đủ 128 byte đúng thứ tự FIFO, ghi byte thứ 129 phải trả false! */ }` — chạy `gcc -Wall -Wextra -Werror -fsanitize=address,undefined` phát hiện ngay lỗi truy cập ngoài mảng (Buffer Overflow) bằng **AddressSanitizer**!',
    realWorldDebug: 'Chạy thử Unit Test trên PC bằng cờ **`-fsanitize=address,undefined`** (ASan + UBSan): bất kỳ lỗi đọc quá 1 byte cuối mảng, dùng con trỏ sau khi giải phóng hay Signed Overflow đều bị bắt sống và chỉ đích danh số dòng ngay tức thì trước khi bạn kịp nạp lên vi điều khiển!',
    refs: ['James W. Grenning — Test-Driven Development for Embedded C (Pragmatic Bookshelf)', 'ThrowTheSwitch — Unity Test Framework & SEGGER RTT Documentation']
  },

  'e4-l7': {
    readMin: 15,
    chapters: [
      {
        title: 'Chương 1: Mở Hộp Đen Kiến Trúc Hai Ngăn Xếp (`MSP` vs `PSP`) & Cấu Trúc `TCB`',
        paragraphs: [
          'Bí mật giúp FreeRTOS chạy siêu nhẹ trên ARM Cortex-M nằm ngay trong phần cứng của lõi CPU: ARM tách 2 con trỏ ngăn xếp **`MSP` (Main Stack Pointer — luôn dùng trong Handler Mode / ISR và lúc Boot)** và **`PSP` (Process Stack Pointer — dùng trong Thread Mode cho các Task RTOS)**. Nhờ tách biệt này, dung lượng Stack của các ngắt phần cứng không bị nhân bản lãng phí vào Stack của từng Task!',
          'Mỗi Task được quản lý bởi 1 struct **TCB (Task Control Block)**, trong đó trường đầu tiên (offset `0`) luôn là **`pxTopOfStack`** — con trỏ lưu đỉnh Stack riêng của Task đó mỗi khi nó tạm nghỉ nhường CPU cho Task khác.'
        ]
      },
      {
        title: 'Chương 2: Giải Phẫu Từng Dòng Assembly Của `xPortPendSVHandler` (Context Switch)',
        paragraphs: [
          'Khi `SysTick` (1ms) hoặc `vTaskDelay()` thấy cần đổi từ Task A sang Task B, nó KHÔNG đổi ngay mà chỉ ghi bit `SCB_ICSR_PENDSVSET` kích hoạt ngắt **`PendSV`** (được cài ở mức ưu tiên **THẤP NHẤT = 15** để không bao giờ cắt ngang các ngắt ngoại vi phần cứng!).',
          'Ngay khi toàn bộ ISR phần cứng thoát ra, CPU vào `PendSV`: (1) Phần cứng đã tự đẩy `R0–R3, R12, LR, PC, xPSR` vào `PSP` của Task A; (2) `mrs r0, psp` lấy đỉnh Stack A → `stmdb r0!, {r4-r11}` cất nốt 8 thanh ghi còn lại vào Stack A → lưu `r0` vào `pxCurrentTCB->pxTopOfStack`; (3) Gọi `vTaskSwitchContext()` cập nhật `pxCurrentTCB = TCB_B` (chọn Task ưu tiên cao nhất đang `Ready`); (4) Đọc `pxTopOfStack` của Task B vào `r0` → `ldmia r0!, {r4-r11}` bung thanh ghi của Task B → `msr psp, r0`; (5) Thực thi `bx 0xFFFFFFFD` → phần cứng tự bung 8 thanh ghi còn lại của Task B và nhảy thẳng về đúng câu lệnh Task B đang chạy dở!'
        ]
      },
      {
        title: 'Chương 3: FPU Lazy Stacking Trên Cortex-M4F & Chế Độ `Tickless Idle` Cho Thiết Bị Pin',
        paragraphs: [
          'Trên chip có FPU (`Cortex-M4F/M7`), nếu mọi ngắt đều cất thêm 32 thanh ghi `S0–S31` (136 byte!) sẽ làm chậm ngắt khủng khiếp. ARM thiết kế **Lazy Stacking**: phần cứng chỉ chừa chỗ trống trên Stack, chỉ khi nào hàm ISR thực sự dùng lệnh FPU mới cất thanh ghi! Đồng thời, khi tạo Task không dùng `float`, bit 4 của `EXC_RETURN` báo cho `PendSV` bỏ qua không cần cất `S16–S31`!',
          'Với thiết bị chạy pin dùng FreeRTOS, bật `configUSE_TICKLESS_IDLE` giúp Idle Task tự tính khoảng thời gian tới Task gần nhất cần thức dậy, tạm tắt `SysTick` 1ms, đưa MCU vào **Stop Mode (`~2–10 µA`)** rồi dùng Timer năng lượng thấp (`LPTIM/RTC`) đánh thức đúng hạn!'
        ]
      }
    ],
    workedExample: 'Theo dõi quá trình khởi động Task đầu tiên (`vTaskStartScheduler()`): Kernel gọi lệnh phần cứng `svc 0` nhảy vào `vPortSVCHandler` → nạp `pxTopOfStack` của Task đầu tiên → bung `R4–R11` → gán vào `PSP` → ghi `EXC_RETURN = 0xFFFFFFFD` rồi `bx r14` — từ khoảnh khắc đó hệ điều hành chính thức chuyển sang Thread Mode dùng `PSP`!',
    realWorldDebug: 'Sau khi gọi `vTaskStartScheduler()` mà chương trình lập tức nhảy vào `Default_Handler` treo cứng? Kiểm tra bảng Vector Table (`stm32xxxx_it.c`): bạn quên ánh xạ 3 ngắt bắt buộc của FreeRTOS (`SVC_Handler → vPortSVCHandler`, `PendSV_Handler → xPortPendSVHandler`, `SysTick_Handler → xPortSysTickHandler`)!',
    refs: ['FreeRTOS Source Code — portable/GCC/ARM_CM4F/port.c', 'ARM Application Note AN298 — Cortex-M4F Lazy Stacking and Context Switching']
  },

  'e4-l8': {
    readMin: 14,
    chapters: [
      {
        title: 'Chương 1: Tại Sao `volatile` Không Giải Quyết Được Race Condition & Cơ Chế `BASEPRI` vs `PRIMASK`',
        paragraphs: [
          'Hiểu lầm tai hại nhất của lập trình viên C Nhúng là nghĩ khai báo `volatile uint32_t g_cnt;` thì phép `g_cnt++` sẽ an toàn với ngắt! Hoàn toàn SAI: `volatile` chỉ ngăn Compiler giữ biến trong thanh ghi CPU, còn phép `g_cnt++` vẫn gồm **3 lệnh máy tách rời (`LDR → ADD → STR`)**. Nếu ngắt ISR chen vào đúng sau lệnh `LDR`, kết quả cộng của ISR sẽ bị lệnh `STR` của `main()` ghi đè biến mất vĩnh viễn!',
          'Để bảo vệ đoạn găng (Critical Section), lệnh `__disable_irq()` ghi vào thanh ghi **`PRIMASK`** sẽ **tắt sạch mọi ngắt** (kể cả ngắt điều khiển động cơ/an toàn siêu khẩn cấp!). Trên Cortex-M3/M4/M7, kỹ thuật chuẩn hơn là dùng thanh ghi **`BASEPRI`** (như `taskENTER_CRITICAL()` của FreeRTOS): chỉ chặn các ngắt có số Priority `≥ ngưỡng`, giữ các ngắt ưu tiên cao nhất chạy không trễ 1 nanô-giây nào!'
        ]
      },
      {
        title: 'Chương 2: Lệnh Phần Cứng Nguyên Tử (`LDREX / STREX`) & 3 Hàng Rào Bộ Nhớ (`DMB / DSB / ISB`)',
        paragraphs: [
          'Thay vì tắt ngắt, ARMv7-M cung cấp cặp lệnh **Load-Exclusive (`LDREX`)** và **Store-Exclusive (`STREX`)** (dùng thuận tiện qua chuẩn C11 `<stdatomic.h>` như `atomic_fetch_add()`): phần cứng theo dõi xem địa chỉ đó có bị ngắt nào xen ngang giữa lúc đọc và ghi không — nếu có, `STREX` tự báo thất bại để vòng lặp thực hiện lại siêu nhanh mà không hề chặn ngắt!',
          'Khi làm việc với DMA, Cache, thanh ghi hệ thống và bộ đệm không khóa, cần phân biệt 3 lệnh rào cản của ARM: **`__DMB()`** (Data Memory Barrier — đảm bảo mọi truy cập bộ nhớ trước hoàn tất thứ tự trước khi truy cập sau bắt đầu); **`__DSB()`** (Data Synchronization Barrier — chặn CPU đợi mọi lệnh ghi đẩy sạch ra bus, dùng sau đổi `VTOR` hoặc trước `__WFI()`); **`__ISB()`** (Instruction Synchronization Barrier — xả sạch đường ống Pipeline CPU để lệnh sau đọc theo cấu hình mới, dùng sau bật MPU/Cache!).'
        ]
      },
      {
        title: 'Chương 3: Thiết Kế SPSC Lock-Free Ring Buffer Chuẩn Công Nghiệp (0% Chặn Ngắt)',
        paragraphs: [
          'Trong 90% bài toán nhúng (1 ngắt UART/SPI/ADC đẩy dữ liệu vào, 1 vòng lặp `main`/Task rút ra xử lý), bạn KHÔNG cần tắt ngắt hay dùng Mutex! Chỉ cần: (1) Kích thước mảng `RB_SIZE` là **lũy thừa của 2** (`64, 128, 256...`); (2) Tách bạch quyền ghi: chỉ Producer ghi `head`, chỉ Consumer ghi `tail` (kiểu `uint32_t` tăng đơn điệu không cần reset về 0!); (3) Luôn ghi xong dữ liệu vào mảng → đặt **`__DMB()`** → rồi mới tăng `head = h + 1`!'
        ]
      }
    ],
    workedExample: 'Với `RB_SIZE = 256`, số byte đang có trong đệm luôn là `uint32_t used = (uint32_t)(rb->head - rb->tail);`, số ô trống là `RB_SIZE - used`, chỉ số thật trong mảng là `idx = head & 255U`. Nhờ toán học modulo `2^32`, thuật toán dùng trọn đủ 256 ô nhớ và chạy mượt qua cả mốc tràn `0xFFFFFFFF → 0`!',
    realWorldDebug: 'Thỉnh thoảng 1 gói dữ liệu từ SPSC Ring Buffer trên STM32H7 (Cortex-M7 thực thi out-of-order!) bị đọc sai 1 byte cũ dù đã có `volatile`? Do thiếu lệnh **`__DMB()`** giữa thao tác ghi `buf[idx] = byte;` và `head = h + 1;` khiến CPU/Write Buffer đẩy `head` ra trước `buf[idx]`!',
    refs: ['ARM Application Note AN321 — ARM Cortex-M Programming Guide to Memory Barrier Instructions', 'ISO C11 `<stdatomic.h>` & FreeRTOS StreamBuffer Implementation']
  },

  'e4-l9': {
    readMin: 14,
    chapters: [
      {
        title: 'Chương 1: Bản Chất Vật Lý 3 Khâu P · I · D & Rời Rạc Hóa Sang Vòng Lặp Thời Gian Thực',
        paragraphs: [
          'Bộ điều khiển phản hồi **PID** tính tín hiệu điều khiển `u(t)` (như % PWM cấp cho động cơ hoặc thanh nhiệt) từ sai số `e(t) = Setpoint − Measurement` dựa trên 3 yếu tố: **Khâu P (`Kp · e`)** nhìn vào *hiện tại* (sai số càng lớn đẩy càng mạnh, nhưng chỉ có P luôn để lại sai số tĩnh do ma sát/tổn thất nhiệt!); **Khâu I (`Ki · ∫e dt`)** tích lũy *quá khứ* (cộng dồn sai số theo thời gian cho đến khi xóa sạch sai số tĩnh về đúng `0.00`!); **Khâu D (`Kd · de/dt`)** dự đoán *tương lai* (phanh hãm sớm khi hệ thống lao quá nhanh về đích để triệt tiêu vọt lố Overshoot!).',
          'Để đưa lên MCU, ta lấy mẫu với chu kỳ **CỐ ĐỊNH `T_s`** bằng Hardware Timer (thường nhỏ hơn hằng số thời gian vật lý của đối tượng `10–20 lần`), biến tích phân thành phép cộng `I[k] = I[k-1] + Ki · e[k] · T_s` và đạo hàm thành sai phân `(y[k] − y[k-1]) / T_s`!'
        ]
      },
      {
        title: 'Chương 2: 3 Kỹ Thuật Sống Còn Biến PID Sách Giáo Khoa Thành PID Công Nghiệp',
        paragraphs: [
          'Viết đúng công thức sách giáo khoa nạp xuống mạch thật hầu như luôn bị vọt lố hoặc rung giật! Bạn BẮT BUỘC bổ sung 3 kỹ thuật: (1) **Conditional Integration Anti-Windup (Chống bão hòa tích phân):** khi đầu ra `u` đã chạm trần `100%` (hoặc sàn `0%`) và sai số vẫn đang đẩy theo chiều bão hòa đó, **TẠM NGỪNG cộng thêm vào biến tích phân `I`** — triệt tiêu hoàn toàn vọt lố khổng lồ lúc khởi động lò nhiệt hay khi động cơ bị kẹt!; (2) **Derivative-on-Measurement (`-Kd · dy/dt`):** lấy đạo hàm trên tín hiệu đo `y` thay vì sai số `e` để khi người dùng đột ngột đổi `Setpoint`, ngõ ra KHÔNG bị gai giật **Derivative Kick**!; (3) **Bộ lọc thông thấp bậc 1 cho khâu D (`tau_d ≈ 5–10 × T_s`):** chặn nhiễu ADC tần số cao bị khâu D khuếch đại gây rung cầu H!'
        ]
      },
      {
        title: 'Chương 3: Quy Trình 4 Bước Tinh Chỉnh (Tuning) `Kp, Ki, Kd` Bằng Đồ Thị Thực Tế',
        paragraphs: [
          'Đừng đoán mò 3 số cùng lúc! (1) Đặt `Ki = 0, Kd = 0`, tăng dần `Kp` tới khi hệ thống bám nhanh mục tiêu và bắt đầu dao động nhẹ nhẹ rồi lùi lại khoảng 60–70%; (2) Tăng dần `Ki` từ nhỏ tới khi triệt sạch sai số tĩnh trong thời gian mong muốn; (3) Nếu vẫn vọt lố, thêm `Kd` nhỏ từng chút một để dập đỉnh vọt lố (với nhiều hệ tốc độ động cơ & nhiệt độ, **PI sạch + Anti-Windup** đã cực kỳ hoàn hảo không cần D!); (4) Luôn bắn `Setpoint, Meas, P, I, D, Out` ra phần mềm vẽ đồ thị real-time (SerialPlot/Teleplot) để chỉnh bằng mắt cực chính xác!'
        ]
      }
    ],
    workedExample: 'Điều khiển tốc độ động cơ DC Encoder ở `T_s = 0.01s` (100Hz): Khi đặt `Setpoint = 300 RPM`, lúc mới khởi động `Meas = 0` → `e = 300`, `P = 1.5 × 300 = 450` (kẹp trần `100% PWM`). Nhờ điều kiện `sat_hi && (err > 0)`, biến `integ` được khóa yên ở `0` suốt giai đoạn tăng tốc — tới khi tốc độ lên gần `260 RPM`, `P` giảm xuống dưới `100%` thì `I` mới êm ái bắt đầu cộng để đưa tốc độ dừng đúng `300.0 RPM` với `0% Overshoot`!',
    realWorldDebug: 'Động cơ quay tới đích rồi cứ rung rít "e e" tại chỗ và cầu H MOSFET nóng nhanh? Soi log thành phần `D`: nhiễu lượng tử của Encoder (±1 xung trong 10ms) nhân với `Kd / 0.01s = 100 × Kd` đang làm đầu ra PWM giật `±30%` mỗi chu kỳ! Tăng hằng số lọc `tau_d`, giảm `Kd` hoặc chỉ dùng PI!',
    refs: ['Karl J. Åström & Richard M. Murray — Feedback Systems', 'Brett Beauregard — Improving the Beginner\'s PID']
  },

  // ==================== PHASE E5 (7 BÀI) ====================
  'e5-l1': {
    readMin: 14,
    chapters: [
      {
        title: 'Chương 1: Kiến trúc Dual-Core ESP32 & Chuyển Từ Arduino Sang ESP-IDF Chuyên Nghiệp',
        paragraphs: [
          'Khác với STM32 đơn nhân, **ESP32 / ESP32-S3** sở hữu **2 nhân CPU 240MHz (`Core 0 PRO_CPU` thường chạy ngăn xếp Wi-Fi/BLE, `Core 1 APP_CPU` chạy ứng dụng của bạn)**, tích hợp sẵn **FreeRTOS đa nhân (SMP)**, Wi-Fi/BLE, mã hóa phần cứng AES/SHA/RSA và bộ nhớ Flash ngoài qua QSPI. Trong khi Arduino-ESP32 chỉ hợp làm mẫu nhanh vì che giấu toàn bộ cấu hình sâu, **ESP-IDF (Espressif IoT Development Framework)** là chuẩn đi làm thực sự: cho phép cấu hình chi tiết bảng phân vùng Flash (`partitions.csv`), tinh chỉnh từng thông số Wi-Fi/TLS/OTA, bật Flash Encryption + Secure Boot và gỡ lỗi bằng `idf.py monitor` tự giải mã Backtrace!'
        ]
      },
      {
        title: 'Chương 2: Lưu trữ NVS (Wear Leveling), Wi-Fi Event Loop & Kết nối MQTT + TLS An Toàn',
        paragraphs: [
          'Trong ESP-IDF, mọi kết nối mạng vận hành theo kiến trúc **Event-Driven (`esp_event_loop`)**: bạn đăng ký handler lắng nghe `WIFI_EVENT_STA_START`, `WIFI_EVENT_STA_DISCONNECTED` (tự reconnect có độ trễ lùi Exponential Backoff!) và `IP_EVENT_STA_GOT_IP` (chỉ khi có IP mới khởi động MQTT Client!).',
          'Để lưu SSID/Password Wi-Fi và thông số cấu hình không bị hỏng Flash sau vài nghìn lần ghi, dùng **NVS (Non-Volatile Storage)** tích hợp sẵn thuật toán san mòn **Wear Leveling** và chống hỏng dữ liệu khi mất điện đột ngột. Khi đẩy dữ liệu lên Cloud (AWS IoT / HiveMQ / EMQX), luôn bật **MQTT over TLS (`mqtts://` cổng 8883)** nhúng chứng chỉ gốc CA Bundle (`esp_crt_bundle_attach`) để mã hóa đường truyền chống nghe lén!'
        ]
      },
      {
        title: 'Chương 3: Phân Vùng Flash (`partitions.csv`) & Cơ Chế OTA Tự Hồi Phục (Rollback) Trên ESP-IDF',
        paragraphs: [
          'File `partitions.csv` chia Flash 4MB/8MB thành các ngăn rạch ròi: `nvs`, `otadata`, `ota_0` (App Slot A), `ota_1` (App Slot B) và `spiffs/littlefs`. Khi tải bản cập nhật HTTPS mới về `ota_1` xong và khởi động lại, nếu bật `CONFIG_BOOTLOADER_APP_ROLLBACK_ENABLE`, bản mới chạy ở trạng thái `PENDING_VERIFY` — chỉ sau khi kết nối lại được Wi-Fi/MQTT thành công bạn mới gọi **`esp_ota_mark_app_valid_cancel_rollback()`**; nếu lỗi treo reset trước đó, Bootloader tự động quay ngược về bản `ota_0` cũ an toàn 100%!'
        ]
      }
    ],
    workedExample: 'Phân vùng Flash 4MB chuẩn sản phẩm IoT trong `partitions.csv`: `nvs` (24KB) · `otadata` (8KB) · `phy_init` (4KB) · `ota_0` (1.7MB) · `ota_1` (1.7MB) · `storage` LittleFS (512KB) — vừa dư dả cho ngăn xếp Wi-Fi + BLE + TLS, vừa có 2 khe OTA Rollback an toàn tuyệt đối!',
    realWorldDebug: 'ESP32 tự nhiên Reset liên tục kèm dòng log `Task watchdog got triggered. The following tasks did not reset the watchdog in time: IDLE0`? Bạn vừa viết 1 vòng lặp `while(1)` chạy mãi trên Core 0 mà KHÔNG gọi `vTaskDelay()` nên Idle Task không bao giờ được chạy để nạp Task Watchdog (`TWDT`)! Luôn có `vTaskDelay(pdMS_TO_TICKS(10))` hoặc ghim Task nặng sang Core 1 có yield!',
    refs: ['Espressif Official ESP-IDF Programming Guide (docs.espressif.com)', 'ESP-IDF OTA & Security (Secure Boot V2 + Flash Encryption) Documentation']
  },

  'e5-l2': {
    readMin: 15,
    chapters: [
      {
        title: 'Chương 1: Kiến trúc Phân Vùng Bộ Nhớ Flash & Bản Chất Dịch Bảng Vector (`SCB->VTOR`)',
        paragraphs: [
          'Custom Bootloader là chương trình nhỏ (thường 16–32KB) nằm cố định ở đầu Flash (`0x0800_0000`), luôn chạy ĐẦU TIÊN mỗi khi cấp điện. Nhiệm vụ của nó là: (1) Kiểm tra xem có yêu cầu cập nhật Firmware mới (qua UART/CAN/USB/Flash ngoài) hay không; (2) Xác thực tính toàn vẹn của Application nằm ở phía sau (ví dụ `0x0800_8000`) bằng **CRC32 / SHA-256 + ECDSA**; (3) Nếu hợp lệ, thực hiện nhảy sạch sang Application!',
          'Chi tiết kỹ thuật sống còn mà nếu thiếu thì Application sẽ treo ngay ở ngắt đầu tiên: mặc định khi có ngắt, lõi Cortex-M tìm địa chỉ hàm ISR ở `0x0800_0000` (bảng Vector của Bootloader!). Trước hoặc ngay đầu Application, bắt buộc ghi **`SCB->VTOR = 0x08008000UL; __DSB(); __ISB();`** (nhớ địa chỉ phải căn lề đúng bội số của `512 byte` trên Cortex-M3/M4!) và sửa `FLASH ORIGIN = 0x08008000` trong Linker Script `.ld` của App!'
        ]
      },
      {
        title: 'Chương 2: Quy Trình 6 Bước "Nhảy Sạch" Từ Bootloader Sang Application Không Gây HardFault',
        paragraphs: [
          'Rất nhiều Bootloader tự viết bị treo ngẫu nhiên sau khi nhảy sang App vì để lại "rác phần cứng" của Bootloader đang chạy ngầm! Quy trình 6 bước chuẩn công nghiệp trước khi nhảy: (1) Kiểm tra Word 0 (`app_sp`) nằm đúng trong dải SRAM hợp lệ (`0x2000_0000.._estack`) và kiểm tra CRC32 toàn vùng App; (2) Tắt toàn bộ ngắt (`__disable_irq()`); (3) **Tắt `SysTick`** (`SysTick->CTRL = 0; SysTick->LOAD = 0; SysTick->VAL = 0;`); (4) **DeInit mọi ngoại vi, DMA và xóa sạch cờ Pending trong NVIC (`ICER/ICPR`)** mà Bootloader đã dùng; (5) Dịch `SCB->VTOR = APP_ADDR; __DSB(); __ISB();` và nạp `__set_MSP(app_sp);`; (6) Gọi con trỏ hàm `((void (*)(void))app_reset_handler)()` (lấy từ `APP_ADDR + 4`)!'
        ]
      },
      {
        title: 'Chương 3: Kiến Trúc A/B Swap & Rollback Chống "Biến Thiết Bị Thành Cục Gạch"',
        paragraphs: [
          'Nếu rút điện đúng lúc đang xóa/ghi đè trực tiếp lên Application duy nhất, thiết bị sẽ mất App hoàn toàn! Kiến trúc sản phẩm thương mại (giống **MCUboot**) dùng 2 khe **Slot A (Active)** và **Slot B (Staging/Download)** hoặc lưu bản tải về trên Flash SPI ngoài `W25Q64`: chỉ khi tải đủ 100% và vượt qua kiểm tra CRC/Chữ ký mật mã ở Slot B thì Bootloader mới tráo/copy sang chạy thử; nếu App mới không tự đánh dấu "Khỏe mạnh" trước khi Watchdog reset, Bootloader tự động khôi phục ngược lại bản cũ!'
        ]
      }
    ],
    workedExample: 'Cấu trúc Header 32-byte gắn ngay đầu Application (`image_header_t`): `{ uint32_t magic (0x53544D32); uint32_t version; uint32_t img_size; uint32_t crc32; uint8_t sha256_or_sig[16]; }`. Script Python sau bước Build tự tính CRC32 nhồi vào Header — lúc Bootloader chạy chỉ mất `< 3 ms` quét lại CRC32 toàn bộ 100KB App trước khi cho phép nhảy!',
    realWorldDebug: 'Bootloader nhảy sang App, lệnh đầu tiên chạy ổn nhưng vừa tới `HAL_Delay(100)` hoặc bật UART liền nổ HardFault? 95% do một trong 2 lỗi: (1) Quên đặt `SCB->VTOR = APP_ADDR` (hoặc hàm `SystemInit()` của ST lại ghi đè `VTOR` về `0x08000000` mất!); (2) Quên tắt `SysTick` / ngoại vi trước khi nhảy khiến ngắt cũ bắn vào giữa lúc App chưa khởi tạo xong!',
    refs: ['Memfault Interrupt — How to Write a Bootloader from Scratch (ARM Cortex-M)', 'MCUboot — Open-Source Secure Bootloader Design Specification']
  },

  'e5-l3': {
    readMin: 13,
    chapters: [
      {
        title: 'Chương 1: Tổng Quan 4 Trụ Cột Độ Tin Cậy Của Sản Phẩm Nhúng Thương Mại',
        paragraphs: [
          'Sự khác biệt giữa một đồ án sinh viên "chạy được 5 phút lúc bảo vệ" và một thiết bị công nghiệp "chạy liên tục 5 năm ngoài trời không cần ai rút điện" nằm ở 4 trụ cột: **(1) Quản trị Năng lượng (Low-Power µA)**, **(2) Phục hồi Tự động (Watchdog + BOR)**, **(3) Hộp Đen Chẩn đoán Sự cố (HardFault & Reset Cause Logging)**, và **(4) Kiểm thử Tự động (Unit Test + Stress Test)**.'
        ]
      },
      {
        title: 'Chương 2: Thiết Kế Hộp Đen (Black-Box Telemetry) Trong Backup RAM / Flash',
        paragraphs: [
          'Khi thiết bị gửi đi tỉnh xa cả nghìn cây số tự dưng khởi động lại mỗi tuần 1 lần, bạn không thể cắm ST-Link tại chỗ được! Hãy dành 128 byte ở vùng **`NOINIT` SRAM** (không bị xóa `.bss` khi Reset!) hoặc **Backup SRAM**: ngay trong `HardFault_Handler` hoặc `WWDG_IRQHandler`, lưu nhanh cấu trúc gồm `magic`, `reset_cause (RCC->CSR)`, `pc`, `lr`, `cfsr`, `uptime_sec` kèm `crc32` rồi Reset! Lần khởi động kế tiếp, Firmware đọc hộp đen đó đẩy lên Server MQTT — bạn ngồi ở văn phòng biết đích xác dòng code gây lỗi ở thiết bị cách xa 1.000 km!'
        ]
      }
    ],
    workedExample: 'Khai báo vùng Hộp Đen không bị `Reset_Handler` xóa sạch khi Watchdog/HardFault reset: Trong `.ld` tạo section `.noinit (NOLOAD) : { *(.noinit*) } >RAM`; trong C khai báo `__attribute__((section(".noinit"))) crash_log_t g_crash_log;` kèm trường `uint32_t magic = 0xC0FFEE42` và `crc32` để nhận biết dữ liệu hộp đen hợp lệ sau khi khởi động lại!',
    realWorldDebug: 'Thiết bị bật IWDG `2 giây`, nhưng khi nạp OTA ghi xóa 1 Sector Flash `128KB` trên STM32F4 (mất tới `1.5–2.5 giây` và CPU bị Stall không chạy code!) liền bị IWDG reset cắt ngang giữa chừng làm hỏng Flash! Cách xử lý: luôn nạp lại IWDG ngay trước lệnh Erase Sector và đặt timeout IWDG `≥ 4–8 giây` (lớn hơn thời gian xóa Sector lớn nhất trong Datasheet)!',
    refs: ['Memfault Interrupt — Reboot Reason & Post-Mortem Coredumps on MCUs', 'ST AN4435 — Functional Safety Guidelines for STM32']
  },

  'e5-l4': {
    readMin: 14,
    chapters: [
      {
        title: 'Chương 1: Kiến trúc Giao Thức BLE — GAP (Quảng cáo & Kết nối) vs GATT (Dữ liệu Service/Characteristic)',
        paragraphs: [
          'Khác với Bluetooth Classic (truyền âm thanh liên tục ăn nhiều điện), **Bluetooth Low Energy (BLE 4.2 / 5.x)** thiết kế cho truyền gói ngắn siêu tiết kiệm pin (ngủ 99% thời gian, thức dậy truyền trong vài mili-giây!). Kiến trúc BLE chia 2 tầng ứng dụng rõ rệt: **(1) GAP (Generic Access Profile)** lo việc **quảng cáo (`Advertising`)** sự hiện diện trên 3 kênh riêng (Ch 37, 38, 39 — né các kênh Wi-Fi 1, 6, 11!) và thiết lập kết nối giữa **Peripheral** (thiết bị nhúng/đồng hồ) với **Central** (iPhone/Android).',
          '**(2) GATT (Generic Attribute Profile)** tổ chức toàn bộ dữ liệu của thiết bị như một cây thư mục phân cấp: **Profile → Services (ví dụ Battery Service `0x180F` hoặc Custom UUID 128-bit) → Characteristics** (từng biến dữ liệu có quyền `Read`, `Write`, `Notify`, `Indicate`).'
        ]
      },
      {
        title: 'Chương 2: `Notify` vs `Indicate`, Tối Ưu Thông Lượng (`ATT MTU`) & `Connection Interval`',
        paragraphs: [
          'Khi thiết bị muốn chủ động đẩy dữ liệu cảm biến lên iPhone mà không cần iPhone hỏi liên tục: **`Notify`** gửi thẳng không cần xác nhận tầng ứng dụng (nhanh nhất, tiết kiệm pin — dùng cho nhịp tim, cảm biến real-time!); **`Indicate`** yêu cầu điện thoại gửi gói `Confirmation` xác nhận đã nhận (chậm hơn nhưng đảm bảo 100% — dùng cho lệnh điều khiển quan trọng!).',
          'Mặc định BLE 4.0 có `ATT_MTU = 23 byte` (chỉ chở được 20 byte payload/gói!). Muốn truyền dữ liệu nhanh hoặc làm OTA qua BLE trên BLE 4.2/5.0, hãy thương lượng tăng **`MTU lên 247–517 byte`** + bật **`DLE (Data Length Extension)`** và chọn **`Connection Interval`** hợp lý (`15–30 ms` lúc truyền tốc độ cao; nâng lên `100–500 ms` + `Slave Latency = 4` lúc rảnh để tiết kiệm pin gấp 10 lần!).'
        ]
      },
      {
        title: 'Chương 3: Luồng Cấu Hình Wi-Fi Từ iPhone/Android (BLE Provisioning) Chuẩn Sản Phẩm',
        paragraphs: [
          'Mọi thiết bị Smart Home hiện đại (ESP32, ổ cắm thông minh, cảm biến) đều dùng **BLE Provisioning**: (1) Thiết bị mới mở hộp phát gói BLE Advertising chứa tên sản phẩm; (2) App điện thoại kết nối GATT, đọc danh sách Wi-Fi quét được, rồi gửi `SSID + Password` đã mã hóa xuống Characteristic `Write`; (3) Thiết bị lưu NVS, kết nối Wi-Fi, báo trạng thái thành công ngược về điện thoại qua `Notify`, rồi **tắt hẳn BLE** để tiết kiệm RAM/pin!'
        ]
      }
    ],
    workedExample: 'Tính tốc độ truyền thực tế của BLE với `MTU = 247 byte` (payload `244 B`), `Connection Interval = 15 ms`, gửi `4 gói Notify` mỗi Interval: `Throughput = (4 × 244 B) / 0.015s ≈ 65 KB/s` — nạp bản cập nhật Firmware 500KB qua BLE chỉ mất chưa đầy **8 giây**!',
    realWorldDebug: 'App trên iPhone kết nối BLE được với ESP32/nRF52 nhưng không nhận được bất kỳ gói `Notify` nào dù Firmware đã gọi `send_notify()` liên tục? Vì phía Client (iPhone) **chưa ghi giá trị `0x0001` vào Descriptor `CCCD` (`UUID 0x2902`)** của Characteristic đó — chuẩn Bluetooth cấm thiết bị bắn Notify khi Client chưa đăng ký CCCD!',
    refs: ['Bluetooth SIG — Core Specification v5.3 (GAP & GATT Architecture)', 'Nordic Semiconductor DevAcademy — Bluetooth Low Energy Fundamentals']
  },

  'e5-l5': {
    readMin: 15,
    chapters: [
      {
        title: 'Chương 1: Cơ Chế Leo Thang Lỗi (Fault Escalation) & Giải Mã 4 Thanh Ghi Tử Thần Trên Cortex-M',
        paragraphs: [
          'Mặc định trên ARM Cortex-M3/M4/M7, 3 lỗi chi tiết (`MemManageFault`, `BusFault`, `UsageFault`) bị tắt nên MỌI lỗi nghiêm trọng (truy cập con trỏ `NULL`, chia cho 0, đọc địa chỉ ngoài RAM, tràn Stack, nhảy vào lệnh lỗi) đều leo thang dồn hết vào một cửa duy nhất: **`HardFault_Handler`**!',
          'Thay vì ngồi đoán mò khi thấy chip kẹt ở `while(1)` trong `HardFault_Handler`, chỉ cần đọc đúng **4 thanh ghi của khối SCB (`0xE000_ED28..3C`)**: (1) **`HFSR` (`0xE000ED2C`)**: bit `FORCED = 1` cho biết đây là lỗi leo thang từ Mem/Bus/UsageFault; (2) **`CFSR` (`0xE000ED28`)** gồm 3 byte vàng: `MMFSR` (lỗi quyền/MPU), **`BFSR`** (`PRECISERR` = lỗi truy cập Bus chính xác tại lệnh `PC`, `IMPRECISERR` = lỗi ghi bất đồng bộ do Write Buffer!, `BFARVALID` = địa chỉ gây chết nằm trong `BFAR`), và **`UFSR`** (`UNDEFINSTR` = lệnh rác, `INVSTATE` = mất bit Thumb, `UNALIGNED`, `DIVBYZERO`); (3) **`BFAR` (`0xE000ED38`)**: chứa ĐÍCH DANH địa chỉ bộ nhớ bị truy cập bậy!; (4) **`Stacked PC & LR`** trên Stack Frame!'
        ]
      },
      {
        title: 'Chương 2: Kỹ Thuật Trích Xuất Đúng Con Trỏ Stack (`MSP` hay `PSP`?) Ngay Trong `HardFault_Handler`',
        paragraphs: [
          'Khi dùng FreeRTOS, lỗi HardFault thường nổ ra bên trong một Task đang dùng **`PSP`**, trong khi `HardFault_Handler` tự động chuyển sang **`MSP`**! Để lấy chính xác khung 8 thanh ghi đã bị phần cứng cất lúc xảy ra tai nạn, ta viết 4 dòng Assembly "Stub" kiểm tra **bit 2 của thanh ghi `LR` (`EXC_RETURN`)**: `TST LR, #4` → nếu bằng `0` thì lấy `MSP` (`MRSEQ R0, MSP`), nếu bằng `1` thì lấy `PSP` (`MRSNE R0, PSP`), rồi nhảy vào hàm C `hardfault_dump(uint32_t *frame)`! Từ đó **`frame[6]` chính là `PC` (địa chỉ câu lệnh gây tai nạn!)** và **`frame[5]` là `LR` (hàm đã gọi nó!)**.'
        ]
      },
      {
        title: 'Chương 3: Lần Ngược Từ Địa Chỉ `PC` Ra Đúng Tên File & Số Dòng C Trong 3 Giây',
        paragraphs: [
          'Khi đã in được `PC = 0x08004A2C` và `LR = 0x08003115` (qua UART/RTT hoặc đọc từ thanh ghi trong Debugger), bạn chỉ việc chạy đúng 1 lệnh: **`arm-none-eabi-addr2line -e firmware.elf -a -f -p 0x08004A2C 0x08003115`**! Terminal lập tức trả về đích danh tên hàm, tên file `.c` và chính xác dòng code làm sập hệ thống!'
        ]
      }
    ],
    workedExample: 'Phân tích 1 ca thực tế: `CFSR = 0x00008200` (`BFSR = 0x82`: `BFARVALID = 1` + `PRECISERR = 1`), `BFAR = 0x40020414`, `PC = 0x08002140`. Dịch ngay: `PRECISERR` = lỗi bus chính xác, `BFAR = 0x40020414` chính là thanh ghi `GPIOB->ODR` → tại dòng `0x08002140`, code ghi vào `GPIOB` khi **chưa bật Clock cho GPIOB** (hoặc đang truy cập ngoại vi bị tắt nguồn)! Giải mã xong trong đúng 10 giây!',
    realWorldDebug: 'Gặp cờ `IMPRECISERR = 1` (lỗi Bus ghi không chính xác do Write Buffer làm `PC` bị trượt đi vài dòng sau lệnh lỗi thật)? Tạm thời bật bit tắt Write Buffer **`SCnSCB->ACTLR |= SCnSCB_ACTLR_DISDEFWBUF_Msk;`** lúc Debug — lỗi sẽ lập tức chuyển thành **`PRECISERR = 1`** chỉ đích xác 100% dòng lệnh thủ phạm!',
    refs: ['ARM Application Note AN209 — Using Cortex-M3/M4/M7 Fault Exceptions', 'Memfault Interrupt — How to Debug a HardFault on an ARM Cortex-M MCU']
  },

  'e5-l6': {
    readMin: 13,
    chapters: [
      {
        title: 'Chương 1: Bảo Vệ Điện Áp Sụt (BOR & PVD) — Tại Sao Mất Điện Chập Chờn Làm Hỏng Flash?',
        paragraphs: [
          'Khi nguồn điện chập chờn hoặc pin cạn dần, điện áp `VDD` không rơi thẳng xuống 0V mà trôi chậm qua vùng nguy hiểm `2.4V → 1.7V`. Trong vùng áp thấp đó, mạch bơm điện tích (Charge Pump) của Flash và các Flip-Flop trong lõi CPU chạy sai logic — có thể thực thi lệnh rác và ghi đè hỏng dữ liệu cấu hình! Kích hoạt **Brown-Out Reset (`BOR Level 3 ≈ 2.7V`)** trong Option Bytes (bộ nhớ cấu hình cứng không mất khi tắt điện) ép phần cứng kéo giữ chân Reset ngay tích tắc `VDD < 2.7V`, bảo vệ Flash an toàn tuyệt đối!',
          'Kết hợp thêm **PVD (Programmable Voltage Detector)** đặt ở ngưỡng `2.9V` (cao hơn BOR 0.2V) cùng 1 tụ Hold-up `470µF` sau Diode ngăn ngược: ngay khi mất điện, PVD bắn ngắt sớm cho MCU `15–30 ms` kịp tắt tải nặng và lưu an toàn biến đếm sản phẩm xuống FRAM/EEPROM trước khi BOR cắt nguồn!'
        ]
      },
      {
        title: 'Chương 2: Independent Watchdog (`IWDG`) vs Window Watchdog (`WWDG`) & Giám Sát Đa Task',
        paragraphs: [
          '**`IWDG`** chạy bằng mạch dao động RC nội `LSI (~32 kHz)` độc lập hoàn toàn với thạch anh ngoài — cứu máy khi treo vòng lặp vô hạn, Deadlock hay chết thạch anh! **`WWDG`** chạy từ xung `PCLK1` chính xác cao và đòi hỏi nạp lại trong đúng **cửa sổ `[T_min, T_max]`**: nạp quá muộn → Reset (treo), nạp quá sớm → cũng Reset (phát hiện lỗi code chạy nhảy cóc sai nhịp theo chuẩn an toàn gia dụng IEC 60730!).',
          'Luật thép khi dùng Watchdog trong FreeRTOS: **KHÔNG BAO GIỜ nạp IWDG trong ngắt `SysTick` hay Timer!** Hãy dùng 1 Event Group để mọi Task quan trọng báo danh định kỳ; chỉ khi ĐỦ TẤT CẢ các Task đều khỏe mạnh thì Watchdog Supervisor Task mới gọi `IWDG_Refresh()`!'
        ]
      },
      {
        title: 'Chương 3: Thiết Kế Trạng Thái An Toàn Phần Cứng (Hardware Safe State)',
        paragraphs: [
          'Trong khoảng `5–50 ms` khi MCU đang Reset (hoặc bị treo trước khi Watchdog kịp cứu), mọi chân GPIO rơi về trạng thái thả nổi `Hi-Z`! Nếu thiết kế van gas, thanh gia nhiệt, còi báo hay động cơ, **phần cứng PHẢI tự trở về trạng thái TẮT AN TOÀN bằng điện trở Pull-down/Pull-up ngoài** (tuyệt đối không phụ thuộc vào phần mềm phải chạy mới giữ được tải tắt!).'
        ]
      }
    ],
    workedExample: 'Đọc cờ nguyên nhân Reset `RCC->CSR` ngay dòng đầu `main()` rồi xóa bằng `RCC->CSR |= RCC_CSR_RMVF;`: thống kê được ngay trên thực tế tại hiện trường có bao nhiêu lần `BORRSTF` (nguồn lưới yếu), bao nhiêu lần `IWDGRSTF` (treo firmware) và `PINRSTF` (người dùng bấm reset)!',
    realWorldDebug: 'Bật IWDG xong thì mỗi lần dừng Breakpoint trong STM32CubeIDE để gỡ lỗi được 2 giây là mạch tự Reset bay khỏi Debugger? Thêm ngay 1 dòng khởi tạo lúc Debug: **`__HAL_DBGMCU_FREEZE_IWDG();`** (và `FREEZE_WWDG`) để Watchdog tự đóng băng khi lõi CPU bị Debugger tạm dừng!',
    refs: ['ST AN4435 — Guidelines for Obtaining IEC 60730 Class B Safety Certification on STM32', 'STM32F4 Reference Manual — PWR (BOR/PVD) & IWDG/WWDG Chapters']
  },

  'e5-l7': {
    readMin: 14,
    chapters: [
      {
        title: 'Chương 1: Toán Học Của Tuổi Thọ Pin & Quy Luật 99.9% Thời Gian Ngủ',
        paragraphs: [
          'Một nút cảm biến công nghiệp/nông nghiệp thông minh mỗi 5 phút (`300s`) chỉ thức dậy `0.2s` đo cảm biến & truyền LoRa/BLE (`I_act = 25 mA`), còn lại `299.8s` ngủ sâu. Dòng tiêu thụ trung bình quyết định tuổi thọ pin: **`I_avg = (I_act · t_act + I_slp · t_slp) / T_total`**. Hãy tính thử: khi `I_slp = 15 µA`, `I_avg = (5.0 + 4.5) / 300 = 31.7 µA` → 1 viên pin 2400mAh chạy gần **7 NĂM**! Nhưng chỉ cần 1 lỗi nhỏ làm `I_slp` tăng lên `2 mA` thì tuổi thọ tụt thê thảm xuống chỉ còn **40 NGÀY**!'
        ]
      },
      {
        title: 'Chương 2: Truy Lùng 5 "Kẻ Cắp Dòng" Ẩn Trên Phần Cứng & Firmware',
        paragraphs: [
          'Khi đưa STM32/nRF52 vào Stop Mode mà kẹp đồng hồ vẫn thấy ăn hàng trăm µA đến vài mA, hãy soi lần lượt 5 thủ phạm kinh điển: (1) **LDO dòng tĩnh cao** (`AMS1117` ăn `5.000 µA`!) → đổi sang **`TPS7A02 (25 nA)` / `MCP1700 (1.6 µA)`** hoặc Buck PFM **`TPS62840 (60 nA)`**; (2) **Chân GPIO thả nổi**: trước khi vào Stop Mode, bắt buộc chuyển MỌI chân không dùng sang **`GPIO_MODE_ANALOG`** (ngắt bộ đệm Schmitt Trigger về 0 nA!); (3) **Cầu phân áp đo pin / Trở kéo I2C-UART**: cầu `10k+10k` ăn liên tục `165 µA` → dùng MOSFET đóng cắt nhánh phân áp chỉ bật `1 ms` lúc đo!; (4) **Ngoại vi ăn dòng ngủ:** cảm biến, Flash SPI (`W25Q64` phải gửi lệnh **`0xB9 Deep Power-Down`** hạ từ `25 µA` xuống `1 µA`!), đèn LED nguồn (cấm gắn LED báo nguồn trên mạch pin!), chip USB-UART CH340 (cấp nguồn từ `VBUS` thay vì từ Pin!); (5) **Chưa rút cáp ST-Link/J-Link** lúc đo dòng!'
        ]
      },
      {
        title: 'Chương 3: Chiến Lược "Race-to-Sleep" & Chọn Đúng Loại Pin',
        paragraphs: [
          'Trong nhiều trường hợp, bật CPU chạy nhanh `48MHz` xử lý xong trong `2 ms` rồi chui ngay vào Stop Mode `2 µA` lại tiết kiệm tổng năng lượng (`mJ`) hơn là chạy rùa bò `2MHz` suốt `48 ms`! Đồng thời chú ý nội trở pin: pin cúc áo `CR2032` nội trở cao (`15–30 Ω`) không chịu nổi xung Wi-Fi/LoRa `100 mA` nếu không có tụ đệm lớn (`100–220µF` dòng rò thấp); còn thiết bị công nghiệp chạy 5–10 năm thường dùng pin **Li-SOCl2 (`ER14505`, 3.6V, tự xả < 1%/năm)**!'
        ]
      }
    ],
    workedExample: 'Cấu hình Load Switch cắt 100% nguồn cụm cảm biến `3.3V` khi ngủ: Dùng P-MOSFET nhỏ `SI2301` (`V_GS = -3.3V`, `R_DS(on) = 100 mΩ`) nối `Source` vào `3.3V`, `Drain` ra `3.3V_SENS`, `Gate` kéo lên `3.3V` bằng `100kΩ` và nối chân GPIO. **LƯU Ý SỐNG CÒN:** Trước khi tắt nguồn `3.3V_SENS`, PHẢI chuyển toàn bộ chân `I2C/SPI/UART` nối sang cảm biến về `LOW/ANALOG` — nếu giữ ở mức `HIGH 3.3V`, dòng sẽ rò ngược qua Diode ESD của cảm biến đốt vài mA!',
    realWorldDebug: 'Đã tắt nguồn cảm biến bằng P-MOSFET nhưng đo dòng ngủ vẫn tốn `1.8 mA` và đo chân `VCC` của cảm biến thấy vẫn có `2.6V`? Chính là hiện tượng **Back-powering** qua 2 đường `I2C SDA/SCL` (đang được kéo lên nguồn `3.3V` chính)! Hãy kéo Pull-up I2C lên chính đường `3.3V_SENS` sau khóa MOSFET và thả nổi/hạ LOW chân I2C trước khi cắt nguồn!',
    refs: ['ST AN4621 — STM32L4 Ultra-Low-Power Features Overview', 'Nordic Semiconductor — Optimizing Power on nRF52/nRF53 Designs (PPK2 Guide)']
  }
});
