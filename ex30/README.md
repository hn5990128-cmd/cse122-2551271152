# Bài 30 - Bảng điều khiển quản trị

## Thông tin sinh viên

- Họ và tên: Nguyễn Thị Hòa
- Mã sinh viên: 2551271152
- Lớp: 67ANM1

## Giới thiệu

Trang Bài 30 mô phỏng một bảng điều khiển quản trị cho học phần Web. Giao diện gồm thanh menu bên trái, các thẻ thống kê sinh viên, thanh tiến độ, danh sách tiến độ theo chương và phần chân trang.

## Cấu trúc thư mục

```text
ex30/
├── index.html
├── README.md
└── css/
    └── style.css
```

## Kiến thức sử dụng trong từng file

### `index.html`

- Khai báo tài liệu HTML5 bằng `<!DOCTYPE html>`, ngôn ngữ tiếng Việt, bộ mã UTF-8 và thẻ `viewport` để hỗ trợ thiết bị di động.
- Dùng `aside`, `nav`, `main`, `section`, `article`, `header` và `footer` để tổ chức trang theo cấu trúc ngữ nghĩa.
- Nạp Bootstrap 6 alpha.2 qua jsDelivr CDN; liên kết Bootstrap CSS, JavaScript và tệp `css/style.css` riêng của bài.
- Dùng các lớp bố cục như `container-fluid`, `row`, `md:col-3`, `min-vh-100`, `d-flex` và `flex-wrap` để tạo lưới điều khiển.
- Dùng `sidebar` và các lớp menu của Bootstrap để tạo thanh điều hướng quản trị; liên kết `Tổng quan`, `Sinh viên`, `Bài tập` và `Báo cáo` dẫn tới các vùng tương ứng trong trang.
- Dùng `card`, `card-header`, `card-body`, `list-group`, `badge`, `progress`, `progress-bar` và các lớp màu để hiển thị số liệu và tiến độ.
- Dùng `aria-label`, `aria-current`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax` và `role="progressbar"` để cung cấp thông tin cho công nghệ hỗ trợ.

### `css/style.css`

- Khai báo `--sidebar-width: 230px` trong `:root` để quản lý bề rộng thanh điều hướng tại một nơi.
- `.sidebar` áp dụng bề rộng và `flex-shrink: 0` để thanh menu không bị co lại trong bố cục.
- `.progress` đặt chiều cao thanh tiến độ bằng biến CSS `--bs-progress-height`.
- Media query `@media (max-width: 767px)` chuyển bố cục sang cột, cho thanh menu chiếm toàn bộ chiều rộng và xếp các mục điều hướng thành hàng.

## Cách chạy

1. Mở thư mục `ex30` trong VS Code.
2. Mở `index.html` trực tiếp bằng trình duyệt hoặc dùng tiện ích Live Server.
3. Đảm bảo có kết nối Internet để tải Bootstrap CSS và JavaScript từ jsDelivr CDN.
4. Thu nhỏ cửa sổ trình duyệt để kiểm tra bố cục đáp ứng; thanh menu sẽ chuyển sang dạng hàng ở màn hình nhỏ.

