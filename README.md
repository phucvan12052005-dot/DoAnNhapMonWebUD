# TNAT — Cửa hàng điện tử

Website bán hàng điện tử với giao diện tiếng Việt. Dự án kết hợp HTML, CSS và JavaScript ở phía trình duyệt với PHP, MySQL ở phía máy chủ cho các chức năng tài khoản.

## Công nghệ

| Phần | Công nghệ / thư viện | Vai trò |
| ---  | ---                  | ---     |
| Giao diện | HTML5 | Cấu trúc các trang và nội dung sản phẩm |
| Giao diện | CSS3  | Bố cục responsive, màu sắc và hiệu ứng  |
| Tương tác | JavaScript thuần (Vanilla JS) | Danh sách sản phẩm, tìm kiếm, bộ lọc, giỏ hàng, trang chi tiết và tương tác bản đồ |
| Máy chủ | PHP | API đăng ký, đăng nhập, đăng xuất và thông tin tài khoản |
| Cơ sở dữ liệu | MySQL, truy cập bằng PDO | Lưu tài khoản người dùng |
| Lưu phiên phía trình duyệt | `localStorage` | Lưu giỏ hàng trên thiết bị của người dùng |
| Tài nguyên ngoài | Google Fonts, Font Awesome 6.5.0 | Phông Be Vietnam Pro và biểu tượng giao diện |

Dự án không dùng framework JavaScript, trình đóng gói (bundler) hay trình quản lý gói. Các sản phẩm và thông tin hiển thị trên cửa hàng hiện được khai báo trong JavaScript; cơ sở dữ liệu hiện dùng cho tài khoản.

## Công cụ phát triển và chạy dự án

- Trình soạn thảo mã nguồn Visual Studio Code.
- Trình duyệt hiện đại; DevTools của trình duyệt có thể dùng để xem lỗi JavaScript, CSS và yêu cầu mạng.
- Máy chủ web hỗ trợ PHP và MySQL, chẳng hạn XAMPP hoặc WAMP (Apache, PHP, MySQL).

## Chức năng chính

- Hiển thị, lọc và tìm kiếm sản phẩm; gợi ý tìm kiếm khi nhập.
- Trang chi tiết sản phẩm với giá, ảnh, thông tin và thông số kỹ thuật.
- Giỏ hàng lưu trên trình duyệt.
- Đăng ký, đăng nhập, đăng xuất và trang tài khoản.
- Danh sách cửa hàng với bản đồ nhúng.

## Cấu trúc thư mục

```text
.
├── index.html                 # Trang chủ và danh sách sản phẩm
├── detail.html                # Trang chi tiết sản phẩm
├── cart.html                  # Giỏ hàng và đặt hàng
├── account.html               # Thông tin tài khoản
├── login-form.html            # Đăng nhập
├── register-form.html         # Đăng ký
├── location.html              # Địa điểm cửa hàng
├── api/
│   ├── auth.php               # API xác thực và phiên đăng nhập
│   ├── db.php                 # Kết nối MySQL qua PDO
│   └── database.sql           # Tạo cơ sở dữ liệu và bảng users
└── assets/
    ├── css/                   # CSS dùng chung và CSS trang xác thực
    ├── images/                # Ảnh sản phẩm
    └── js/                    # JavaScript giao diện và chức năng
```

## Cài đặt và chạy trên máy cá nhân

1. Cài XAMPP hoặc WAMP, bật Apache và MySQL.
2. Đặt thư mục `DoAnNhapMonWebUD` vào thư mục web root của máy chủ, ví dụ `htdocs` với XAMPP.
3. Mở phpMyAdmin hoặc MySQL client, chạy nội dung `api/database.sql` để tạo cơ sở dữ liệu `tnat_store` và bảng `users`.
4. Kiểm tra thông tin kết nối trong `api/db.php` (`$dbHost`, `$dbName`, `$dbUser`, `$dbPassword`) và sửa cho khớp với cấu hình MySQL trên máy.
5. Mở website qua máy chủ, ví dụ `http://localhost/DoAnNhapMonWebUD/`. Không mở trực tiếp tệp HTML bằng `file://` vì các chức năng PHP cần máy chủ.

## Ghi chú

- API tài khoản dùng PHP session; API được gọi tại `api/auth.php`.
- Giỏ hàng lưu trong `localStorage` của trình duyệt nên dữ liệu giỏ hàng không tự đồng bộ giữa các thiết bị.
- Danh sách sản phẩm, giá hiển thị và một số dữ liệu đánh giá là dữ liệu mẫu phía giao diện, chưa được đọc từ MySQL.
- Google Fonts và Font Awesome được tải từ CDN, vì vậy các tài nguyên này cần kết nối Internet để hiển thị đầy đủ.
