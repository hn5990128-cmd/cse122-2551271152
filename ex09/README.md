# Bài 09: Hồ sơ cá nhân (CV)

## 1. Thông tin sinh viên

- Họ và tên: Nguyễn Thị Hòa
- Mã sinh viên: 2551271152
- Lớp: 67ANM1

## 2. Giới thiệu trang web 

Trang web tạo mẫu hồ sơ cá nhân dạng CV cho sinh viên ngành Công nghệ thông tin. Giao diện chia thành hai cột: cột trái hiển thị tên, ảnh đại diện chữ cái, nghề nghiệp mong muốn và thông tin liên hệ; cột phải hiển thị giới thiệu, kỹ năng, học vấn và liên kết.

## 3. Cấu trúc thư mục

```text
ex09/
├── index.html
├── README.md
└── css/
    └── style.css
```

## 4. index.html

- Khai báo `<!DOCTYPE html>` và thẻ `<html lang="vi">` để sử dụng chuẩn HTML5 và ngôn ngữ tiếng Việt.
- Thẻ `<meta charset="UTF-8">` hỗ trợ hiển thị tiếng Việt có dấu; thẻ `viewport` giúp trang tương thích với thiết bị di động.
- Liên kết `<link rel="stylesheet" href="css/style.css">` nạp file CSS của trang.
- Phần tử `<article class="the-cv">` là khung CV chính.
- Thẻ `<aside class="cot-trai">` chứa khu vực thông tin cá nhân, avatar `NA`, tên, chức danh và danh sách liên hệ.
- Thẻ `<section class="cot-phai">` chứa các mục giới thiệu, kỹ năng, học vấn và liên kết.
- Các thẻ `<span class="chip">` tạo nhãn kỹ năng.

## 5. css/style.css

- `*` đặt `box-sizing: border-box`, đồng thời bỏ `margin` và `padding` mặc định của phần tử.
- `body` thiết lập phông chữ Arial, màu nền xám nhạt, màu chữ, cỡ chữ, khoảng cách dòng và khoảng đệm cho trang.
- `.the-cv` tạo khung CV rộng tối đa 860px, nền trắng, bo góc, bóng đổ và bố cục hai cột bằng CSS Grid.
- `.cot-trai` dùng nền gradient xanh dương, màu chữ trắng, bố cục Flexbox theo cột và căn nội dung ở giữa.
- `.avatar` tạo vòng tròn 110px với nền trắng, chữ xanh và kích thước chữ 36px.
- `.thong-tin-chinh`, `.danh-sach-lien-he` định dạng tên, chức danh và danh sách thông tin liên hệ.
- `.cot-phai` tạo nền trắng và khoảng đệm cho phần nội dung chính.
- `.muc-cv` tạo khoảng cách giữa từng mục CV; `.cot-phai h3` định dạng tiêu đề mục với màu xanh, đường kẻ dưới và khoảng cách.
- `.danh-sach-ky-nang` dùng Flexbox và cho phép các nhãn kỹ năng tự xuống dòng.
- `.chip` tạo nhãn kỹ năng có nền xanh nhạt, chữ xanh đậm và hình dạng bo tròn.
- `.lien-ket-ngoai a` định dạng liên kết màu xanh và gạch chân; trạng thái `:hover` đổi sang màu xanh đậm.
- Quy tắc `@media (max-width: 600px)` điều chỉnh `.banner` và các thẻ `<img>` cho màn hình nhỏ.

## 6. Kiến thức đã sử dụng

- HTML5 và các thẻ ngữ nghĩa `<article>`, `<aside>`, `<section>`.
- Liên kết file CSS bằng `<link>`.
- Các bộ chọn class và phần tử trong CSS.
- Màu nền, gradient, bo góc, bóng đổ, khoảng cách và kiểu chữ.
- CSS Grid và Flexbox để bố trí trang.
- Danh sách, thẻ kỹ năng và liên kết.
- `@media` để hỗ trợ giao diện đáp ứng cơ bản.

## 7. Cách chạy

Mở file `index.html` bằng trình duyệt hoặc sử dụng tiện ích Live Server trong VS Code.
