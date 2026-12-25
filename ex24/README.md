# Bài 24: Bảng giá dịch vụ 3 gói (Pricing Table)

- **Họ và tên:** Nguyễn Thị Hồng Vui
- **Mã sinh viên:** 2551271242
- **Học phần:** CSE122

## Giới thiệu

Trang hiển thị bảng giá khoá học gồm 3 gói. Gói Pro ở giữa được làm nổi bật. Bài chỉ dùng HTML và CSS thuần, không nạp Bootstrap.

## Các gói

| Gói | Nhãn | Giá | Nút |
| --- | --- | --- | --- |
| Starter | CƠ BẢN | 0 đ | Bắt đầu |
| Pro (nổi bật) | PHỔ BIẾN NHẤT | 499 k/tháng | Đăng ký ngay |
| Team | NÂNG CAO | 1.2 tr/tháng | Liên hệ |

Nội dung gói Pro theo đề cập nhật ngày 10/12/2026: "Bootstrap 6".

## Cấu trúc thư mục

```
ex24/
├── index.html
├── README.md
└── css/
    └── style.css
```

## Cách chạy

Mở file `index.html` bằng trình duyệt. Thu hẹp cửa sổ để xem bố cục 1 cột.

## Kỹ thuật sử dụng

- **`grid-template-columns: repeat(3, 1fr)`** và **`align-items: stretch`**: 3 thẻ rộng và cao bằng nhau.
- **`.plan.hot`**: viền chàm, `translateY(-10px)` và đổ bóng để làm nổi bật gói Pro.
- **Flexbox dọc và `flex: 1`**: danh sách quyền lợi giãn ra, đẩy nút xuống đáy thẻ.
- **`@media (max-width: 768px)`**: chuyển thành 1 cột và bỏ `translateY`.
