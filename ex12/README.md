# Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

- **Họ và tên:** Nguyễn Thị Hồng Vui
- **Mã sinh viên:** 2551271242
- **Học phần:** CSE122- Phát triển ứng dụng web cơ bản

## Giới thiệu

Trang web mô phỏng một tờ lịch bloc truyền thống. Người dùng nhập ngày, tháng, năm rồi bấm **In lịch**, tờ lịch sẽ hiện ngày đó kèm thứ trong tuần.

## Chức năng

- Hiển thị năm, tháng, ngày và thứ trong tuần bằng tiếng Việt.
- Tự tính thứ từ ngày, tháng, năm đã nhập.
- Cập nhật tờ lịch ngay khi bấm nút, không tải lại trang.
- Chào theo giờ của máy tính:

| Giờ | Lời chào |
| --- | --- |
| Trước 12h | Chào buổi sáng! |
| Từ 12h đến trước 18h | Chào buổi chiều! |
| Từ 18h trở đi | Chào buổi tối! |

- Báo lỗi khi nhập ngày không tồn tại, ví dụ 29/2/2026.

## Cấu trúc thư mục

```
ex12/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── Nen.gif
```

## Cách chạy

Mở file `index.html` bằng trình duyệt. Không cần cài đặt thêm.

## Kỹ thuật sử dụng

- **`new Date(year, monthIndex, day)`**: tạo ngày cần in. Tháng tính từ 0 nên phải lấy tháng nhập vào trừ 1.
- **`Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`**: lấy tên thứ bằng tiếng Việt.
- **`new Date().getHours()`**: lấy giờ hiện tại để chọn lời chào.
- **Sự kiện `submit` và `event.preventDefault()`**: xử lý biểu mẫu mà không tải lại trang.
- **Flexbox**: xếp các ô nhập và nút bấm trên một hàng.

## Kết quả kiểm thử

| Ngày nhập | Kết quả |
| --- | --- |
| 24/12/2026 | Thứ Năm |
| 2/9/1945 | Chủ Nhật |
| 29/2/2024 | Thứ Năm |
| 29/2/2026 | Báo lỗi ngày không tồn tại |
| 31/4/2026 | Báo lỗi ngày không tồn tại |
