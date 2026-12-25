// Lấy các phần tử cần dùng trên trang
const formDk = document.getElementById('form-dk');
const oHoTen = document.getElementById('ho-ten');
const oEmail = document.getElementById('email');
const oMatKhau = document.getElementById('mat-khau');
const oXacNhan = document.getElementById('xac-nhan');
const thanhCong = document.getElementById('thanh-cong');

// Email: phần tên, dấu @, rồi tên miền có ít nhất một dấu chấm
const mauEmail = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

/* ===== PHẦN 1: QUY TẮC KIỂM TRA =====
   Mỗi hàm trả về lý do lỗi, hoặc chuỗi rỗng nếu hợp lệ */

function loiHoTen() {
  const giaTri = oHoTen.value.trim();
  if (giaTri === '') {
    return 'Họ và tên không được để trống';
  }
  if (giaTri.length < 2) {
    return 'Họ và tên phải có ít nhất 2 ký tự';
  }
  return '';
}

function loiEmail() {
  const giaTri = oEmail.value.trim();
  if (giaTri === '') {
    return 'Email không được để trống';
  }
  if (!giaTri.includes('@')) {
    return 'Email không hợp lệ (thiếu ký tự @)';
  }
  if (giaTri.endsWith('@')) {
    return 'Email không hợp lệ (thiếu tên miền)';
  }
  if (!mauEmail.test(giaTri)) {
    return 'Email không đúng định dạng, ví dụ an.nv@tlu.edu.vn';
  }
  return '';
}

function loiMatKhau() {
  if (oMatKhau.value.length < 6) {
    return 'Mật khẩu phải có ít nhất 6 ký tự';
  }
  return '';
}

function loiXacNhan() {
  if (oXacNhan.value === '') {
    return 'Vui lòng nhập lại mật khẩu';
  }
  if (oXacNhan.value !== oMatKhau.value) {
    return 'Mật khẩu nhập lại không khớp';
  }
  return '';
}

/* ===== PHẦN 2: HIỂN THỊ KẾT QUẢ ===== */

// Đổi màu ô nhập và dòng thông báo. Trả về true nếu hợp lệ
function hienKetQua(oNhap, loi) {
  const tb = document.getElementById('tb-' + oNhap.id);
  const trangThai = loi === '' ? 'ok' : 'loi';

  oNhap.classList.remove('ok', 'loi');
  oNhap.classList.add(trangThai);
  tb.className = 'tb ' + trangThai;
  tb.textContent = loi === '' ? '✓ Hợp lệ' : '✗ ' + loi;

  return loi === '';
}

/* ===== PHẦN 3: XỬ LÝ SỰ KIỆN ===== */

// Mỗi ô nhập đi kèm hàm kiểm tra của nó
const cacTruong = [
  { oNhap: oHoTen, kiemTra: loiHoTen },
  { oNhap: oEmail, kiemTra: loiEmail },
  { oNhap: oMatKhau, kiemTra: loiMatKhau },
  { oNhap: oXacNhan, kiemTra: loiXacNhan }
];

// Kiểm tra ngay khi người dùng gõ
cacTruong.forEach(function (truong) {
  truong.oNhap.addEventListener('input', function () {
    thanhCong.textContent = '';
    hienKetQua(truong.oNhap, truong.kiemTra());

    // Sửa mật khẩu thì ô xác nhận đã nhập cũng phải kiểm tra lại
    if (truong.oNhap === oMatKhau && oXacNhan.value !== '') {
      hienKetQua(oXacNhan, loiXacNhan());
    }
  });
});

// Kiểm tra cả 4 ô khi bấm Đăng ký
formDk.addEventListener('submit', function (event) {
  event.preventDefault(); // bài này chưa có máy chủ nên không gửi đi
  thanhCong.textContent = '';

  const truongSai = cacTruong.filter(function (truong) {
    return !hienKetQua(truong.oNhap, truong.kiemTra());
  });

  if (truongSai.length > 0) {
    truongSai[0].oNhap.focus(); // đưa con trỏ về ô sai đầu tiên
    return;
  }

  thanhCong.textContent = 'Đăng ký thành công!';
});
