# Bài 19: Trang địa danh "Mũi Né – Huyền bí và quyến rũ"

- **Họ và tên:** Nguyễn Thị Hồng Vui
- **Mã sinh viên:** 2551271242
- **Học phần:** CSE122

## Giới thiệu

Trang giới thiệu đồi cát Mũi Né, bố cục 2 cột: ảnh bên trái, chữ bên phải. Bài chỉ dùng HTML và CSS.

## Nội dung trang

- Ảnh đồi cát bo góc, có bóng đổ.
- Tiêu đề màu vàng đồng, có hai lớp bóng.
- Khung nội dung viền nét đứt màu cam, gồm 2 đoạn văn.
- Hai địa danh Phan Thiết (lần đầu) và Hòn Rơm in đậm màu đỏ.

## Cấu trúc thư mục

```
ex19/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── muine.jpg
```

## Cách chạy

Mở file `index.html` bằng trình duyệt. Không cần cài đặt thêm.

## Kỹ thuật sử dụng

- **`grid-template-columns: 300px 1fr`**: cột ảnh cố định 300px, cột chữ chiếm phần còn lại.
- **`text-shadow`**: hai lớp bóng cho tiêu đề, cách nhau bằng dấu phẩy.
- **`box-shadow`**: bóng đổ cho ảnh.
- **`border: 2px dashed`**: viền nét đứt.
- **`<span class="nhan-do">`**: tô nổi bật từ khóa trong đoạn văn.
