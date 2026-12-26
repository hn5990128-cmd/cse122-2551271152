# Bài 10: Biểu mẫu liên hệ

## 1. Thông tin sinh viên

- Họ và tên: Nguyễn Thị Hòa
- Mã sinh viên: 2551271152
- Lớp: 67ANM1

## 2. Giới thiệu

Trang web minh họa biểu mẫu liên hệ, gồm các trường nhập họ tên, email, số điện thoại, chủ đề, nội dung và lựa chọn nhận email phản hồi. Giao diện được trình bày trong một thẻ có tiêu đề, phần nhập liệu và các nút gửi, nhập lại.

## 3. Cấu trúc thư mục

```text
ex10/
├── index.html
├── README.md
└── css/
    └── style.css
```

## 4. Kiến thức sử dụng trong từng file

### `index.html`

- Khai báo HTML5, ngôn ngữ tiếng Việt, mã hóa UTF-8 và `viewport` để hỗ trợ hiển thị trên thiết bị di động.
- Dùng `article`, `header` và `form` để tổ chức phần nội dung và biểu mẫu.
- Sử dụng các thẻ `label`, `input`, `select`, `option`, `textarea` và `button` để tạo các trường nhập liệu, danh sách lựa chọn và nút thao tác.
- Thuộc tính `for` của `label` liên kết với `id` tương ứng của trường nhập. Các thuộc tính `name` và `value` định danh trường và lựa chọn trong biểu mẫu.
- Các thuộc tính `required` và `type="email"` bật kiểm tra dữ liệu cơ bản của trình duyệt. `type="reset"` đặt lại các trường theo giá trị ban đầu.
- Liên kết file giao diện bằng `<link rel="stylesheet" href="css/style.css">`.

### `css/style.css`

- Bộ chọn `*` đặt `box-sizing: border-box` và bỏ khoảng cách mặc định của các phần tử.
- `body` thiết lập phông chữ, màu nền, màu chữ, khoảng cách dòng và khoảng đệm trang.
- `article.the-form` tạo thẻ biểu mẫu có chiều rộng tối đa, nền trắng, bo góc, cắt phần tràn và bóng đổ.
- Các bộ chọn `header`, `header h1` và `header p` định dạng phần tiêu đề.
- `.noi-dung-form` tạo khoảng đệm cho phần thân biểu mẫu.
- `.dong-2-cot` dùng CSS Grid để xếp các nhóm nhập thành hai cột trên màn hình rộng.
- `.nhom-input` dùng Flexbox theo chiều dọc để đặt nhãn phía trên trường nhập. Các bộ chọn input, select và textarea dùng chung kiểu viền, khoảng đệm và màu sắc; trạng thái `:focus` đổi màu viền.
- `.hang-checkbox` và `.hang-nut` dùng Flexbox để căn chỉnh checkbox và các nút. `.btn-gui`, `.btn-nhap-lai` tạo kiểu riêng cho từng nút; `:hover` làm nút mờ nhẹ khi rê chuột.
- Media query `@media (max-width: 600px)` giảm khoảng đệm và chuyển `.dong-2-cot` thành một cột để biểu mẫu phù hợp với màn hình nhỏ.

## 5. Hướng dẫn sử dụng

1. Mở thư mục `ex10` trong VS Code.
2. Mở `index.html` bằng trình duyệt hoặc chạy bằng tiện ích Live Server.
3. Nhập họ tên, email, số điện thoại (không bắt buộc), chọn chủ đề, nhập nội dung và chọn tùy chọn nhận email.
4. Nhấn **Gửi liên hệ** để trình duyệt kiểm tra các trường bắt buộc; nhấn **Nhập lại** để khôi phục biểu mẫu về giá trị ban đầu.

> Lưu ý: Bài tập hiện chỉ minh họa giao diện HTML/CSS, chưa kết nối máy chủ để lưu hoặc gửi thông tin liên hệ.
