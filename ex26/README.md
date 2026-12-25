# Bài 26 - Đăng ký Câu lạc bộ Lập trình Web

## Thông tin sinh viên

- Họ và tên: Nguyễn Thị Hòa
- Mã sinh viên: 2551271152
- Lớp: 67ANM1

## Giới thiệu

Trang đăng ký tham gia Câu lạc bộ Lập trình Web. Người dùng nhập thông tin cá nhân, chọn lớp và kỹ năng yêu thích, sau đó gửi form để xem thông báo kết quả.

## Cấu trúc và kiến thức sử dụng

### `index.html`

- **HTML5 và cấu trúc ngữ nghĩa:** Dùng `header`, `main`, `article` và `footer` để tổ chức nội dung; khai báo ngôn ngữ tiếng Việt, UTF-8 và `viewport`.
- **Biểu mẫu HTML:** Sử dụng `form`, `label`, `input`, `select`, `textarea` và `button` để thu thập thông tin. Các kiểu `email`, `radio`, `checkbox` cùng `required` hỗ trợ nhập liệu và kiểm tra hợp lệ; thuộc tính `for` liên kết nhãn với trường nhập, còn `name` và `value` xác định nhóm và giá trị lựa chọn.
- **Bootstrap qua CDN:** Nạp Bootstrap 6 alpha.2 từ jsDelivr. Các lớp như `container`, `row`, `md:col-6`, `card` và tiện ích khoảng cách tạo bố cục đáp ứng; lớp giao diện và trạng thái hợp lệ được kết hợp với các thành phần form.
- **Khả năng truy cập:** Vùng thông báo dùng `role="alert"` và `aria-live="polite"` để hỗ trợ thông báo kết quả cho công nghệ hỗ trợ.
- **Tách mã và tải script:** Liên kết CSS riêng và tải `js/script.js` với `defer` để chạy sau khi HTML được phân tích.

### `css/style.css`

- **Biến CSS:** `--club-card-max` khai báo chiều rộng tối đa dùng chung; `var()` áp dụng giá trị đó cho thẻ đăng ký.
- **Bộ chọn theo lớp:** `.club-card` và `.club-card .card-body` tùy chỉnh riêng thẻ và phần thân thẻ mà không thay đổi toàn bộ thành phần Bootstrap.
- **Media query:** Quy tắc `@media (max-width: 575px)` giảm padding trên màn hình nhỏ để form dễ sử dụng hơn.

### `js/script.js`

- **Phạm vi biến:** Hàm IIFE gom mã và tránh tạo biến toàn cục.
- **DOM và sự kiện:** `getElementById`, `addEventListener` và `querySelector` lấy form, vùng thông báo và kỹ năng được chọn; xử lý hai sự kiện `submit` và `reset`.
- **Kiểm tra dữ liệu form:** `preventDefault()` ngăn tải lại trang; `checkValidity()` và `reportValidity()` dùng kiểm tra hợp lệ có sẵn của trình duyệt.
- **Đọc và hiển thị kết quả:** `trim()` loại bỏ khoảng trắng thừa; template literal ghép dữ liệu thành thông báo. `textContent` đưa nội dung vào trang dưới dạng văn bản, còn `classList` ẩn/hiện vùng kết quả.
- **Trạng thái đặt lại:** Khi form được reset, nội dung thông báo bị xóa và vùng kết quả được ẩn.

## Cách chạy

1. Mở thư mục `ex26` trong VS Code.
2. Mở `index.html` trực tiếp bằng trình duyệt hoặc chạy bằng tiện ích Live Server.
3. Cần kết nối Internet để tải Bootstrap từ jsDelivr CDN.
4. Nhập họ tên, mã sinh viên và email; chọn lớp, kỹ năng; sau đó nhấn **Đăng ký ngay** để xem kết quả. Nhấn **Nhập lại** để xóa form và thông báo.

> Lưu ý: Footer hiện trong `index.html` đang ghi tên và mã sinh viên khác với thông tin ở README.
