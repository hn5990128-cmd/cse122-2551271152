# Bài 28: Khám phá điểm đến

## 1. Thông tin sinh viên

- Họ và tên: Nguyễn Minh Anh
- Mã sinh viên: 2551271116

## 2. Giới thiệu

Trang giới thiệu ba điểm đến tại Việt Nam bằng trình chiếu ảnh Carousel và các thẻ Tabs/Pills để chuyển đổi giữa phần giới thiệu, lịch trình và chi phí chuyến đi.

## 3. Cấu trúc thư mục

```text
ex28/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-ha-long-bay.jpg
    ├── 2-son-doong-cave.jpg
    └── 3-ban-gioc-waterfall.jpg
```

## 4. Kiến thức sử dụng trong từng file

### `index.html`

- Khai báo HTML5, ngôn ngữ tiếng Việt, bảng mã UTF-8, viewport và mô tả trang bằng thẻ `meta`.
- Dùng các thẻ `header`, `main`, `section` và `footer` để tổ chức nội dung theo ngữ nghĩa.
- Nạp Bootstrap 6 alpha.2 qua CDN và liên kết CSS riêng tại `css/style.css`.
- Dùng các lớp Bootstrap như `container`, `d-flex`, `text-center`, `nav`, `nav-pills` và các lớp tiện ích về màu sắc, khoảng cách, căn chỉnh để tạo bố cục.
- Tạo Carousel với `carousel`, `carousel-inner` và `carousel-item`. Các thuộc tính `data-bs-target`, `data-bs-slide` và `data-bs-slide-to` liên kết nút điều khiển và chỉ báo với trình chiếu.
- Dùng `nav-pills` và `tab-content` để tạo các tab Giới thiệu, Lịch trình và Chi phí. Các thuộc tính `data-bs-toggle="tab"` và `data-bs-target` kết nối nút tab với nội dung tương ứng.
- Dùng `alt` mô tả ảnh, `aria-label`, `aria-controls`, `aria-selected` và nội dung `.visually-hidden` để bổ sung thông tin hỗ trợ khả năng truy cập.
- Ảnh được lưu cục bộ trong thư mục `images`; Bootstrap JavaScript được nạp từ CDN để hỗ trợ Carousel và Tabs.

### `css/style.css`

- Khai báo các biến CSS `--carousel-max-width` và `--carousel-height` trong `:root` để quản lý chiều rộng tối đa và chiều cao ảnh Carousel.
- Dùng `var()` áp dụng chiều rộng cho `.container` và chiều cao cho ảnh trong `.carousel-item`.
- Dùng `object-fit: cover` để ảnh phủ kín khung mà vẫn giữ tỷ lệ.
- Dùng media query `@media (max-width: 575px)` để giảm chiều cao ảnh trên màn hình nhỏ.

## 5. Hướng dẫn sử dụng

1. Mở thư mục `ex28` trong VS Code.
2. Mở `index.html` bằng trình duyệt hoặc chạy bằng tiện ích Live Server.
3. Đảm bảo có kết nối Internet để tải Bootstrap từ jsDelivr CDN.
4. Dùng nút mũi tên hoặc các chấm chỉ báo để chuyển ảnh điểm đến.
5. Chọn **Giới thiệu**, **Lịch trình** hoặc **Chi phí** để xem nội dung tương ứng.
