# Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables và JavaScript

- **Họ và tên:** Nguyễn Thị Hồng Vui
- **Mã sinh viên:** 2551271242
- **Học phần:** CSE122

## Giới thiệu

Trang có một nút gạt để đổi giữa chế độ Sáng và chế độ Tối. Lúc mở trang là chế độ Tối, giống ảnh mẫu của đề.

## Bảng màu

| Biến | Dùng cho | Sáng | Tối |
| --- | --- | --- | --- |
| `--nen` | nền trang | `#ffffff` | `#0f172a` |
| `--chu` | chữ | `#0f172a` | `#e2e8f0` |
| `--the` | nền thẻ | `#f1f5f9` | `#1e293b` |
| `--vien` | viền thẻ | `#e2e8f0` | `#334155` |
| `--nhan` | tiêu đề thẻ, nút gạt | `#2563eb` | `#60a5fa` |

## Cấu trúc thư mục

```
ex22/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Cách chạy

Mở file `index.html` bằng trình duyệt, rồi bấm nút gạt ở góc trên bên phải.

## Kỹ thuật sử dụng

- **Biến CSS**: khai báo màu ở `:root`, ghi đè ở `body.toi`.
- **`classList.toggle`**: thêm hoặc bỏ class `toi` trên `<body>`.
- **`::after` và `translateX`**: chấm tròn trượt trong nút gạt.
- **`transition`**: màu chuyển dần trong 0,3 giây.
