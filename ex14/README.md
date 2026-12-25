# Bài 14: Trang chuyên đề "6 kỳ quan thiên nhiên Việt Nam"

- **Họ và tên:** Nguyễn Thị Hồng Vui
- **Mã sinh viên:** 2551271242
- **Học phần:** CSE122

## Giới thiệu

Trang web giới thiệu 6 kỳ quan thiên nhiên Việt Nam dưới dạng lưới thẻ 3 cột, 2 hàng.

## Chức năng

- Dải tiêu đề nền xanh lá, chữ vàng, căn giữa.
- Đoạn dẫn nhập in nghiêng, có đường kẻ ngăn cách bên dưới.
- 6 thẻ kỳ quan, mỗi thẻ gồm ảnh, tiêu đề đánh số và đoạn mô tả.
- Các thẻ được tạo tự động từ mảng dữ liệu trong `script.js`.

## Cấu trúc thư mục

```
ex14/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Cách chạy

Mở file `index.html` bằng trình duyệt. Không cần cài đặt thêm.

## Kỹ thuật sử dụng

- **Mảng đối tượng**: lưu tên, ảnh và mô tả của từng kỳ quan.
- **`map()` và `join('')`**: đổi mỗi đối tượng thành một thẻ HTML rồi nối thành một chuỗi.
- **CSS Grid `repeat(3, 1fr)`**: chia lưới thành 3 cột bằng nhau.
- **`object-fit: cover`**: ảnh lấp đầy khung cao 150px mà không bị méo.
