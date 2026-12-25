# Bài 25 - CSE.TLU Travel

## Thông tin sinh viên

- Họ và tên: Nguyễn Thị Hòa
- Mã sinh viên: 2551271152
- Lớp: 67ANM1

## Giới thiệu

Trang web giới thiệu một số điểm đến nổi bật tại Việt Nam. Giao diện sử dụng Bootstrap 6 alpha.2, gồm thanh điều hướng dạng drawer và lưới các thẻ điểm đến.

## Kiến thức đã sử dụng trong từng tệp

### `index.html`

- **HTML5 và cấu trúc ngữ nghĩa:** Khai báo `DOCTYPE`, ngôn ngữ trang, mã hóa UTF-8; dùng `header`, `nav`, `main`, `section`, `article` và `footer` để phân chia nội dung theo ý nghĩa.
- **Thiết kế đáp ứng:** Thẻ `viewport` giúp trang hiển thị phù hợp trên thiết bị di động.
- **Bootstrap qua CDN:** Nạp CSS và JavaScript Bootstrap 6 alpha.2 từ jsDelivr, đồng thời nạp `css/style.css` để bổ sung giao diện riêng.
- **Navbar và drawer:** Dùng các lớp Bootstrap cho thanh điều hướng; thuộc tính `data-bs-toggle`, `data-bs-target` và `data-bs-dismiss` kết hợp với `dialog` để mở/đóng menu.
- **Grid và card:** Dùng `container`, `row`, `md:col-4` để bố trí ba điểm đến trên mỗi hàng ở màn hình phù hợp; `card` và các lớp tiện ích để tạo thẻ có ảnh, tiêu đề, mô tả và liên kết.
- **Liên kết và khả năng truy cập:** Liên kết neo tới các phần của trang; dùng `aria-label`, `aria-controls`, `aria-labelledby`, `aria-current` và nội dung `alt` để cung cấp thông tin bổ trợ cho công nghệ hỗ trợ.

### `css/style.css`

- **Biến CSS:** Khai báo `--card-img-height` trong `:root` và dùng `var()` để quản lý chiều cao ảnh tại một nơi.
- **Bộ chọn và thuộc tính ảnh:** `.card-img-top` đặt ảnh rộng theo thẻ, giới hạn chiều cao và dùng `object-fit: cover` để ảnh phủ kín khung mà không bị méo.
- **Hiệu ứng tương tác:** `transition`, `:hover` và `transform` tạo chuyển động nhẹ khi rê chuột lên thẻ.
- **Responsive với media query:** `@media (max-width: 767px)` căn giữa phần giới thiệu trên màn hình nhỏ.

### Thư mục `images/`

Các tệp JPG là tài nguyên hình ảnh cho ba thẻ điểm đến. `index.html` nạp chúng bằng đường dẫn tương đối trong thuộc tính `src`; thuộc tính `alt` mô tả ảnh, còn `width` và `height` khai báo kích thước ảnh trong HTML.

- `images/1-ha-long-bay.jpg`: Ảnh Vịnh Hạ Long.
- `images/3-ban-gioc-waterfall.jpg`: Ảnh Thác Bản Giốc.
- `images/4-fansipan-peak.jpg`: Ảnh đỉnh Fansipan.

## Cách chạy

1. Mở thư mục `ex25` trong VS Code.
2. Mở `index.html` trực tiếp bằng trình duyệt, hoặc dùng tiện ích Live Server trong VS Code.
3. Đảm bảo có kết nối Internet để tải Bootstrap từ jsDelivr CDN.
