# Bài 27 - Danh lam thắng cảnh

## Thông tin sinh viên

- Họ và tên: Nguyễn Thị Hòa
- Mã sinh viên: 2551271152
- Lớp: 67ANM1

## Giới thiệu

Trang giới thiệu một số danh lam thắng cảnh Việt Nam bằng các thẻ điểm đến. Mỗi thẻ có nút mở hộp thoại thông tin chi tiết; phía dưới có phần kinh nghiệm và chi phí dạng accordion.

## Cấu trúc và kiến thức sử dụng

### `index.html`

- **HTML5 và cấu trúc ngữ nghĩa:** Khai báo ngôn ngữ, UTF-8, viewport; tổ chức trang với `header`, `main`, `section`, `article` và `footer`.
- **Bootstrap qua CDN:** Nạp CSS và JavaScript Bootstrap 6 alpha.2 từ jsDelivr. Các lớp `container`, `row`, `sm:col-6`, `lg:col-4` tạo lưới đáp ứng; `card` và các lớp tiện ích trình bày nội dung từng điểm đến.
- **Hộp thoại (dialog):** Phần tử `<dialog>` tạo hộp chi tiết. Các nút dùng `data-bs-toggle`, `data-bs-target` và `data-bs-dismiss` để mở và đóng hộp thoại; `aria-labelledby` và nhãn nút hỗ trợ khả năng truy cập.
- **Accordion HTML gốc:** Dùng `<details>` và `<summary>` để tạo các mục có thể mở rộng. Thuộc tính `name` nhóm các mục để chỉ mở một mục trong nhóm tại một thời điểm.
- **Dữ liệu và JavaScript nội tuyến:** `data-title` và `data-info` lưu nội dung riêng của từng nút. Script dạng module lắng nghe sự kiện `show.bs.dialog`, đọc `event.relatedTarget` và `dataset`, rồi cập nhật tiêu đề/nội dung bằng `textContent`.
- **Ảnh và trợ năng:** Ảnh được nạp bằng đường dẫn tương đối, có `alt` mô tả và kích thước khai báo; biểu tượng SVG của accordion được đánh dấu `aria-hidden`.

### `css/style.css`

- **Biến CSS:** `--card-img-height` lưu chiều cao ảnh dùng chung và được lấy ra bằng `var()`.
- **Ảnh trong card:** `.card-img-top` đặt ảnh rộng theo thẻ, chiều cao thống nhất và `object-fit: cover` để ảnh phủ khung mà không bị méo.
- **Trạng thái và hiệu ứng:** Bộ chọn `details[open]` áp dụng khi mục accordion mở; `transform: rotate(180deg)` xoay biểu tượng. `transition` làm chuyển động xoay mượt hơn.
- **Flexbox:** `.accordion-header` dùng `display: flex` để đặt tiêu đề và biểu tượng trên cùng hàng; `flex-shrink: 0` giữ biểu tượng không bị co.

### Thư mục `images/`

Chứa ảnh JPG được hiển thị trong các thẻ điểm đến. Tệp HTML tham chiếu các ảnh này qua thuộc tính `src`.

- `images/2-son-doong-cave.jpg`: Hang Sơn Đoòng.
- `images/5-mekong-delta.jpg`: Đồng bằng sông Cửu Long.
- `images/6-phong-nha-cave.jpg`: Động Phong Nha.

## Cách chạy

1. Mở thư mục `ex27` trong VS Code.
2. Mở `index.html` trực tiếp bằng trình duyệt hoặc chạy bằng tiện ích Live Server.
3. Cần kết nối Internet để tải Bootstrap từ jsDelivr CDN.
4. Nhấn **Chi tiết** trên một thẻ để mở hộp thoại; nhấn nút đóng để đóng lại. Mở các mục accordion để xem kinh nghiệm và chi phí.

> Lưu ý: Footer hiện trong `index.html` đang ghi tên và mã sinh viên khác với thông tin ở README.
