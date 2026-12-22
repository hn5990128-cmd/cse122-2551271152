# Bài 13: Đồng hồ số điện tử thời gian thực

## 1. Thông tin sinh viên

Họ tên: Nguyễn Thị Hòa  
Lớp: 67ANM1  
Mã sinh viên: 2551271152

## 2. Cấu trúc thư mục

```text
ex13/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 00.gif ... 09.gif
    └── haicham.gif
```

## 3. index.html

Trang HTML khai báo ngôn ngữ tiếng Việt, bảng mã UTF-8 và viewport để hiển thị phù hợp trên thiết bị di động. Thẻ `<link rel="stylesheet" href="css/style.css">` nạp CSS.

Phần tử `<main class="khung-dong-ho">` chứa giao diện chính. Bên trong, `.dong-ho` là khung đồng hồ nền đen gồm sáu ảnh chữ số và hai ảnh dấu hai chấm. Các ảnh chữ số có `id` riêng để JavaScript cập nhật giờ, phút và giây. Phần tử `#loi-chao` hiển thị lời chào theo giờ hiện tại. Cuối trang nạp chương trình bằng `<script src="js/script.js"></script>`.

## 4. css/style.css

CSS đặt nền xám nhạt cho trang, giới hạn chiều rộng giao diện và căn giữa nội dung. Bộ chọn `.dong-ho` tạo khung đen bo tròn, đồng thời dùng Flexbox để xếp tám ảnh theo hàng. Các ảnh được phóng lớn bằng `width` và giữ tỷ lệ gốc; `image-rendering: pixelated` giúp ảnh GIF dạng điểm ảnh rõ hơn khi phóng.

Bộ chọn `.loi-chao` tạo vùng nền trắng, chữ đỏ cỡ lớn và kiểu chữ serif. Quy tắc `@media` thu nhỏ các khung và khoảng cách trên màn hình hẹp.

## 5. js/script.js

Chương trình đợi HTML tải xong bằng sự kiện `DOMContentLoaded`. Hàm `capNhatDongHo()` lấy giờ hiện tại từ đối tượng `Date`, sau đó gọi `capNhatHangSo()` cho giờ, phút và giây.

Hàm `capNhatHangSo(tenHang, giaTri)` tách chữ số hàng chục bằng `Math.floor(giaTri / 10)` và hàng đơn vị bằng phép chia lấy dư `% 10`. `String(...).padStart(2, "0")` tạo đúng tên ảnh từ `00.gif` đến `09.gif`, rồi cập nhật thuộc tính `src` của từng ảnh.

Lời chào được chọn theo giờ hệ thống: trước 12 giờ là “Chào buổi sáng”, trước 18 giờ là “Chào buổi chiều”, các giờ còn lại là “Chào buổi tối”. Chương trình gọi hàm cập nhật ngay khi trang tải, sau đó dùng `setInterval(capNhatDongHo, 1000)` để làm mới đồng hồ mỗi giây.

## 6. Cách chạy bài

Mở `index.html` bằng trình duyệt. Không cần nhập dữ liệu; đồng hồ hiển thị theo giờ hệ thống của thiết bị. Các ảnh số và ảnh dấu hai chấm được nạp tương đối từ thư mục `images/`.

## 7. Kiến thức đã vận dụng

Bài tập vận dụng cấu trúc HTML, CSS Flexbox và media query, truy xuất phần tử DOM, đối tượng `Date`, phép chia lấy phần nguyên và phần dư, chuyển đổi định dạng chuỗi, cập nhật ảnh và nội dung trang, cùng `setInterval` để thực hiện cập nhật định kỳ.
