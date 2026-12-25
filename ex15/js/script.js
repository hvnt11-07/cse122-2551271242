// Lấy các phần tử cần dùng trên trang
const oPhepTinh = document.getElementById('phep-tinh');
const oKetQua = document.getElementById('ket-qua');
const luoiPhim = document.getElementById('luoi-phim');

let bieuThuc = '';   // biểu thức đang nhập, ví dụ "12 + 8 × 3"
let ketQua = '0';    // kết quả đang hiện ở dòng dưới
let daTinh = false;  // true khi vừa bấm dấu =

/* ===== PHẦN 1: TÍNH BIỂU THỨC (không dùng eval) ===== */

function tinhBieuThuc(chuoi) {
  // Tách chuỗi thành từng số và từng dấu: "12 + 8" -> ["12", "+", "8"]
  const manh = chuoi.match(/\d+\.?\d*(e[+-]\d+)?|[+−×÷%()]/g) || [];
  let i = 0; // vị trí mảnh đang đọc

  // Mức 1: cộng, trừ (tính sau cùng)
  function congTru() {
    let kq = nhanChia();
    while (manh[i] === '+' || manh[i] === '−') {
      const dau = manh[i++];
      const so = nhanChia();
      kq = dau === '+' ? kq + so : kq - so;
    }
    return kq;
  }

  // Mức 2: nhân, chia (tính trước cộng, trừ)
  function nhanChia() {
    let kq = giaTri();
    while (manh[i] === '×' || manh[i] === '÷') {
      const dau = manh[i++];
      const so = giaTri();
      kq = dau === '×' ? kq * so : kq / so;
    }
    return kq;
  }

  // Mức 3: một số, một cặp ngoặc hoặc một số âm (tính trước tiên)
  function giaTri() {
    if (manh[i] === '−') {
      i++;
      return -giaTri();
    }

    let kq;
    if (manh[i] === '(') {
      i++;            // bỏ qua dấu (
      kq = congTru(); // tính phần bên trong ngoặc
      i++;            // bỏ qua dấu )
    } else {
      kq = Number(manh[i++]);
    }

    // Dấu % đứng sau một số nghĩa là chia cho 100
    while (manh[i] === '%') {
      i++;
      kq = kq / 100;
    }
    return kq;
  }

  return congTru();
}

// Đổi kết quả thành chữ để hiển thị
function dinhDang(so) {
  if (!Number.isFinite(so)) {
    return 'Lỗi'; // chia cho 0 hoặc biểu thức chưa đủ
  }
  // Số lẻ chỉ giữ 10 chữ số để 0.1 + 0.2 ra 0.3
  const gon = Number.isInteger(so) ? so : Number(so.toPrecision(10));
  return String(gon).replace(/^-/, '−');
}

/* ===== PHẦN 2: NHẬP BIỂU THỨC ===== */

// Đếm số dấu ( chưa được đóng
function soNgoacMo() {
  return bieuThuc.split('(').length - bieuThuc.split(')').length;
}

// Sau dấu ) hoặc % mà nhập tiếp số thì tự thêm dấu nhân
function themDauNhan() {
  if (/[)%]$/.test(bieuThuc)) {
    bieuThuc += ' × ';
  }
}

function nhapSo(so) {
  themDauNhan();
  const soDangNhap = bieuThuc.match(/[\d.]*$/)[0];

  if (soDangNhap === '0') {
    bieuThuc = bieuThuc.slice(0, -1); // không để số 0 thừa như 05
  }
  bieuThuc += so;
}

function nhapDauCham() {
  themDauNhan();
  const soDangNhap = bieuThuc.match(/[\d.]*$/)[0];

  if (soDangNhap.includes('.')) {
    return; // mỗi số chỉ có một dấu chấm
  }
  bieuThuc += soDangNhap === '' ? '0.' : '.';
}

function nhapPhepTinh(dau) {
  if (bieuThuc === '' || bieuThuc.endsWith('(')) {
    if (dau === '−') {
      bieuThuc += '−'; // dấu âm của số, ví dụ −5
    }
  } else if (/[+−×÷] $/.test(bieuThuc)) {
    bieuThuc = bieuThuc.slice(0, -3) + ' ' + dau + ' '; // đổi phép tính vừa bấm
  } else if (!bieuThuc.endsWith('−')) {
    bieuThuc += ' ' + dau + ' ';
  }
}

function nhapPhanTram() {
  if (/[\d.)%]$/.test(bieuThuc)) {
    bieuThuc += '%';
  }
}

// Một nút dùng cho cả hai dấu: tự chọn mở hay đóng ngoặc
function nhapNgoac() {
  const vuaXongMotSo = /[\d.)%]$/.test(bieuThuc);

  if (!vuaXongMotSo) {
    bieuThuc += '(';
  } else if (soNgoacMo() > 0) {
    bieuThuc += ')';
  } else {
    bieuThuc += ' × (';
  }
}

function bamBang() {
  if (bieuThuc === '') {
    return;
  }
  bieuThuc += ')'.repeat(soNgoacMo()); // đóng nốt các ngoặc còn mở
  ketQua = dinhDang(tinhBieuThuc(bieuThuc));
  daTinh = true;
}

/* ===== PHẦN 3: XỬ LÝ SỰ KIỆN ===== */

function xuLyPhim(phim) {
  // Vừa tính xong: bấm phép tính thì tính tiếp từ kết quả, bấm số thì làm phép mới
  if (daTinh && phim !== '=') {
    const tinhTiep = '+−×÷%'.includes(phim) && ketQua !== 'Lỗi';
    bieuThuc = tinhTiep ? ketQua : '';
    ketQua = '0';
    daTinh = false;
  }

  if (phim === 'C') {
    bieuThuc = '';
    ketQua = '0';
  } else if (phim === '=') {
    if (!daTinh) {
      bamBang();
    }
  } else if (phim === '.') {
    nhapDauCham();
  } else if (phim === '%') {
    nhapPhanTram();
  } else if (phim === '()') {
    nhapNgoac();
  } else if ('+−×÷'.includes(phim)) {
    nhapPhepTinh(phim);
  } else {
    nhapSo(phim);
  }

  oPhepTinh.textContent = bieuThuc;
  oKetQua.textContent = ketQua;
}

// Bấm nút trên màn hình: nghe một lần ở khung chứa thay vì ở từng nút
luoiPhim.addEventListener('click', function (event) {
  const nut = event.target.closest('button');
  if (nut) {
    xuLyPhim(nut.dataset.phim);
  }
});

// Bấm phím trên bàn phím máy tính
const doiPhim = {
  '*': '×', '/': '÷', '-': '−', '(': '()', ')': '()',
  'Enter': '=', 'Escape': 'C', 'c': 'C'
};

document.addEventListener('keydown', function (event) {
  if (event.ctrlKey || event.metaKey || event.altKey) {
    return; // không chặn phím tắt như Ctrl + C
  }

  const phim = doiPhim[event.key] || event.key;
  const hopLe = ['C', '=', '.', '%', '()', '+', '−', '×', '÷'].includes(phim) || /^\d$/.test(phim);

  if (hopLe) {
    event.preventDefault();
    xuLyPhim(phim);
  }
});
