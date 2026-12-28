# Bài 29 - Bảng kết quả học tập và phân trang

## Thông tin sinh viên

- Họ và tên: Nguyễn Thị Hòa
- Mã sinh viên: 2551271152
- Lớp: 67ANM1

## Giới thiệu

Trang Bài 29 hiển thị bảng kết quả học tập của sinh viên theo học kỳ. Giao diện sử dụng Bootstrap 6, gồm thẻ chứa bảng dữ liệu, trạng thái kết quả bằng badge và thanh phân trang tương tác để chuyển giữa các trang.

## Cấu trúc thư mục

```text
ex29/
├── index.html
├── README.md
└── css/
    └── style.css
```

## Kiến thức sử dụng trong từng file

### `index.html`

- Khai báo tài liệu HTML5 bằng `<!DOCTYPE html>`, ngôn ngữ tiếng Việt, bộ mã UTF-8 và thẻ `viewport` để hiển thị tốt trên thiết bị di động.
- Dùng `main`, `section`, `header`, `nav`, `table` và `footer` để tổ chức nội dung theo cấu trúc ngữ nghĩa.
- Nạp Bootstrap 6 alpha.2 qua jsDelivr CDN và liên kết tệp `css/style.css` để bổ sung giao diện riêng.
- Dùng `container`, `card`, `card-body`, `table-responsive`, `d-flex`, `flex-wrap`, `justify-content-between` và các lớp khoảng cách để tạo bố cục đáp ứng.
- Dùng `table`, `table-striped`, `table-hover` và `align-middle` để trình bày dữ liệu dạng bảng, xen kẽ màu dòng và căn nội dung theo chiều dọc.
- Dùng `thead`, `tbody`, `th`, `td`, `scope="col"` và `<caption class="visually-hidden">` để mô tả cấu trúc bảng và hỗ trợ khả năng truy cập.
- Dùng `badge`, `theme-success` và `theme-warning` để phân biệt trạng thái **Đạt** và **Thi lại**.
- Dùng `pagination`, `page-item`, `page-link`, `active`, `disabled`, `aria-current` và `aria-disabled` để tạo thanh phân trang có trạng thái trực quan và hỗ trợ công nghệ hỗ trợ.
- Dùng JavaScript để xử lý sự kiện `click` trên thanh phân trang, cập nhật trang hiện tại, đánh dấu mục active, vô hiệu nút **Trước** hoặc **Sau** ở hai đầu danh sách.

### `css/style.css`

- Khai báo `--table-container-max: 960px` trong `:root` để quản lý chiều rộng tối đa của vùng chứa bảng tại một nơi.
- `.container` dùng `var()` để giới hạn chiều rộng tối đa của nội dung.
- `.table td, .table th` dùng `white-space: nowrap` để không tự xuống dòng trong các ô bảng.

## Cách chạy

1. Mở thư mục `ex29` trong VS Code.
2. Mở `index.html` trực tiếp bằng trình duyệt hoặc dùng tiện ích Live Server.
3. Đảm bảo có kết nối Internet để tải Bootstrap từ jsDelivr CDN.
4. Nhấn các số trang hoặc nút **Trước**, **Sau** để thay đổi trạng thái phân trang.

> Lưu ý: Nội dung chữ trong footer của `index.html` ghi “Nguyen Minh Anh (2551271116)”, khác với thông tin sinh viên được ghi trong README.
