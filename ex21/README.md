# Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas

- **Họ và tên:** Nguyễn Thị Hồng Vui
- **Mã sinh viên:** 2551271242
- **Học phần:** CSE122

## Giới thiệu

Trang cổng thông tin chia thành 4 vùng: banner, menu dọc, nội dung chính và quảng cáo. Bố cục dùng CSS Grid thay cho thẻ `<frameset>` đã lỗi thời.

## Các vùng

| Vùng | Thẻ | `grid-area` | Độ rộng |
| --- | --- | --- | --- |
| Banner | `<header class="banner">` | `banner` | suốt 3 cột |
| Menu dọc | `<nav class="menu-doc">` | `menu` | 200px |
| Nội dung chính | `<main>` | `main` | 1fr (phần còn lại) |
| Quảng cáo | `<aside class="quang-cao">` | `qc` | 160px |

Màn hình từ 768px trở xuống: 4 vùng xếp thành 1 cột.

## Cấu trúc thư mục

```
ex21/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── LogoTT.gif
    ├── Nen_banner.jpg
    ├── Qcao01.gif
    └── Qcao02.gif
```

## Cách chạy

Mở file `index.html` bằng trình duyệt. Thu hẹp cửa sổ để xem bố cục 1 cột.

## Kỹ thuật sử dụng

- **`grid-template-areas`**: vẽ bản đồ vị trí các vùng bằng tên.
- **`display: flex`**: xếp logo cạnh tiêu đề, menu con nằm ngang, quảng cáo nằm dọc.
- **`linear-gradient`**: nền chuyển sắc đỏ của menu.
- **`@media`**: đổi bản đồ vùng khi xem trên điện thoại.
