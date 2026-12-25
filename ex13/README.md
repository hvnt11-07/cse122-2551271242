# Bài 13: Đồng hồ số điện tử thời gian thực

- **Họ và tên:** Nguyễn Thị Hồng Vui
- **Mã sinh viên:** 2551271242
- **Học phần:** CSE122

## Giới thiệu

Trang web hiển thị đồng hồ LED 7 thanh theo giờ của máy tính, định dạng `hh:mm:ss`, kèm lời chào theo buổi.

## Chức năng

- Ghép 6 chữ số và 2 dấu hai chấm từ các ảnh GIF.
- Tự nhảy từng giây ngay khi mở trang, không cần bấm nút.
- Chào theo giờ của máy tính:

| Giờ | Lời chào |
| --- | --- |
| Trước 12h | Chào buổi sáng! |
| Từ 12h đến trước 18h | Chào buổi chiều! |
| Từ 18h trở đi | Chào buổi tối! |

## Cấu trúc thư mục

```
ex13/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 00.gif ... 09.gif
    └── haicham.gif
```

## Cách chạy

Mở file `index.html` bằng trình duyệt. Không cần cài đặt thêm.

## Kỹ thuật sử dụng

- **`Math.floor(n / 10)` và `n % 10`**: tách hàng chục và hàng đơn vị để chọn ảnh tương ứng.
- **`setInterval(capNhat, 1000)`**: gọi lại hàm `capNhat` mỗi giây.
- **`new Date()`**: lấy giờ, phút, giây hiện tại của máy tính.
- **`innerHTML`**: đưa chuỗi HTML gồm 8 thẻ `<img>` vào khung đồng hồ.
- **Flexbox**: xếp các ảnh trên một hàng.
