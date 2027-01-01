window.LexiApp = window.LexiApp || {};
window.LexiApp.EMBEDDED_TEXTBOOK = window.LexiApp.EMBEDDED_TEXTBOOK || {};

/* Giáo trình Chuyên sâu Toàn tập — Chặng Hướng B (14/14 bài: Embedded Linux, Kernel Driver, Yocto & Automotive) */
Object.assign(window.LexiApp.EMBEDDED_TEXTBOOK, {
  'b2-l1': {
    readMin: 14,
    chapters: [
      {
        title: 'Chương 1: Ranh Giới User-Space vs Kernel-Space & Triết Lý "Everything Is a File" của Linux',
        paragraphs: [
          'Khi bước sang **Embedded Linux (Hướng B)**, thay đổi tư duy lớn nhất là: ứng dụng của bạn chạy trong **User-Space** được bảo vệ bởi phần cứng MMU — bạn KHÔNG chạm trực tiếp thanh ghi mà giao tiếp với Kernel thông qua **System Calls** (`open()`, `read()`, `write()`, `ioctl()`, `poll()/epoll()`, `mmap()`). Mọi thứ trong Linux — từ cổng UART (`/dev/ttyS0`), bus I2C (`/dev/i2c-1`), chip GPIO (`/dev/gpiochip0`), cảm biến nhiệt độ (`/sys/class/thermal/...`) đến kết nối mạng — đều biểu diễn dưới dạng **File Descriptor (`int fd`)**!',
          'Khác với thư viện chuẩn C (`fopen/fread` có bộ đệm User-Space), System Call (`open/read/write`) đi thẳng xuống Kernel qua lệnh phần cứng `SVC` (Supervisor Call). Với ứng dụng nhúng cần theo dõi đồng thời UART, Socket mạng, SocketCAN và nút nhấn mà KHÔNG tốn CPU Polling, hãy dùng **`epoll()`** (hoặc `poll()`): tiến trình ngủ `0% CPU` và Kernel lập tức đánh thức đúng `fd` nào vừa có dữ liệu!'
        ]
      },
      {
        title: 'Chương 2: Đa luồng POSIX (`pthread`), Mutex, Condition Variable & Tránh Deadlock',
        paragraphs: [
          'Trong Linux, **Process** (tạo bằng `fork()`) có không gian bộ nhớ ảo riêng biệt hoàn toàn (an toàn, 1 process crash không kéo sập process kia!), còn **Thread (`pthread_create`)** dùng chung toàn bộ Heap, biến toàn cục và File Descriptor của Process mẹ nên trao đổi dữ liệu siêu nhanh nhưng bắt buộc bảo vệ bằng **`pthread_mutex_t`**! Khi 1 luồng Producer đẩy dữ liệu vào hàng đợi và muốn đánh thức luồng Consumer đang ngủ, dùng **`pthread_cond_wait()`** (LUÔN bọc trong vòng **`while (!ready)`** thay vì `if (!ready)` để chống hiện tượng **Spurious Wakeup** của POSIX!).'
        ]
      },
      {
        title: 'Chương 3: Chọn Đúng Cơ Chế Giao Tiếp Liên Tiến Trình (IPC)',
        paragraphs: [
          'Một thiết bị Linux Gateway/Camera thường chia thành nhiều dịch vụ độc lập (dịch vụ đọc cảm biến, dịch vụ AI, dịch vụ Web/MQTT). Chọn đúng IPC theo đặc thù dữ liệu: **Pipe / Named Pipe (FIFO)** cho luồng đơn giản 1 chiều; **UNIX Domain Socket (`/run/app.sock`)** cho giao tiếp 2 chiều linh hoạt, siêu ổn định và dễ debug; **POSIX Message Queue (`mq_open`)** cho bản tin có mức ưu tiên; **POSIX Shared Memory (`shm_open` + `mmap`)** cho truyền ảnh Camera/Audio tốc độ hàng trăm MB/s không copy dữ liệu; và **D-Bus** cho dịch vụ hệ thống (`systemd`, `BlueZ`, `NetworkManager`)!'
        ]
      }
    ],
    workedExample: 'Vòng lặp sự kiện chuẩn 1 luồng đọc đồng thời `UART` và `SocketCAN` bằng `poll()`: Khai báo `struct pollfd fds[2] = { {.fd = uart_fd, .events = POLLIN}, {.fd = can_fd, .events = POLLIN} };` → Gọi `poll(fds, 2, 1000)` → CPU ngủ sâu tiêu thụ 0%, vừa có byte UART hoặc khung CAN tới là xử lý ngay trong vài micro-giây!',
    realWorldDebug: 'Chương trình C dùng `pthread` thoát đột ngột hoặc rò rỉ hàng trăm MB bộ nhớ ảo sau vài giờ tạo/hủy luồng ngắn hạn? Quên gọi **`pthread_join()`** hoặc **`pthread_detach()`** cho luồng đã kết thúc → mỗi luồng "Zombie" giữ khư khư cả vùng Stack 8MB mặc định của Linux không chịu trả lại!',
    refs: ['Michael Kerrisk — The Linux Programming Interface (TLPI — Kinh thánh Linux System Programming)', 'POSIX.1-2017 Specification (pthreads & IPC)']
  },

  'b2-l2': {
    readMin: 15,
    chapters: [
      {
        title: 'Chương 1: Chuỗi Khởi Động 5 Bước Của Một Hệ Thống Embedded Linux Từ Lúc Cấp Điện',
        paragraphs: [
          'Một bo mạch Linux (Raspberry Pi, BeagleBone, i.MX6/8, STM32MP1, RK3568) KHÔNG chạy ngay Linux Kernel vì lúc mới bật điện, **RAM ngoài DDR3/DDR4 chưa được khởi tạo** (chưa nạp timing nên không ghi gì vào DDR được!). Quá trình Boot bắt buộc đi qua 5 mắt xích: **(1) ROM Bootloader (cố định trong silicon SoC):** đọc chân Boot Mode, nạp giai đoạn đầu nhỏ `< 64KB` vào SRAM nội; **(2) SPL / TPL (Secondary Program Loader — hoặc TF-A):** khởi tạo xung nhịp PLL và bộ điều khiển **DDR RAM**, sau đó nạp U-Boot đầy đủ vào DDR; **(3) U-Boot:** tải **Linux Kernel (`zImage/Image`)** và **Device Tree (`.dtb`)** từ eMMC/SD/Mạng vào RAM rồi truyền địa chỉ `.dtb` nhảy vào Kernel; **(4) Linux Kernel:** khởi tạo MMU, Scheduler, đọc `.dtb` nạp các Driver, mount **Root Filesystem (`RootFS`)**; **(5) User-Space Init (`/sbin/init` — `systemd` hoặc `BusyBox init`):** chạy toàn bộ dịch vụ & ứng dụng sản phẩm!'
        ]
      },
      {
        title: 'Chương 2: 4 Trụ Cột Bắt Buộc Phải Làm Chủ (Cross-Toolchain · Bootloader · Kernel · RootFS)',
        paragraphs: [
          '**Trụ cột 1 — Cross-Toolchain (`arm-linux-gnueabihf-gcc` / `aarch64-linux-gnu-gcc`):** chạy trên máy tính x86-64 để sinh mã máy cho SoC ARM; nhớ khái niệm **Sysroot** (chứa thư viện C `glibc`/`musl` và header của đúng máy đích!). **Trụ cột 2 — Bootloader (`U-Boot`):** cầu nối phần cứng ban đầu và nơi hỗ trợ Boot mạng/OTA. **Trụ cột 3 — Linux Kernel:** nhân hệ điều hành quản lý tiến trình, bộ nhớ ảo, mạng và toàn bộ Driver. **Trụ cột 4 — RootFS:** cây thư mục `/bin, /lib, /etc, /dev, /proc, /sys` chứa tối thiểu `BusyBox` và các thư viện động (`.so`) để ứng dụng chạy được!'
        ]
      },
      {
        title: 'Chương 3: Chọn Hệ Thống Tệp Bền Bỉ Cho Bộ Nhớ Flash Nhúng (`ext4` vs `SquashFS` vs `OverlayFS` vs `UBIFS`)',
        paragraphs: [
          'Rút điện đột ngột trên thiết bị Linux rất dễ làm hỏng hệ thống tệp nếu dùng `ext4` ghi liên tục! Trên sản phẩm thương mại, kỹ sư thường đóng gói **RootFS dạng Read-Only (`SquashFS` nén chặt, bất tử khi mất điện!)**, kết hợp **`OverlayFS`** (ghép lớp đọc-ghi nằm trên phân vùng dữ liệu riêng hoặc RAM `tmpfs`) — mất điện 10.000 lần vẫn boot lên sạch bong như mới xuất xưởng!'
        ]
      }
    ],
    workedExample: 'Lệnh kiểm tra kiến trúc file thực thi trước khi copy xuống bo ARM bằng `file` và xem các thư viện động `.so` còn thiếu bằng `readelf`: `aarch64-linux-gnu-gcc app.c -o app && file app` (phải báo `ELF 64-bit LSB executable, ARM aarch64`) và `aarch64-linux-gnu-readelf -d app | grep NEEDED`!',
    realWorldDebug: 'Copy file `./app` xuống bo ARM Linux, cấp quyền `chmod +x app` rồi chạy nhưng báo lỗi khó hiểu `-sh: ./app: not found` dù file rõ ràng nằm ngay đó! Thủ phạm 100%: file thực thi được biên dịch với **Dynamic Linker sai đường dẫn** (vd PC build với `glibc` còn RootFS trên bo dùng `musl` hoặc `ld-linux-armhf.so.3` khác tên)! Kiểm tra bằng `readelf -l app | grep interpreter`!',
    refs: ['Chris Simmonds — Mastering Embedded Linux Programming (3rd Ed., Packt)', 'Bootlin — Free Embedded Linux System Development Training Slides']
  },

  'b2-l3': {
    readMin: 14,
    chapters: [
      {
        title: 'Chương 1: Tại Sao Linux Cần Device Tree (`.dts/.dtsi → .dtb`) & Cấu Trúc Phân Cấp Node',
        paragraphs: [
          'Trước năm 2011, mỗi khi ai đó làm ra một bo mạch ARM mới (đổi chân đèn LED hay nối thêm cảm biến I2C), họ phải sửa trực tiếp mã nguồn C trong nhân Linux và biên dịch lại toàn bộ Kernel! **Device Tree** giải phóng hoàn toàn điều đó bằng cách tách rời **Mô tả Phần cứng (`.dts` — Device Tree Source)** ra khỏi **Mã nguồn Driver**! Công cụ `dtc` (Device Tree Compiler) biên dịch file văn bản `.dts` (kế thừa từ file mô tả chip `.dtsi` của hãng SoC) thành file nhị phân siêu gọn **`.dtb` (~30–80 KB)** truyền cho Kernel lúc boot.',
          'Bên trong `.dts` là một cây các Node (mỗi Node đại diện cho 1 thiết bị phần cứng) chứa các cặp thuộc tính `key = value`: **`compatible`** (chuỗi "chìa khóa vàng" dạng `"hãng,model"` như `"bosch,bme280"` để Kernel ghép đúng Driver!), **`reg`** (địa chỉ thanh ghi vật lý hoặc địa chỉ I2C `0x76`!), **`interrupts`**, **`clocks`**, **`pinctrl-0`** (cấu hình Pinmux!) và **`status = "okay"`** (hoặc `"disabled"`).'
        ]
      },
      {
        title: 'Chương 2: Quy Tắc Kế Thừa `.dtsi` → `.dts`, Tham Chiếu `&label` & `pinctrl`',
        paragraphs: [
          'File SoC gốc (vd `stm32mp151.dtsi`) khai báo toàn bộ ngoại vi có trong con chip nhưng đều đặt `status = "disabled";`. Trong file bo mạch riêng của bạn (`my-custom-board.dts`), bạn chỉ cần `#include "stm32mp151.dtsi"` rồi mở rộng đúng các ngoại vi mình hàn thật trên PCB bằng ký hiệu tham chiếu **`&i2c1 { status = "okay"; clock-frequency = <400000>; bme280@76 { compatible = "bosch,bme280"; reg = <0x76>; }; };`**! Khối **`pinctrl`** đồng thời bảo Kernel cấu hình đúng Alternate Function, Pull-Up và Slew Rate cho từng chân GPIO mà không cần đụng 1 dòng C!'
        ]
      },
      {
        title: 'Chương 3: Device Tree Overlays (`.dtbo`) & Kiểm Tra Cây Phần Cứng Trực Tiếp Lúc Chạy',
        paragraphs: [
          'Khi bo mạch có khe cắm mở rộng (như HAT trên Raspberry Pi hay Cape trên BeagleBone), **Device Tree Overlay (`.dtbo`)** cho phép gắn thêm node cảm biến mà không cần sửa `.dtb` gốc! Sau khi Linux khởi động xong, toàn bộ Device Tree đang hoạt động đều hiện hữu tại thư mục ảo **`/proc/device-tree/`** (hoặc dịch ngược lại thành văn bản bằng `dtc -I fs /proc/device-tree`) giúp bạn soi ngay xem sửa đổi của mình đã thực sự được nạp chưa!'
        ]
      }
    ],
    workedExample: 'Khai báo thêm 1 cảm biến nhiệt/ẩm `SHT31` ở địa chỉ I2C `0x44` trên bus `i2c2` trong file `.dts`: `&i2c2 { status = "okay"; clock-frequency = <100000>; sht31@44 { compatible = "sensirion,sht3x"; reg = <0x44>; }; };`. Biên dịch ra `.dtb` rồi boot Linux → Driver `sht3x` có sẵn trong Kernel tự động khớp `compatible`, tạo sẵn file `/sys/class/hwmon/hwmon0/temp1_input` đọc nhiệt độ ngay mà **không phải viết 1 dòng Driver C nào**!',
    realWorldDebug: 'Đã khai báo node cảm biến trong `.dts` nhưng Kernel boot lên không gọi hàm `probe()` của Driver? Kiểm tra ngay 3 điểm: (1) Bus cha (`&i2c2` / `&spi1`) đã đổi từ `status = "disabled"` sang **`status = "okay"`** chưa?; (2) Chuỗi **`compatible`** có khớp chính xác từng chữ cái (kể cả dấu phẩy/gạch ngang) với mảng `of_device_id` trong mã nguồn Driver không?; (3) Kiểm tra trong `/proc/device-tree/` xem U-Boot có đang nạp nhầm file `.dtb` cũ không!',
    refs: ['Devicetree Specification v0.4 (devicetree.org)', 'Linux Kernel Docs — Documentation/devicetree/bindings/']
  },

  'b2-l4': {
    readMin: 15,
    chapters: [
      {
        title: 'Chương 1: Kiến trúc Loadable Kernel Module (LKM) & Vòng Đời `module_init` / `module_exit`',
        paragraphs: [
          'Mã nguồn chạy trong **Linux Kernel Space** có quyền lực tối thượng (đụng thẳng phần cứng, thanh ghi, ngắt) nhưng cũng mang trách nhiệm sống còn: một con trỏ `NULL` trong Kernel sẽ gây **Kernel Oops / Kernel Panic** làm sập toàn bộ hệ thống! **Loadable Kernel Module (`.ko`)** cho phép bạn biên dịch riêng Driver ra ngoài rồi nạp nóng vào nhân bằng **`insmod mydrv.ko`** (hoặc `modprobe`) và gỡ bỏ bằng **`rmmod mydrv`** mà không phải build lại hay khởi động lại cả nhân Linux!',
          'Mọi LKM chuẩn đều dùng 2 macro: `module_init(my_init)` (đăng ký thiết bị, cấp phát tài nguyên) và `module_exit(my_exit)` (bắt buộc giải phóng sạch 100% tài nguyên theo đúng thứ tự ngược lại!), kèm `MODULE_LICENSE("GPL")` (nếu thiếu GPL, nhiều hàm Kernel lõi sẽ bị cấm gọi!).'
        ]
      },
      {
        title: 'Chương 2: Xây Dựng Character Device Driver (`/dev/mydev`) & Bảng `struct file_operations`',
        paragraphs: [
          'Trong Linux có 3 họ thiết bị chính: **Character Device** (truyền luồng byte như UART, cảm biến, LED, nút nhấn), **Block Device** (lưu trữ khối như eMMC/SD), và **Network Device** (`eth0`, `can0`). Để tạo thiết bị ký tự `/dev/mydev` tự động xuất hiện (nhờ `udev`/`mdev`), Driver thực hiện đúng 4 bước: (1) Xin số định danh Major/Minor động bằng **`alloc_chrdev_region()`**; (2) Gắn bảng hàm **`struct file_operations`** (`.open`, `.read`, `.write`, `.unlocked_ioctl`, `.release`) vào `cdev_init()` + `cdev_add()`; (3) Tạo lớp thiết bị `class_create()` + **`device_create()`** để tự động sinh nút `/dev/mydev`!',
          'Khi ứng dụng User-Space gọi `read(fd, buf, len)` hoặc `write(fd, buf, len)`, Kernel chuyển vào hàm `.read` / `.write` của Driver — **LUẬT SẮT:** tuyệt đối KHÔNG giải tham chiếu trực tiếp con trỏ `buf` từ User-Space, bắt buộc dùng **`copy_to_user()`** và **`copy_from_user()`**!'
        ]
      },
      {
        title: 'Chương 3: Đồng bộ Trong Kernel (`mutex` vs `spinlock`) & Thiết Kế `ioctl` Sạch',
        paragraphs: [
          'Trong Linux Kernel, nhiều tiến trình User-Space có thể cùng mở `/dev/mydev` và gọi `.write()` đồng thời, đồng thời ngắt phần cứng (IRQ) có thể bắn vào bất cứ lúc nào! Chọn đúng khóa: (1) **`mutex_lock()`** cho phép ngủ (Sleep) → CHỈ dùng trong Process Context (`.read/.write/.ioctl`), CẤM dùng trong hàm ngắt IRQ!; (2) **`spin_lock_irqsave()`** quay vòng giữ CPU không ngủ (tắt ngắt cục bộ) → dùng để chia sẻ dữ liệu giữa Process Context và IRQ Handler (giữ cực ngắn dưới vài µs!).'
        ]
      }
    ],
    workedExample: 'Lệnh tự xây dựng `Makefile` biên dịch ngoài cây (Out-of-Tree) cho LKM: `obj-m += my_chardev.o` và chạy `make -C /lib/modules/$(uname -r)/build M=$(PWD) modules` (hoặc truyền `ARCH=arm64 CROSS_COMPILE=aarch64-linux-gnu-` khi cross-compile cho bo ARM!). Nạp thử bằng `sudo insmod my_chardev.ko && dmesg | tail` rồi test thẳng bằng `echo "hello" > /dev/mydev`!',
    realWorldDebug: 'Gỡ module bằng `rmmod` thì bị Kernel Oops `BUG: scheduling while atomic`? 100% do bạn vừa gọi hàm có thể ngủ (như `msleep()`, `mutex_lock()`, `kmalloc(..., GFP_KERNEL)`, hoặc `copy_to_user()`) bên trong một đoạn đang giữ **`spin_lock`** hoặc trong **Interrupt Handler**! Trong ngữ cảnh Atomic chỉ được cấp phát bằng `GFP_ATOMIC` và không bao giờ được ngủ!',
    refs: ['Jonathan Corbet — Linux Device Drivers, 3rd Edition (LDD3)', 'Linux Kernel Official Docs — Character Device & Locking Guide (kernel.org)']
  },

  'b2-l5': {
    readMin: 15,
    chapters: [
      {
        title: 'Chương 1: Buildroot vs Yocto Project — Khi Nào Dùng Công Cụ Nào?',
        paragraphs: [
          'Đừng bao giờ dùng bản Ubuntu/Debian Desktop nặng hàng GB cho sản phẩm thương mại (boot mất 40 giây, hàng trăm lỗ hổng bảo mật, dễ hỏng thẻ nhớ khi rút điện!). Kỹ sư Embedded Linux dùng **Build System** tạo ra hệ điều hành tùy biến siêu gọn (`15–80 MB`, boot `< 3 giây`, chỉ chứa đúng thư viện sản phẩm cần!):',
          '• **Buildroot:** dựa trên `Makefile + Kconfig` (`make menuconfig`), siêu dễ học, build sạch từ đầu chỉ mất `20–40 phút` — hoàn hảo cho dự án vừa/nhỏ, thiết bị đơn mục đích, nhóm ít người!\n• **Yocto Project (Poky + BitBake + OpenEmbedded):** chuẩn vàng công nghiệp của 90% tập đoàn (Automotive, Viễn thông, Y tế, Gateway lớn) — hỗ trợ quản trị đa bo mạch bằng **Layers (`meta-*`)**, tái sử dụng bộ nhớ đệm build **`sstate-cache`**, sinh **SDK Cross-Compile** cho nhóm App và xuất báo cáo bản quyền phần mềm mã nguồn mở (**SBOM / SPDX**) tự động!'
        ]
      },
      {
        title: 'Chương 2: Giải Phẫu 4 Khái Niệm Cốt Lõi Của Yocto (BitBake · Metadata · Recipe · Layer)',
        paragraphs: [
          'Học Yocto không bị rối nếu nắm chặt 4 từ khóa: (1) **BitBake:** bộ máy thực thi tác vụ (Task Runner) đọc các công thức để tải mã nguồn (`do_fetch`), giải nén (`do_unpack`), vá lỗi (`do_patch`), cấu hình (`do_configure`), biên dịch (`do_compile`), cài đặt (`do_install`) và đóng gói (`do_package` ra `.ipk/.rpm/.deb`)!; (2) **Recipe (`.bb`):** một "công thức nấu ăn" mô tả cách build đúng 1 gói phần mềm (ví dụ `myapp_1.0.bb`); (3) **Append File (`.bbappend`):** sức mạnh tinh túy của Yocto — cho phép bạn sửa cấu hình Kernel/U-Boot hoặc chèn patch vào recipe của hãng chip mà **KHÔNG sửa trực tiếp vào Layer gốc của hãng**!; (4) **Layer (`meta-myproduct`):** thư mục chứa toàn bộ recipe/cấu hình riêng của sản phẩm, khai báo trong `conf/bblayers.conf`!'
        ]
      },
      {
        title: 'Chương 3: Tối Ưu Tốc Độ Build Yocto & Đóng Gói Image Chuẩn Sản Xuất',
        paragraphs: [
          'Lần build Yocto đầu tiên có thể mất 1–3 giờ (tải + biên dịch cả GCC, glibc, Linux Kernel), nhưng nhờ chia sẻ thư mục **`DL_DIR`** (mã nguồn tải về) và **`SSTATE_DIR`** (Shared State Cache) cho cả team/CI, các lần build sau khi bạn sửa 1 file ứng dụng chỉ tốn **`10–30 giây`**! Luôn tạo file Image riêng của bạn (`my-product-image.bb` kế thừa `core-image-minimal`) thay vì nhồi gói lung tung vào `local.conf`!'
        ]
      }
    ],
    workedExample: 'Cấu trúc một Recipe Yocto tối giản (`meta-custom/recipes-apps/sensor-daemon/sensor-daemon_1.0.bb`) biên dịch ứng dụng CMake của bạn: khai báo `SUMMARY`, `LICENSE = "MIT"`, `SRC_URI = "git://...;branch=main"`, `SRCREV = "..."`, `inherit cmake systemd`, `DEPENDS = "libgpiod paho-mqtt-c"` — BitBake tự động tải, biên dịch chéo cho ARM64 và nhúng cả file `.service` vào Image!',
    realWorldDebug: 'Đóng gói Yocto báo lỗi `QA Issue: sensor-daemon: Files/directories were installed but not shipped in any package`? Nghĩa là lệnh `do_install` đã copy file cấu hình (vd `/etc/sensor.conf`) vào thư mục đích `${D}` nhưng bạn quên liệt kê nó vào biến `FILES:${PN} += "${sysconfdir}/sensor.conf"`!',
    refs: ['Yocto Project Official Documentation (docs.yoctoproject.org)', 'Buildroot User Manual & Bootlin Yocto Project Training']
  },

  'b2-l6': {
    readMin: 14,
    chapters: [
      {
        title: 'Chương 1: Quản Trị Dịch Vụ Chuyên Nghiệp Với `systemd` (Auto-Restart · Watchdog · Boot Optimization)',
        paragraphs: [
          'Trong sản phẩm Linux thương mại, ứng dụng của bạn KHÔNG bao giờ được khởi chạy bằng lệnh nền `&` tạm bợ trong `/etc/rc.local`! Mọi tiến trình chạy ngầm phải đóng thành **systemd Unit Service (`/etc/systemd/system/gateway.service`)** cấu hình: `After=network-online.target`, `Restart=always`, `RestartSec=3`, **`WatchdogSec=15`** (ứng dụng định kỳ gọi `sd_notify(0, "WATCHDOG=1")` — nếu bị treo deadlock, `systemd` tự giết và khởi động lại ngay trong 15 giây!), và chạy dưới tài khoản không có quyền root (`User=gateway`) để tăng cường bảo mật!',
          'Dùng lệnh **`systemd-analyze blame`** và **`systemd-analyze critical-chain`** để phát hiện những dịch vụ nào đang làm chậm quá trình khởi động bo mạch xuống dưới 3–5 giây!'
        ]
      },
      {
        title: 'Chương 2: Cập Nhật Từ Xa OTA A/B Bất Tử Với `RAUC` / `Mender`',
        paragraphs: [
          'Cập nhật từng gói lẻ kiểu `apt upgrade` trên 10.000 thiết bị ngoài hiện trường là thảm họa (mất điện giữa chừng hoặc xung đột thư viện sẽ giết chết thiết bị!). Chuẩn công nghiệp Embedded Linux dùng **Image-Based A/B OTA (`RAUC` hoặc `Mender`)**: bộ nhớ eMMC chia 4 phân vùng: `Boot` · **`RootFS_A`** · **`RootFS_B`** · **`Data` (lưu cấu hình bền vững)**. Khi đang chạy trên `RootFS_A`, hệ thống tải toàn bộ ảnh hệ điều hành mới (đã ký số bằng khóa riêng!) ghi vào phân vùng nghỉ `RootFS_B`, báo biến môi trường U-Boot `BOOT_ORDER="B A"` rồi Reboot! Nếu bản `B` mới khởi động thành công và tự vượt qua bài kiểm tra sức khỏe (Health Check), nó xác nhận chốt `B`; nếu lỗi Kernel Panic/Watchdog quá 3 lần, U-Boot tự động lật ngược về **`RootFS_A`** hoạt động bình thường!'
        ]
      },
      {
        title: 'Chương 3: 5 Lớp Bảo Mật Tối Thiểu Cho Thiết Bị Linux Kết Nối Internet',
        paragraphs: [
          '(1) **Verified / Secure Boot** (HAB trên NXP i.MX / FIT Image Signing trên U-Boot) ngăn kẻ gian nạp nhân Linux giả mạo; (2) **Tắt đăng nhập root bằng mật khẩu trên SSH** (chỉ cho SSH key hoặc tắt hẳn SSH ở bản sản xuất!); (3) **Đóng mọi cổng mạng thừa** (kiểm tra bằng `ss -tulnp`) và bật Firewall `nftables`; (4) **Lưu khóa riêng TLS trong phần tử bảo mật phần cứng (`TPM 2.0 / ATECC608 / OP-TEE`)** thay vì lưu file `.key` trơ trụi trên thẻ SD; (5) **Chạy RootFS Read-Only (`SquashFS` + `dm-verity`)**!'
        ]
      }
    ],
    workedExample: 'Đoạn cấu hình chuẩn trong `gateway.service` bật giám sát phần cứng & giới hạn tài nguyên: `[Service] User=gw ExecStart=/usr/bin/gateway Restart=on-failure RestartSec=2 WatchdogSec=10 MemoryMax=128M CPUQuota=60%` — bảo đảm 1 dịch vụ bị rò RAM hay treo CPU không bao giờ kéo sập toàn bộ bo mạch Linux!',
    realWorldDebug: 'Dịch vụ `gateway.service` vừa chạy lên được đúng 10 giây thì bị `systemd` tự động giết bằng tín hiệu `SIGABRT` (`Watchdog timeout!`)? Bạn đã bật `WatchdogSec=10` + `Type=notify` nhưng ứng dụng chưa gọi `sd_notify(0, "READY=1")` lúc khởi động xong hoặc gọi `WATCHDOG=1` chậm hơn 10 giây!',
    refs: ['RAUC Safe & Secure Updates for Embedded Linux (rauc.io)', 'systemd.service(5) & Linux Hardening Guide']
  },

  'b2-l7': {
    readMin: 15,
    chapters: [
      {
        title: 'Chương 1: Kiến Trúc Mạng Giao Tiếp Trên Xe Hơi Hiện Đại (CAN · CAN-FD · LIN · Automotive Ethernet)',
        paragraphs: [
          'Một chiếc ô tô điện hiện đại có 40–100 hộp điều khiển ECU kết nối thành mạng phân tầng tối ưu chi phí và băng thông: **(1) LIN Bus (Local Interconnect Network):** chỉ dùng **1 dây**, tốc độ chậm `≤ 20 kbps`, 1 Master điều khiển nhiều Slave giá siêu rẻ (gạt mưa, nâng kính, gương chiếu hậu, đèn nội thất); **(2) CAN 2.0 (`≤ 1 Mbps`, 8 byte/khung):** mạng xương sống truyền thống cho thân xe và truyền động; **(3) CAN-FD (Flexible Data-Rate):** nâng cấp đột phá của CAN — vẫn giữ cơ chế Arbitration `500 kbps` tương thích, nhưng ở phần Payload **tăng tốc độ lên `2–5 Mbps` và mở rộng tải từ `8 byte` lên tới `64 byte/khung`** (tăng thông lượng thực tế hơn 6–8 lần!); **(4) Automotive Ethernet (`100BASE-T1 / 1000BASE-T1`, 1 cặp dây xoắn duy nhất!):** cho Camera ADAS, Radar, LiDAR và màn hình buồng lái!'
        ]
      },
      {
        title: 'Chương 2: Chuẩn Mã Nguồn An Toàn `MISRA-C:2012` & Tại Sao Ngành Ô Tô Bắt Buộc Áp Dụng',
        paragraphs: [
          'Ngôn ngữ C rất mạnh nhưng đầy rẫy hành vi không xác định (Undefined/Implementation-Defined Behavior) có thể gây tai nạn chết người trên hệ thống phanh ABS/túi khí! Bộ quy tắc **MISRA-C:2012** (gồm ~143 quy tắc chia mức *Mandatory / Required / Advisory*) siết chặt các vùng nguy hiểm đó: Cấm cấp phát động `malloc/free` sau khởi động; Cấm đệ quy; Mọi nhánh `if/else if` phải có `else` chốt cuối và mọi `switch` phải có `default`; Mọi khối lệnh phải có ngoặc nhọn `{}`; Không ép kiểu ngầm mất dấu/độ rộng; Kiểm tra tự động bằng công cụ phân tích tĩnh (**Static Analysis: Cppcheck, PC-lint, Coverity, Polyspace**).'
        ]
      },
      {
        title: 'Chương 3: Tổng Quan Kiến Trúc `AUTOSAR Classic` & Tiêu Chuẩn An Toàn Chức Năng `ISO 26262`',
        paragraphs: [
          'Trong ngành ô tô, phần mềm ECU được tiêu chuẩn hóa theo **AUTOSAR Classic** (tách cứng tầng ứng dụng `SWC` khỏi phần cứng MCU qua lớp `RTE → BSW → MCAL`, giúp tái sử dụng thuật toán giữa các dòng chip Renesas RH850, Infineon Aurix, NXP S32K!) và phát triển theo quy trình **ISO 26262 (mức an toàn ASIL-A đến ASIL-D)** đòi hỏi truy vết 100% từ Yêu cầu → Thiết kế → Code MISRA-C → Unit Test (100% MC/DC Coverage) → Kiểm thử HIL!'
        ]
      }
    ],
    workedExample: 'So sánh thời gian truyền 64 byte dữ liệu Radar trên CAN 2.0 (500 kbps) vs CAN-FD (500k / 2Mbps): CAN 2.0 phải cắt thành **8 khung riêng lẻ** mất `~2.1 ms`; CAN-FD nhét gọn trọn 64 byte vào **ĐÚNG 1 khung** mất chỉ `~0.35 ms` (nhanh gấp 6 lần và giảm 8 lần số ngắt CPU!).',
    realWorldDebug: 'Cắm thêm 1 node CAN-FD vào bus đang có các ECU cũ chỉ hỗ trợ CAN 2.0 thì ngay khi node mới bắn khung CAN-FD, toàn bus báo tràn ngập `Error Frame` và `Bus-Off`? Bởi vì bộ điều khiển CAN 2.0 cổ điển KHÔNG hiểu bit `FDF/BRS` tốc độ cao nên tưởng đó là lỗi sóng và bắn cờ phá khung! Cần dùng Transceiver/Controller CAN-FD toàn mạng hoặc tách Gateway!',
    refs: ['ISO 11898-1:2015 (CAN & CAN-FD) & LIN 2.2A Specification', 'MISRA-C:2012 Guidelines for the Use of the C Language in Critical Systems']
  },

  'b2-l8': {
    readMin: 13,
    chapters: [
      {
        title: 'Chương 1: Lập Trình Mạng Linux C (`TCP` vs `UDP`) & Quy Tắc Đóng Khung Luồng Byte (TCP Framing)',
        paragraphs: [
          'Trong Linux C, lập trình mạng dùng chuẩn **POSIX Sockets (`socket → bind → listen → accept / connect → send/recv`)**. Hãy nhớ 2 quy tắc sống còn mà người mới hay sai: (1) Luôn chuyển đổi thứ tự byte giữa máy chạy và mạng bằng **`htons() / htonl() / ntohs() / ntohl()`** (Network Byte Order là Big-Endian!); (2) **TCP là luồng byte liên tục (Byte Stream), KHÔNG giữ ranh giới gói tin!** Nếu bạn gọi `send()` 100 byte ở máy A, máy B gọi `recv()` có thể nhận làm 2 lần (40 byte rồi 60 byte) hoặc dính liền 2 gói thành 200 byte! Bắt buộc phải có **đầu khung ghi độ dài (Length-Prefix)** hoặc ký tự phân cách (như `\n`) và đọc lặp cho đủ độ dài!',
          'Luôn đặt tùy chọn **`SO_REUSEADDR`** trên Server Socket (để khởi động lại dịch vụ ngay lập tức mà không bị lỗi `Address already in use` do trạng thái `TIME_WAIT`!) và tắt tín hiệu chết chương trình `SIGPIPE` bằng cờ **`MSG_NOSIGNAL`** khi gọi `send()`!'
        ]
      },
      {
        title: 'Chương 2: `SocketCAN` — Lập Trình Bus CAN Trên Linux Như Lập Trình Mạng Chuẩn!',
        paragraphs: [
          'Điểm tuyệt vời của Embedded Linux so với Bare-Metal là **SocketCAN** biến toàn bộ giao diện phần cứng CAN/CAN-FD (`can0`, `can1`) thành giao diện mạng thực thụ trong Kernel! Bạn cấu hình tốc độ bằng `ip link set can0 up type can bitrate 500000`, bắt sóng bằng `candump can0`, và trong code C chỉ việc mở **`socket(PF_CAN, SOCK_RAW, CAN_RAW)`** → đọc/ghi trực tiếp `struct can_frame` (hoặc `struct canfd_frame`) bằng `read()/write()`, kết hợp dễ dàng vào vòng `epoll()` chung với TCP/MQTT và lọc ID phần cứng bằng `setsockopt(..., CAN_RAW_FILTER, ...)`!'
        ]
      }
    ],
    workedExample: 'Thiết lập bộ lọc chỉ nhận đúng 2 ID `0x123` và `0x200..0x20F` trên `SocketCAN` bằng C: `struct can_filter rfilter[2] = { {0x123, CAN_SFF_MASK}, {0x200, 0x7F0} }; setsockopt(s, SOL_CAN_RAW, CAN_RAW_FILTER, &rfilter, sizeof(rfilter));` — Kernel lọc ngay tại tầng thấp, tiến trình chỉ thức dậy khi đúng khung cần!',
    realWorldDebug: 'Dịch vụ TCP Server trên Linux đang chạy ngon lành, chỉ cần phía Client đột ngột rút dây mạng rồi Server gọi `send()` lần thứ 2 là toàn bộ tiến trình Server **chết im lìm không 1 dòng lỗi**? Do Linux gửi tín hiệu **`SIGPIPE`** kết liễu tiến trình khi ghi vào Socket đã đóng! Luôn truyền cờ `MSG_NOSIGNAL` trong `send()` hoặc gọi `signal(SIGPIPE, SIG_IGN);` ngay đầu `main()`!',
    refs: ['Beej\'s Guide to Network Programming (Classic Free Reference)', 'Linux Kernel Docs — Documentation/networking/can.rst (SocketCAN)']
  },

  'b2-l9': {
    readMin: 13,
    chapters: [
      {
        title: 'Chương 1: Vai Trò Của `U-Boot` & Hệ Thống Biến Môi Trường (`bootcmd`, `bootargs`)',
        paragraphs: [
          '**Das U-Boot** là Bootloader tiêu chuẩn của 95% bo mạch Embedded Linux ARM/RISC-V. Khi khởi động, nhấn phím bất kỳ trên cổng Serial console sẽ dừng bộ đếm `bootdelay` để vào dấu nhắc dòng lệnh `=> ` quyền năng (test RAM `mtest`, đọc ghi thanh ghi `md/mw`, soi bus I2C `i2c probe`, liệt kê file eMMC `ext4ls mmc 0:2 /boot`).',
          'Hai biến môi trường quyết định toàn bộ quá trình khởi động là: **`bootcmd`** (chuỗi lệnh U-Boot tự chạy để nạp Kernel & DTB vào RAM rồi gọi `bootz` / `booti` / `bootm`) và **`bootargs`** (chuỗi tham số dòng lệnh truyền thẳng sang Linux Kernel — ví dụ `console=ttySTM0,115200 root=/dev/mmcblk0p2 rootwait rw`!). Nhớ chạy `saveenv` nếu muốn lưu cố định vào Flash/eMMC.'
        ]
      },
      {
        title: 'Chương 2: Quy Trình Vàng Phát Triển Driver — Boot Qua Mạng `TFTP + NFS` (Nhanh Gấp 20 Lần!)',
        paragraphs: [
          'Khi phát triển Linux Kernel Driver hoặc sửa Device Tree, nếu mỗi lần sửa 1 dòng code bạn lại phải rút thẻ SD ra khỏi bo → cắm vào máy tính → ghi lại Image → cắm lại bo sẽ mất 5 phút/lần và nhanh hỏng khe thẻ SD! Kỹ sư chuyên nghiệp dùng **Network Boot (`TFTP + NFS`)**:',
          '(1) Máy tính Ubuntu của bạn mở **TFTP Server** chia sẻ file `zImage/Image` + `.dtb`, và mở **NFS Server** chia sẻ thư mục `RootFS`; (2) Trong U-Boot trên bo ARM, chỉ cần nối 1 sợi dây mạng LAN và chạy lệnh tải qua TFTP (`tftp ${kernel_addr_r} Image; tftp ${fdt_addr_r} board.dtb;`) với `bootargs` trỏ `root=/dev/nfs nfsroot=192.168.1.10:/srv/nfs/rootfs,v3,tcp ip=dhcp`! Từ đó về sau, mỗi lần sửa code Kernel/App trên PC xong chỉ cần **gõ `reboot` trên bo ARM là 8 giây sau đã chạy bản mới nhất mà không chạm tay vào thẻ SD!**'
        ]
      }
    ],
    workedExample: 'Lệnh U-Boot kiểm tra nhanh và boot Kernel 64-bit (`Image` + `.dtb`) qua TFTP: `setenv ipaddr 192.168.1.50; setenv serverip 192.168.1.10; tftp 0x40200000 Image; tftp 0x43000000 myboard.dtb; booti 0x40200000 - 0x43000000` (dấu `-` ở giữa nghĩa là không dùng initramfs rời!).',
    realWorldDebug: 'U-Boot báo `Starting kernel ...` rồi màn hình Serial im bặt không in thêm 1 ký tự nào? Kiểm tra 4 nguyên nhân kinh điển: (1) Sai tham số `console=ttyXXX,115200` trong `bootargs`; (2) Địa chỉ tải `kernel_addr_r` và `fdt_addr_r` quá gần nhau nên khi Kernel giải nén đã **ghi đè nát file `.dtb`**!; (3) Bật `CONFIG_EARLY_PRINTK` / `earlycon` trong `bootargs` để xem log lỗi ngay từ dòng đầu tiên trước khi driver UART kịp chạy!',
    refs: ['Das U-Boot Official Documentation (docs.u-boot.org)', 'Bootlin — TFTP & NFS Rootfs Setup for Embedded Linux Development']
  },

  'b2-l10': {
    readMin: 15,
    chapters: [
      {
        title: 'Chương 1: Mô Hình Linux Device Model (`Platform Bus` · `Driver` · `Device` · `probe/remove`)',
        paragraphs: [
          'Trong Linux hiện đại, bạn không khởi tạo phần cứng bừa bãi trong `module_init()` nữa mà viết **Platform Driver** (cho ngoại vi tích hợp trên SoC) hoặc **I2C/SPI Client Driver** (cho cảm biến ngoài). Cơ chế ghép nối tự động (**Device-Driver Matching**): khi Kernel đọc Device Tree thấy một Node có `compatible = "acme,my-sensor"`, nó tự động tìm Driver nào đăng ký trùng chuỗi đó trong bảng `struct of_device_id` rồi gọi hàm **`probe(struct platform_device *pdev)`** truyền toàn bộ tài nguyên (địa chỉ `reg`, số ngắt `irq`, chân `gpios`, xung `clocks`) cho Driver!',
          'Luôn dùng bộ hàm quản trị tài nguyên tự động **`devm_*`** (`devm_kzalloc`, `devm_platform_ioremap_resource`, `devm_gpiod_get`, `devm_request_threaded_irq`): nếu bước thứ 4 trong `probe()` lỗi hoặc khi gỡ Driver, Kernel tự động thu hồi sạch sẽ mọi tài nguyên theo thứ tự ngược lại — xóa sổ hoàn toàn lỗi quên `kfree/iounmap`!'
        ]
      },
      {
        title: 'Chương 2: Xử Lý Ngắt Trong Linux Kernel — Top Half vs Threaded IRQ (Bottom Half)',
        paragraphs: [
          'Giống MCU, hàm ngắt phần cứng (Top Half — Hard IRQ) trong Linux phải siêu nhanh và **KHÔNG ĐƯỢC NGỦ** (không thể gọi hàm đọc I2C/SPI vốn mất vài mili-giây!). Để đọc dữ liệu từ cảm biến I2C/SPI ngay khi có chân ngắt `DRDY`, Linux cung cấp API cực mạnh **`devm_request_threaded_irq(dev, irq, hard_isr, thread_fn, IRQF_TRIGGER_FALLING | IRQF_ONESHOT, ...)`**: khi ngắt bắn ra, `hard_isr` chỉ trả `IRQ_WAKE_THREAD` trong `< 1 µs`, sau đó Kernel đánh thức luồng chuyên dụng `thread_fn` chạy trong ngữ cảnh Process Context — cho phép gọi `i2c_transfer()`, `mutex_lock()` thoải mái an toàn!'
        ]
      },
      {
        title: 'Chương 3: Điều Khiển GPIO Chuẩn Hiện Đại (`gpiod` & `libgpiod`) Thay Thế `sysfs` Cũ',
        paragraphs: [
          'Giao diện cũ `/sys/class/gpio/export` đã bị Linux khai tử (Deprecated) vì rò rỉ tài nguyên và chậm! Trong Kernel Driver luôn dùng **`gpiod_get()` / `gpiod_set_value_cansleep()`** (tự động hiểu cực tính `GPIO_ACTIVE_LOW` từ Device Tree nên ghi `1` luôn nghĩa là BẬT bất kể phần cứng kéo thấp hay kéo cao!). Ở User-Space dùng bộ công cụ & thư viện **`libgpiod`** (`gpiodetect`, `gpioget`, `gpioset`, `gpiomon`)!'
        ]
      }
    ],
    workedExample: 'Khai báo chân nút nhấn & đèn LED trong `.dts` (`led-gpios = <&gpio1 12 GPIO_ACTIVE_LOW>;`) và điều khiển trong Platform Driver chỉ bằng 2 dòng: `struct gpio_desc *led = devm_gpiod_get(&pdev->dev, "led", GPIOD_OUT_LOW); gpiod_set_value_cansleep(led, 1);` — gọn, sạch, tự giải phóng và độc lập hoàn toàn với sơ đồ chân vật lý!',
    realWorldDebug: 'Gọi `devm_request_threaded_irq()` với hàm `hard_isr = NULL` (chỉ dùng `thread_fn`) nhưng hàm trả về lỗi `-EINVAL`? Với Threaded IRQ thuần không có Top Half, bạn **BẮT BUỘC truyền thêm cờ `IRQF_ONESHOT`** để Kernel tự động giữ khóa đường ngắt mức (Level-triggered IRQ) cho tới khi `thread_fn` xử lý xong!',
    refs: ['Linux Kernel Docs — Platform Devices & Drivers, GPIO Descriptor Consumer Interface (gpiod)', 'Bootlin — Linux Kernel and Driver Development Training']
  },

  'b2-l11': {
    readMin: 13,
    chapters: [
      {
        title: 'Chương 1: Bộ Tứ "Bắt Bệnh" Mọi Lỗi Embedded Linux Trong 60 Giây (`dmesg` · `strace` · `gdbserver` · `valgrind`)',
        paragraphs: [
          'Trên Embedded Linux, bạn không cần cắm mạch nạp JTAG cồng kềnh cho 95% các lỗi phần mềm — chỉ cần thành thạo 4 công cụ dòng lệnh cốt lõi sau:',
          '**(1) `dmesg -wH` (Soi nhật ký Kernel real-time):** nơi đầu tiên phải mở khi Driver không nạp, thiết bị USB/SD không nhận, gặp lỗi OOM Killer (hết RAM giết ứng dụng) hay Kernel Oops!\n**(2) `strace -f -e trace=openat,ioctl,read,write ./app` (Chụp X-quang mọi System Call):** thấy tức thì ứng dụng đang cố mở file cấu hình nào bị `ENOENT` (không tồn tại), lệnh `ioctl` nào trả về `EACCES` (thiếu quyền) hay đang bị treo kẹt ở lời gọi `read()` nào mà **không cần cả mã nguồn**!\n**(3) `gdbserver` + `aarch64-linux-gnu-gdb` (Gỡ lỗi từ xa qua mạng LAN):** chạy `gdbserver :2345 ./app` trên bo ARM rồi nối GDB từ máy tính PC để đặt Breakpoint, xem Backtrace (`bt`), soi biến y hệt debug STM32!\n**(4) `valgrind` / AddressSanitizer (`-fsanitize=address`):** bắt sống 100% lỗi rò rỉ bộ nhớ (Memory Leak), Use-After-Free và ghi tràn mảng Heap!'
        ]
      },
      {
        title: 'Chương 2: Giải Mã Crash Sau Tai Nạn Với `Core Dump` & Kiểm Soát Hiệu Năng (`top / perf`)',
        paragraphs: [
          'Nếu ứng dụng chạy 3 ngày mới bất ngờ chết `Segmentation fault`, hãy bật `ulimit -c unlimited` để Linux lưu lại toàn bộ ảnh RAM lúc chết thành file `core`. Mang file `core` đó lên PC chạy **`aarch64-linux-gnu-gdb ./app core` → gõ `bt full`** là thấy ngay toàn bộ cây gọi hàm và giá trị từng biến ngay tại mili-giây chương trình sập! Để tìm hàm nào ăn nhiều CPU nhất mà không đoán mò, chạy **`perf top`** hoặc **`perf record`**!'
        ]
      }
    ],
    workedExample: 'Lệnh bắt lỗi `Segmentation Fault` từ xa trong 30 giây: Trên bo ARM chạy `gdbserver :1234 /usr/bin/gateway`; trên PC chạy `aarch64-linux-gnu-gdb build/gateway` → gõ `target remote 192.168.1.50:1234` → `continue` → ngay khi crash gõ `bt` và `info locals`!',
    realWorldDebug: 'Ứng dụng C++ chạy trên bo Linux RAM 512MB cứ đúng sau 12 giờ lại tự biến mất không sinh file Core Dump? Chạy ngay **`dmesg | grep -i oom`** — bạn sẽ thấy dòng `Out of memory: Killed process ... (myapp)`! Ứng dụng đang bị rò rỉ RAM (Memory Leak): chạy ngay với `valgrind --leak-check=full` hoặc theo dõi cột `VmRSS` trong `/proc/<pid>/status` để khoanh vùng!',
    refs: ['Brendan Gregg — Systems Performance & Linux Debugging Tools', 'Bootlin — Embedded Linux Debugging, Profiling & Tracing Training']
  },

  'b2-l12': {
    readMin: 15,
    chapters: [
      {
        title: 'Chương 1: Kiến Trúc 4 Tầng `AUTOSAR Classic` (SWC → RTE → BSW → MCAL)',
        paragraphs: [
          'Để hãng xe (OEM như BMW, Toyota, VinFast) mua thuật toán phanh từ công ty A, phần mềm khung từ công ty B và chạy trên chip Infineon/NXP từ công ty C mà ghép lại chạy khớp 100%, ngành ô tô chuẩn hóa kiến trúc **AUTOSAR Classic** gồm 4 tầng bất biến:',
          '**(1) MCAL (Microcontroller Abstraction Layer):** tầng thấp nhất chứa driver thanh ghi trực tiếp (`Dio`, `Port`, `Pwm`, `Adc`, `Can`, `Spi`) do chính hãng bán dẫn cung cấp.\n**(2) BSW (Basic Software — ECU Abstraction + Services + OS):** chứa toàn bộ hạ tầng dùng chung: `CanIf/CanTp/Com/Dcm` (ngăn xếp CAN + ISO-TP + UDS!), `Dem` (quản lý mã lỗi DTC), `NvM` (lưu Flash/EEPROM), `WdgM` (Watchdog) và hệ điều hành thời gian thực **`AUTOSAR OS`** (dựa trên chuẩn `OSEK` tĩnh 100%, không cấp phát động!).\n**(3) RTE (Runtime Environment):** lớp "keo dính" tự động sinh mã từ file cấu hình **`.arxml`**, kết nối các cổng giao tiếp giữa các thành phần ứng dụng và BSW.\n**(4) SWC (Software Components — Application Layer):** chứa thuật toán điều khiển thuần túy (độc lập 100% với phần cứng chip bên dưới!).'
        ]
      },
      {
        title: 'Chương 2: Quy Trình V-Model & Các Cấp Kiểm Thử Công Nghiệp (`MIL → SIL → PIL → HIL`)',
        paragraphs: [
          'Phát triển phần mềm ô tô theo chuẩn **ASPICE & ISO 26262** tuân thủ chặt **Mô hình chữ V (V-Model)**: nhánh trái đi từ Yêu cầu Hệ thống → Kiến trúc → Thiết kế Chi tiết → Viết Code; nhánh phải kiểm chứng tương ứng ngược lên từ dưới lên qua 4 tầng mô phỏng & phần cứng: **(1) MIL (Model-in-the-Loop):** chạy mô hình Simulink kiểm tra thuật toán; **(2) SIL (Software-in-the-Loop):** biên dịch code C chạy trên PC kiểm tra Unit Test & Integration; **(3) PIL (Processor-in-the-Loop):** chạy trên đúng lõi MCU thật đo thời gian thực thi WCET; **(4) HIL (Hardware-in-the-Loop):** cắm hộp **ECU thật** vào tủ mô phỏng **dSPACE / Vector VT System** giả lập toàn bộ tín hiệu cảm biến bánh xe, động cơ, nhiệt độ, lỗi đứt dây và bus CAN của cả chiếc xe chạy 24/24 tự động!'
        ]
      }
    ],
    workedExample: 'Lần theo đường đi của 1 tín hiệu `VehicleSpeed` từ cảm biến mạng CAN lên thuật toán khóa cửa tự động `DoorLock_SWC` trong AUTOSAR: `CAN Hardware → MCAL (Can) → CanIf → PduR → Com (giải mã tín hiệu từ byte CAN) → RTE (Rte_Read_rpSpeed_Val) → DoorLock_SWC`! Nếu đổi chip từ NXP S32K sang Infineon Aurix, CHỈ thay lớp `MCAL` còn `DoorLock_SWC` giữ nguyên 100%!',
    realWorldDebug: 'Trong dự án AUTOSAR, tín hiệu CAN nhận được ở lớp `CanIf` nhưng `SWC` đọc qua `Rte_Read()` mãi vẫn thấy bằng `0`? Kiểm tra chuỗi cấu hình `.arxml` ở 3 nút thắt hay lệch nhất: (1) Độ dài/Endianness tín hiệu trong file `.dbc` import vào `Com`; (2) `PduR` Routing Path từ `CanIf` sang `Com` chưa nối đúng PDU ID; (3) `ComIPduGroup` chưa được bật bằng `Com_IpduGroupStart()` lúc `EcuM` khởi động!',
    refs: ['AUTOSAR Classic Platform Layered Software Architecture (autosar.org)', 'ISO 26262 — Road Vehicles Functional Safety & Vector CANoe/HIL Guides']
  },

  'b2-l13': {
    readMin: 15,
    chapters: [
      {
        title: 'Chương 1: Bộ Quản Lý Bộ Nhớ Ảo (`MMU`), Bảng Trang (`Page Table`) & Bộ Đệm `TLB`',
        paragraphs: [
          'Trên vi xử lý ứng dụng ARM Cortex-A chạy Linux, CPU KHÔNG làm việc trực tiếp với địa chỉ vật lý trên chip RAM! Mọi địa chỉ lệnh và dữ liệu đều là **Địa chỉ Ảo (Virtual Address)** đi qua phần cứng **MMU**: MMU tra cứu **Page Table** (chia RAM thành từng trang chuẩn **`4 KB`**) để ánh xạ sang **Địa chỉ Vật lý (Physical Address)** đồng thời kiểm tra quyền Đọc/Ghi/Thực thi và đặc tính Cache (`Normal Cacheable` vs `Device Non-Cacheable`)! Nhờ bộ đệm tăng tốc **TLB (Translation Lookaside Buffer)** nằm ngay trong lõi CPU, 99% phép dịch địa chỉ hoàn tất trong đúng 1 chu kỳ.',
          'MMU mang lại 3 sức mạnh cốt lõi của Linux: (1) **Cách ly Tiến trình:** App A lỗi con trỏ `NULL` chỉ làm chết App A (`SIGSEGV`), không bao giờ kéo sập App B hay Kernel; (2) **Bộ nhớ ảo lớn & liền mạch** dù RAM vật lý bị phân mảnh; (3) **Bảo vệ phần cứng:** User-Space tuyệt đối không đụng được địa chỉ thanh ghi vật lý `0x4002_0000` nếu không đi qua Kernel!'
        ]
      },
      {
        title: 'Chương 2: Ánh Xạ Thanh Ghi Ngoại Vi (`ioremap`) & Zero-Copy Lên User-Space (`mmap`)',
        paragraphs: [
          'Trong Linux Driver, muốn truy cập thanh ghi ngoại vi (MMIO) từ địa chỉ vật lý khai báo trong Device Tree, bạn dùng **`devm_platform_ioremap_resource()`** — Kernel tạo mục Page Table mới với thuộc tính **`Device / Non-Cacheable`** (để CPU không bao giờ gom gộp hay cache lệnh ghi thanh ghi!) và trả về con trỏ `void __iomem *`. Luôn đọc/ghi qua **`readl()` / `writel()`** (tích hợp sẵn Memory Barrier và đúng Endianness).',
          'Khi cần truyền ảnh Camera 4K hoặc luồng ADC 10 MSPS từ Driver lên ứng dụng User-Space, việc gọi `copy_to_user()` từng megabyte sẽ đốt sạch CPU! Cài đặt hàm callback **`.mmap`** dùng `remap_pfn_range()` (hoặc `dma_mmap_coherent()`) giúp ánh xạ THẲNG chính trang RAM vật lý đó vào không gian địa chỉ ảo của App → **Zero-Copy 0% CPU copy**!'
        ]
      },
      {
        title: 'Chương 3: Quản Lý Bộ Nhớ DMA Trong Linux (`dma_alloc_coherent` vs Streaming DMA `dma_map_single`)',
        paragraphs: [
          'Vì Cortex-A có hệ thống Cache L1/L2 rất lớn, DMA trong Linux bắt buộc dùng **Linux DMA API**: (1) **Coherent DMA (`dma_alloc_coherent`)**: cấp vùng RAM vật lý liền mạch đã tắt Cache/đồng bộ phần cứng, trả về cả địa chỉ ảo CPU lẫn địa chỉ vật lý `dma_addr_t` (dùng cho vòng Descriptor Ethernet/SPI/Audio); (2) **Streaming DMA (`dma_map_single` + `dma_sync_single_for_cpu/device`)**: dùng cho buffer lớn tạm thời, vẫn giữ Cache bật cho tốc độ cao và chỉ Clean/Invalidate đúng lúc bàn giao quyền sở hữu giữa CPU và phần cứng DMA!'
        ]
      }
    ],
    workedExample: 'Phân biệt nhanh 3 kiểu cấp phát trong Kernel Driver: (1) Struct quản lý driver 256 byte → `devm_kzalloc(dev, sizeof(*priv), GFP_KERNEL)`; (2) Bảng tra phần mềm 8 MB không cần DMA → `vmalloc(8 * 1024 * 1024)`; (3) Vòng đệm DMA Ethernet 64 KB → `dma_alloc_coherent(dev, 65536, &dma_handle, GFP_KERNEL)`!',
    realWorldDebug: 'Viết Linux Driver dùng `kmalloc()` làm buffer DMA RX nhưng thấy dữ liệu đọc ra lúc đúng lúc toàn dữ liệu cũ của gói trước? Quên gọi `dma_sync_single_for_cpu()` (hoặc `dma_unmap_single()`) sau khi ngắt DMA báo xong để vô hiệu hóa L1/L2 Cache trên Cortex-A!',
    refs: ['Robert Love — Linux Kernel Development (3rd Ed.), Chapter 12: Memory Management', 'Linux Kernel Docs — Dynamic DMA Mapping Guide (Documentation/core-api/dma-api-howto.rst)']
  },

  'b2-l14': {
    readMin: 15,
    chapters: [
      {
        title: 'Chương 1: Tầng Vận Chuyển `ISO-TP` (ISO 15765-2) — Gửi Gói 4095 Byte Qua Khung CAN 8 Byte',
        paragraphs: [
          'Các dịch vụ chẩn đoán ô tô (đọc số khung VIN 17 ký tự, đọc 50 mã lỗi DTC, hay nạp từng khối 1024 byte Firmware mới vào ECU) đều dài vượt quá giới hạn **8 byte** của khung CAN 2.0! Tầng vận chuyển **ISO-TP (`ISO 15765-2`)** giải quyết bằng byte đầu tiên (`PCI — Protocol Control Information`, 4 bit cao chỉ loại khung):',
          '• **`0x0L` — Single Frame (SF):** gói ngắn `≤ 7 byte` (chở gọn trong 1 khung CAN duy nhất!).\n• **`0x1H LL` — First Frame (FF):** mở đầu gói dài `8..4095 byte` (12-bit độ dài + 6 byte dữ liệu đầu tiên!).\n• **`0x30 BS STmin` — Flow Control (FC):** bên nhận trả lời ngay sau FF để điều tiết tốc độ: `BS` (Block Size — cho phép gửi liên tiếp bao nhiêu khung trước khi chờ FC tiếp) và `STmin` (thời gian nghỉ tối thiểu giữa 2 khung liên tiếp, vd `0x0A = 10 ms`!).\n• **`0x2N` — Consecutive Frame (CF):** các khung nối tiếp đánh số thứ tự `N = 1..15` quay vòng về `0`, mỗi khung chở thêm `7 byte` cho tới khi đủ toàn bộ chiều dài!'
        ]
      },
      {
        title: 'Chương 2: Giải Phẫu Giao Thức `UDS` (ISO 14229) — Cấu Trúc Phản Hồi Tích Cực & Mã Lỗi `NRC`',
        paragraphs: [
          'Ở tầng ứng dụng **UDS (Unified Diagnostic Services)**, máy chẩn đoán (Tester) và hộp đen ECU nói chuyện theo kiểu Yêu cầu – Phản hồi siêu rõ ràng: mỗi dịch vụ có 1 byte mã `SID` (ví dụ `0x22` đọc dữ liệu theo ID). Nếu thành công, ECU trả về **`SID + 0x40`** (`0x22 → 0x62`, `0x10 → 0x50`, `0x27 → 0x67`, `0x34 → 0x74`). Nếu từ chối, ECU trả về khung chuẩn 3 byte: **`0x7F <SID_bị_lỗi> <NRC>`**!',
          'Các mã lỗi **`NRC` (Negative Response Code)** bắt buộc phải thuộc khi đi làm Automotive: `0x11` (Service Not Supported), `0x12` (Sub-Function Not Supported), `0x13` (Incorrect Message Length), `0x22` (Conditions Not Correct — vd đòi nạp Flash khi xe đang chạy > 0 km/h!), `0x31` (Request Out Of Range), `0x33` (Security Access Denied — chưa mở khóa `0x27`!), `0x35` (Invalid Key), và đặc biệt **`0x78` (`ResponsePending` — ECU đang xóa Flash, hãy tiếp tục chờ!)**!'
        ]
      },
      {
        title: 'Chương 3: Chuỗi Quy Trình Chuẩn Nạp Lại Firmware ECU (Flashing Sequence) & Bảo Mật `0x27`',
        paragraphs: [
          'Để cập nhật phần mềm ECU qua cổng OBD-II không bị hacker can thiệp, chuỗi chuẩn công nghiệp chạy đúng 7 bước: (1) `10 03` (Extended Session) → Kiểm tra điều kiện an toàn (tốc độ xe = 0, điện áp bình 12–14V) → `85 02` (tắt ghi mã lỗi DTC) + `28 03` (tạm tắt truyền tin mạng thường cho thoáng bus); (2) `10 02` (nhảy vào Bootloader — Programming Session); (3) **`27 01` (xin Seed ngẫu nhiên) → tính mật mã → `27 02` (gửi Key)** mở khóa bảo mật; (4) `31 01 FF 00` (RoutineControl xóa Flash — hứng gói `7F 31 78` chờ xóa xong!); (5) `34` (RequestDownload báo địa chỉ & kích thước) → lặp nhiều lần `36 <blockSeq> <data...>` (TransferData) → `37` (RequestTransferExit); (6) `31 01 FF 01` (kiểm tra chữ ký CRC32/RSA/ECDSA toàn vùng Flash); (7) **`11 01` (ECU Hard Reset)** khởi động vào bản Firmware mới!'
        ]
      }
    ],
    workedExample: 'Giải mã trực tiếp 1 đoạn log CAN `candump` thật giữa Tester (`0x7E0`) và Engine ECU (`0x7E8`):\n`7E0#03 22 F1 90` → Xin đọc DID `0xF190` (Số khung VIN).\n`7E8#10 14 62 F1 90 56 46 31` → First Frame dài `0x14 = 20 byte`, Positive `0x62` + `F1 90` + 3 ký tự đầu `"VF1"`.\n`7E0#30 00 00` → Flow Control: gửi hết đi, không cần nghỉ!\n`7E8#21 ...` & `7E8#22 ...` → 14 ký tự còn lại của số VIN!',
    realWorldDebug: 'Đang chạy bước `0x36 TransferData` bơm gói thứ 15 thì ECU đột nhiên trả `7F 36 7F` (`ServiceNotSupportedInActiveSession`) và hủy toàn bộ quá trình nạp? Do phiên `Programming Session (0x02)` có bộ đếm hết hạn `S3_Server = 5 giây` — máy test bị trễ quá 5 giây mà quên bắn gói giữ sống **`3E 80` (TesterPresent)** nên ECU tự rớt về `Default Session (0x01)`!',
    refs: ['ISO 14229-1 — Unified Diagnostic Services (UDS) Specification', 'ISO 15765-2 — Diagnostic Communication over CAN (ISO-TP)']
  }
});
