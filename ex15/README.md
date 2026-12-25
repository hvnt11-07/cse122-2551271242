# Bài 15: Ứng dụng Máy tính bỏ túi

- **Họ và tên:** Nguyễn Thị Hồng Vui
- **Mã sinh viên:** 2551271242
- **Học phần:** CSE122

## Giới thiệu

Trang web mô phỏng máy tính bỏ túi, tính được biểu thức nhiều phép tính và có dấu ngoặc.

## Chức năng

- Màn hình 2 dòng: dòng trên là biểu thức, dòng dưới là kết quả.
- Cộng, trừ, nhân, chia, phần trăm, số thập phân, số âm và dấu ngoặc.
- Tính đúng thứ tự: trong ngoặc trước, rồi nhân chia, rồi cộng trừ.
- Nút `( )` tự chọn mở hoặc đóng ngoặc.
- Nút `C` xóa màn hình, nút `=` tính kết quả.
- Bấm được bằng chuột và bằng bàn phím (`Enter` là `=`, `Esc` là `C`).
- Hiện "Lỗi" khi chia cho 0 hoặc biểu thức chưa đủ.

## Cấu trúc thư mục

```
ex15/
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

- **CSS Grid `repeat(4, 1fr)`** và **`grid-column: span 2`**: bàn phím 4 cột, nút 0 chiếm 2 ô.
- **`addEventListener`**: nghe sự kiện `click` ở khung bàn phím và `keydown` của bàn phím.
- **Ba hàm `congTru`, `nhanChia`, `giaTri`**: tính biểu thức theo đúng thứ tự ưu tiên mà không dùng `eval`.

## Kết quả kiểm thử

| Biểu thức | Kết quả |
| --- | --- |
| 12 + 8 × 3 | 36 |
| (12 + 8) × 3 | 60 |
| 0.1 + 0.2 | 0.3 |
| 8 ÷ 50% | 16 |
| 5 ÷ 0 | Lỗi |
