# Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

- **Họ và tên:** Nguyễn Thị Hồng Vui
- **Mã sinh viên:** 2551271242
- **Học phần:** CSE122

## Giới thiệu

Trang hiển thị 6 ảnh danh thắng Việt Nam trên lưới 3 cột. Rê chuột vào ô nào thì ảnh trong ô đó phóng to 1.12 lần.

## Cấu trúc thư mục

```
ex23/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Cách chạy

Mở file `index.html` bằng trình duyệt, rồi rê chuột lên các ảnh.

## Kỹ thuật sử dụng

- **`grid-template-columns: repeat(3, 1fr)`**: chia lưới 3 cột bằng nhau.
- **`overflow: hidden`**: giữ ảnh trong khung bo góc khi phóng to.
- **`transform: scale(1.12)` và `transition`**: phóng to ảnh mượt trong 0,4 giây.
- **`position: absolute` và `linear-gradient`**: lớp phủ tên địa danh ở đáy ảnh.
- **`object-fit: cover`**: ảnh lấp đầy khung mà không bị méo.
