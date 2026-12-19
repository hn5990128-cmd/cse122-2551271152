# Bài 12: Ứng dụng In lịch tờ theo Ngày, Tháng, Năm
## 1. Thông tin sinh viên
Họ tên : Nguyễn Thị Hòa 
Lớp : 67ANM1 
Mã Sinh Viên : 2551271152
## 2. index.html
### 2.1. Khai báo trang
`<!DOCTYPE html>` khai báo tài liệu sử dụng chuẩn HTML5. Thẻ `<html lang="vi">` là phần tử gốc của trang và cho biết ngôn ngữ chính là tiếng Việt. Thẻ `<meta charset="UTF-8">` giúp hiển thị tiếng Việt có dấu. Thẻ `<meta name="viewport" content="width=device-width, initial-scale=1.0">` giúp giao diện phù hợp với kích thước màn hình. Thẻ `<title>` đặt tiêu đề trên tab trình duyệt. Thẻ `<link rel="stylesheet" href="css/style.css">` kết nối trang HTML với file CSS.
### 2.2. Nội dung lịch
Thẻ `<body>` chứa nội dung hiển thị trên trang. Thẻ `<main class="khung-bai">` bao quanh phần nội dung chính; tên lớp `khung-bai` được dùng trong CSS để định dạng khung ngoài. Thẻ `<div class="to-lich" id="ket-qua">` tạo khu vực tờ lịch. Các thẻ `<div>` bên trong có `id="nam"`, `id="thang"`, `id="ngay"` và `id="thu"` lần lượt hiển thị năm, tháng, ngày và thứ. JavaScript dùng các giá trị `id` này để tìm và cập nhật nội dung.
Thẻ `<p class="chao" id="loi-chao">` hiển thị lời chào. Lớp `chao` dùng để định dạng chữ bằng CSS, còn `id="loi-chao"` cho phép JavaScript thay đổi câu chào theo giờ hiện tại.
### 2.3. Biểu mẫu
Thẻ `<form id="form-lich">` gom các ô nhập và nút thành một biểu mẫu. Thuộc tính `id` giúp JavaScript đăng ký sự kiện gửi form. Thẻ `<div class="nhap-so">` nhóm ba ô nhập để CSS sắp xếp chúng trên cùng một hàng.
Mỗi thẻ `<label>` tạo nhãn cho ô nhập tương ứng. Thuộc tính `for` liên kết nhãn với `id` của ô nhập. Thẻ `<span>` chứa chữ nhãn. Các thẻ `<input>` có `type="number"` để nhập số; `min` và `max` đặt giới hạn; `value` thiết lập giá trị ban đầu. Ngày được giới hạn từ 1 đến 31, tháng từ 1 đến 12 và năm từ 1 đến 9999.
Thẻ `<button type="submit">` tạo nút In lịch. Khi nhấn nút, biểu mẫu phát sinh sự kiện `submit`. Thẻ `<br>` ngắt dòng chữ trên nút. Thẻ `<script src="js/script.js"></script>` nạp file JavaScript để xử lý chức năng trang.
## 3. css/style.css
### 3.1. Thiết lập chung
Trong bộ chọn `body`, `min-height: 100vh` đặt chiều cao tối thiểu bằng chiều cao màn hình, `margin: 0` bỏ lề mặc định, `background` lặp ảnh nền `images/Nen.gif` và `font-family` chọn kiểu chữ chung cho trang.
### 3.2. Khung ngoài và tờ lịch
Bộ chọn `.khung-bai` định dạng phần tử `main`. `width` đặt chiều rộng; `margin: 100px auto 0` tạo khoảng cách phía trên và căn giữa theo chiều ngang; `padding` tạo khoảng trống bên trong; `background` đặt màu nền; `border-radius` bo góc; `text-align: center` căn chữ giữa.
Bộ chọn `.to-lich` định dạng khung lịch bằng chiều rộng, chiều cao, khoảng cách, đường viền và màu nền. Thuộc tính `box-shadow` tạo bóng đổ, `padding-top` tạo khoảng cách phía trên nội dung và `color` đặt màu chữ mặc định.
Các bộ chọn `.nam`, `.thang`, `.ngay` và `.thu` định dạng từng dòng của lịch. Thuộc tính `color` đặt màu, `font-family` chọn kiểu chữ, `font-size` đặt cỡ chữ, `font-weight` in đậm và `height` quy định chiều cao. Riêng `.ngay` dùng `line-height` để căn dòng số ngày trong khu vực đã định.
### 3.3. Lời chào và biểu mẫu
Bộ chọn `.chao` định dạng lời chào với chiều cao, khoảng cách, màu đỏ, cỡ chữ và kiểu chữ nghiêng.
Bộ chọn `#form-lich` chọn biểu mẫu theo `id`. `display: flex` bật cách sắp xếp linh hoạt; `align-items: center` căn giữa theo chiều dọc; `justify-content: center` căn giữa theo chiều ngang. Các thuộc tính còn lại đặt kích thước, đường viền, bo góc và màu nền.
Bộ chọn `.nhap-so` sắp xếp các ô nhập thành hàng bằng Flexbox. `gap` tạo khoảng cách giữa chúng. Bộ chọn `.nhap-so label` xếp nhãn và ô nhập theo cột, đồng thời căn giữa. Bộ chọn `.nhap-so input` đặt kích thước, đường viền, bo góc, màu nền và cách trình bày số trong ô.
Bộ chọn `#form-lich button` định dạng nút In lịch. Các thuộc tính đặt kích thước, khoảng cách, màu nền, màu chữ và bo góc. `cursor: pointer` đổi con trỏ thành hình bàn tay khi trỏ vào nút.
## 4. js/script.js
### 4.1. Chờ trang tải và tìm phần tử
`document.addEventListener("DOMContentLoaded", function () { ... })` yêu cầu JavaScript đợi cấu trúc HTML tải xong rồi mới chạy. Các lệnh `document.getElementById(...)` lấy form và ba ô nhập theo `id`. Từ khóa `const` khai báo biến không gán lại sang giá trị khác.
### 4.2. Hàm hiển thị ngày
Hàm `hienThiNgay(ngay, thang, nam)` nhận ngày, tháng và năm làm tham số. Lệnh Đối tượng `Date` được tạo rồi thiết lập năm, tháng và ngày bằng `setFullYear(nam, thang - 1, ngay)`. Cần trừ một khỏi tháng vì tháng trong JavaScript được đánh số từ 0 đến 11; cách này cũng xử lý chính xác các năm từ 1 đến 99.
`Intl.DateTimeFormat("vi-VN", { weekday: "long" }).format(date)` lấy tên thứ theo định dạng tiếng Việt. Các lệnh `document.getElementById(...).textContent` cập nhật năm, tháng, ngày và thứ lên trang. `textContent` thay đổi phần chữ bên trong phần tử HTML.
### 4.3. Lời chào theo giờ
Hàm `hienThiLoiChao()` lấy giờ hiện tại bằng `new Date().getHours()`. Biến `loiChao` được khai báo bằng `let` vì giá trị có thể thay đổi. Cấu trúc `if` và `else if` chọn lời chào buổi sáng nếu giờ nhỏ hơn 12, buổi chiều nếu giờ nhỏ hơn 18, và buổi tối trong các trường hợp còn lại. Sau đó, `textContent` cập nhật câu chào lên trang.
### 4.4. Hiển thị ban đầu
Sau khi khai báo các hàm, chương trình gọi `hienThiLoiChao()` để hiển thị lời chào. Chương trình cũng gọi `hienThiNgay()` với giá trị ban đầu của ba ô nhập. Hàm `Number()` chuyển nội dung ô nhập từ dạng chuỗi sang dạng số.
### 4.5. Xử lý nút In lịch
`form.addEventListener("submit", function (event) { ... })` đăng ký xử lý khi người dùng gửi biểu mẫu. Lệnh `event.preventDefault()` ngăn trình duyệt tải lại trang. Các biến `ngay`, `thang`, `nam` nhận giá trị người dùng nhập và được chuyển thành số. Một đối tượng `Date` được tạo để kiểm tra ngày.
Điều kiện `if` dùng `Number.isInteger()` để kiểm tra các giá trị là số nguyên. Các phương thức `getFullYear()`, `getMonth()` và `getDate()` lấy năm, tháng và ngày từ đối tượng ngày. Chương trình so sánh các giá trị này với nội dung đã nhập để phát hiện ngày không hợp lệ, ví dụ ngày 31 trong tháng chỉ có 30 ngày. Các ô nhập có thuộc tính `required` để không thể gửi biểu mẫu khi còn trống.
Nếu dữ liệu không hợp lệ, `alert()` hiện thông báo và `return` kết thúc hàm để lịch không bị cập nhật. Nếu dữ liệu hợp lệ, chương trình gọi `hienThiNgay(ngay, thang, nam)` để cập nhật tờ lịch.
## 5. Kiến thức em đã vận dụng
Trong bài này, em sử dụng các thẻ HTML để tạo cấu trúc trang và biểu mẫu, dùng `id` và `class` để liên kết HTML với CSS và JavaScript. Em dùng CSS selector, màu sắc, kích thước, khoảng cách, đường viền và Flexbox để định dạng giao diện. Trong JavaScript, em sử dụng biến, hàm, điều kiện, sự kiện, đối tượng `Date`, `Intl.DateTimeFormat` và kiểm tra dữ liệu nhập.
## 6. Cách chạy bài
Mở file `index.html` bằng trình duyệt. Ảnh nền được lưu trong `images/Nen.gif`; CSS và JavaScript lần lượt nằm trong `css/style.css` và `js/script.js`.
## 7. Ảnh  trang trình duyệt 
![Giao diện trình duyệt](images/assets.png)
## 8. Cách sử dụng 
1.Nhập Ngày , tháng , năm vào form
2.Bấm nút `In lịch`, để lịch cập nhật mà không tải lại trang 
