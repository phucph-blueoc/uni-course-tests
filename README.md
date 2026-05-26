# Dự án Kiểm thử Tự động Giao diện (Playwright Auto-Test Project)

Dự án này là bộ mã nguồn kiểm thử tự động UI được phát triển bằng **Playwright** và **TypeScript** dành cho môn học kiểm thử phần mềm ở trường Đại học. Dự án kế thừa cấu trúc thiết kế từ hệ thống kiểm thử `thm-web-tests`.

## Các Ca Kiểm Thử (Test Cases)
Dự án bao gồm 5 kịch bản kiểm thử cốt lõi:
1. **Đăng nhập**: Kiểm tra luồng đăng nhập thành công vào hệ thống.
2. **Tạo khóa học & bài học**: Tự động tạo một khóa học mới và thêm bài học tương ứng vào khóa học.
3. **Assign bài học cho học sinh**: Giao bài học đã tạo cho một học sinh cụ thể và xác nhận trạng thái.
4. **Highlight bài học**: Giả lập hành động bôi đen và tô sáng (highlight) một đoạn văn bản trong bài giảng.
5. **AI hỗ trợ học bài**: Tương tác với tính năng AI trợ giúp học tập qua thanh điều hướng bên, đặt câu hỏi và nhận phản hồi tự động.

## Cấu trúc Thư mục (Directory Structure)
```text
uni-course-tests/
├── page-objects/             # Chứa các lớp đối tượng trang (Page Object Model)
│   ├── login.page.ts         # Đối tượng trang Đăng nhập
│   ├── course.page.ts        # Đối tượng trang Khóa học
│   └── lesson.page.ts        # Đối tượng trang Bài học (Assign, Highlight, AI)
├── tests/                    # Thư mục chứa mã nguồn các ca kiểm thử
│   └── course-flow.spec.ts   # Kịch bản kiểm thử luồng quản lý khóa học chính
├── .env                      # File cấu hình biến môi trường (URL, Tài khoản)
├── .env.example              # File mẫu cấu hình biến môi trường
├── playwright.config.ts      # File cấu hình Playwright chính
├── tsconfig.json             # File cấu hình TypeScript compiler
└── package.json              # Khai báo các thư viện phụ thuộc và scripts chạy test
```

## Hướng dẫn Cài đặt & Chạy kiểm thử (Setup & Run Instructions)

### 1. Cài đặt các thư viện phụ thuộc (Prerequisites)
Bạn cần cài đặt Node.js trên máy tính của mình. Sau đó chạy lệnh sau ở thư mục dự án để tải toàn bộ thư viện:
```bash
yarn install
```
Hoặc dùng `npm`:
```bash
npm install
```

### 2. Cài đặt các trình duyệt Playwright
Chạy lệnh sau để tải các nhân trình duyệt cần thiết cho Playwright:
```bash
npx playwright install
```

### 3. Cấu hình biến môi trường (Environment Config)
Sao chép file `.env.example` thành file `.env` và cập nhật thông tin tài khoản:
```bash
cp .env.example .env
```
Mở file `.env` chỉnh sửa:
```env
BASE_URL=https://staging.dev.tophat.com
PROF_USERNAME=tên_đăng_nhập_giáo_viên
PROF_PASSWORD=mật_khẩu_giáo_viên
```

### 4. Chạy kiểm thử (Running Tests)
* Chạy toàn bộ các ca kiểm thử ở chế độ ẩn danh (headless):
  ```bash
  yarn test
  ```
* Chạy kiểm thử hiển thị giao diện trình duyệt trực quan (headed):
  ```bash
  yarn test:headed
  ```
* Xem báo cáo kết quả kiểm thử dưới dạng giao diện trực quan HTML:
  ```bash
  npx playwright show-report
  ```
