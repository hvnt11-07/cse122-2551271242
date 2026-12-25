# Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 và SVG Filter

- **Họ và tên:** Nguyễn Thị Hồng Vui
- **Mã sinh viên:** 2551271242
- **Học phần:** CSE122

## Giới thiệu

Trang thử 13 hiệu ứng trên một bức ảnh. Bấm nút nào thì ảnh chuyển sang hiệu ứng đó. Bài chỉ dùng HTML và CSS, không dùng JavaScript.

## Các hiệu ứng

| Nút | Cách làm |
| --- | --- |
| Gray (mặc định) | `grayscale(1)` |
| Xray | `invert(1) grayscale(1)` |
| Invert | `invert(1)` |
| FlipH, FlipV | `scaleX(-1)`, `scaleY(-1)` |
| Glow | `drop-shadow(0 0 14px #ffd700)` |
| Shadow, Bold Shadow, DropShadow | `drop-shadow(...)` mềm, cứng, xa |
| Blur | `blur(3px)` |
| Wave | `url(#song)` và `skewX(6deg)` |
| Mask | `contrast(1.8) brightness(0.85)` |
| Alpha | `opacity(0.4)` |

## Cấu trúc thư mục

```
ex20/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── hoahong.gif
```

## Cách chạy

Mở file `index.html` bằng trình duyệt bản mới (hỗ trợ `:has()`). Không cần cài đặt thêm.

## Kỹ thuật sử dụng

- **Ô radio và `:has(:checked)`**: biết nút nào đang chọn mà không cần JavaScript.
- **Biến CSS**: mọi hiệu ứng dùng chung một dãy `filter`, nên `transition` chuyển mượt.
- **`feTurbulence` và `feDisplacementMap`**: tạo gợn sóng cho hiệu ứng Wave.
- **`background-clip: text`**: chữ vàng ánh kim.
