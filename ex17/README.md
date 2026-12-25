# Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript

- **Họ và tên:** Nguyễn Thị Hồng Vui
- **Mã sinh viên:** 2551271242
- **Học phần:** CSE122

## Giới thiệu

Biểu mẫu đăng ký tài khoản, kiểm tra dữ liệu ngay trên trình duyệt và báo kết quả dưới từng ô.

## Quy tắc kiểm tra

| Trường | Điều kiện hợp lệ |
| --- | --- |
| Họ và tên | Không để trống, tối thiểu 2 ký tự |
| Email | Có `@` và tên miền phía sau, ví dụ an.nv@tlu.edu.vn |
| Mật khẩu | Ít nhất 6 ký tự |
| Xác nhận mật khẩu | Không để trống, khớp với mật khẩu |

## Chức năng

- Ô sai: viền đỏ, nền hồng nhạt, chữ đỏ ghi lý do lỗi.
- Ô đúng: viền xanh lá, chữ "✓ Hợp lệ".
- Kiểm tra khi bấm **Đăng ký** và cả khi đang gõ.
- Sửa mật khẩu thì ô xác nhận được kiểm tra lại.
- Hiện "Đăng ký thành công!" khi cả 4 ô hợp lệ. Bài chưa có máy chủ nên dữ liệu không được gửi đi.

## Cấu trúc thư mục

```
ex17/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Cách chạy

Mở file `index.html` bằng trình duyệt. Không cần cài đặt thêm.

## Kỹ thuật sử dụng

- **Biểu thức chính quy**: kiểm tra định dạng email.
- **Sự kiện `input` và `submit`**: kiểm tra khi gõ và khi bấm nút.
- **`classList` và `className`**: đổi màu theo class `ok` hoặc `loi`.
- **`novalidate`**: tắt kiểm tra có sẵn của trình duyệt.
