# Bài 18: Bài viết "Bông điên điển" và danh sách ẩm thực 2 cột

- **Họ và tên:** Nguyễn Thị Hồng Vui
- **Mã sinh viên:** 2551271242
- **Học phần:** CSE122

## Giới thiệu

Trang trình bày bài viết ẩm thực "Bông điên điển - Món ngon mùa nước nổi", kèm hộp chuyên đề "Hương vị miền Nam". Bài chỉ dùng HTML và CSS.

## Nội dung trang

- Tiêu đề chính 2 dòng màu cam.
- Bài viết 2 cột tỉ lệ 2 : 1, chữ bên trái, ảnh bên phải.
- Chữ cái đầu phóng to ở đoạn văn đầu tiên.
- Hộp "Hương vị miền Nam" gồm 7 đặc sản, chia 2 cột.

## Cấu trúc thư mục

```
ex18/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── Diendien.jpg
```

## Cách chạy

Mở file `index.html` bằng trình duyệt. Không cần cài đặt thêm.

## Kỹ thuật sử dụng

- **`grid-template-columns: 2fr 1fr`**: chia bài báo thành 2 cột.
- **`p:first-of-type::first-letter`**: chỉ phóng to chữ cái đầu của đoạn văn đầu tiên.
- **`columns: 2`**: tự chia danh sách thành 2 cột, 4 món bên trái và 3 món bên phải.
- **`h1 span { display: block }`**: đưa dòng phụ của tiêu đề xuống hàng.
