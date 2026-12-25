// Lấy các phần tử cần dùng
const congGat = document.getElementById("cong-gat");
const trangThai = document.getElementById("trang-thai");

function doiCheDo() {
  // Có class "toi" thì bỏ, chưa có thì thêm.
  // toggle trả về true nếu sau khi đổi, class đang có mặt.
  const dangToi = document.body.classList.toggle("toi");

  // Cập nhật dòng trạng thái ở cuối trang
  if (dangToi) {
    trangThai.textContent = "Đây là giao diện ở chế độ TỐI (đang bật).";
  } else {
    trangThai.textContent = "Đây là giao diện ở chế độ SÁNG (đang bật).";
  }

  // Báo cho trình đọc màn hình biết nút đang bật hay tắt
  congGat.setAttribute("aria-checked", dangToi);
}

congGat.addEventListener("click", doiCheDo);
