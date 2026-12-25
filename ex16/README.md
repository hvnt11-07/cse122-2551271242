# Bài 16: Ứng dụng Danh sách việc cần làm (To-do List)

- **Họ và tên:** Nguyễn Thị Hồng Vui
- **Mã sinh viên:** 2551271242
- **Học phần:** CSE122

## Giới thiệu

Trang web quản lý danh sách việc cần làm: thêm việc, đánh dấu hoàn thành, xoá việc và tự đếm số việc còn lại.

## Chức năng

- Thêm công việc bằng nút **Thêm** hoặc phím `Enter`, sau đó ô nhập tự xoá trắng.
- Bấm vào dòng công việc để đánh dấu hoàn thành, bấm lần nữa để bỏ đánh dấu.
- Xoá công việc bằng nút **Xoá**.
- Tự cập nhật dòng "Còn X việc chưa hoàn thành" sau mỗi thao tác.
- Không thêm công việc trống.

Danh sách không được lưu lại: tải lại trang thì trở về 3 công việc mẫu.

## Cấu trúc thư mục

```
ex16/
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

- **Mảng trạng thái `congViec`**: mỗi công việc là một đối tượng gồm `ten` và `done`.
- **Hàm `hienThi`**: vẽ lại danh sách và bộ đếm theo mảng sau mỗi thay đổi.
- **`createElement`, `append`, `textContent`**: tạo từng dòng công việc.
- **`push`, `splice`, `filter`**: thêm, xoá và đếm công việc.
- **`event.preventDefault()`** và **`event.stopPropagation()`**: chặn tải lại trang và chặn cú bấm nút Xoá lan sang dòng.
