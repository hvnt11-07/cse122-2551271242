// Lấy các phần tử cần dùng trên trang
const formThem = document.getElementById('form-them');
const oNhap = document.getElementById('o-nhap');
const danhSach = document.getElementById('danh-sach');
const chanTrang = document.getElementById('chan-trang');

// Mảng trạng thái: mỗi công việc có tên và đã xong hay chưa (done)
const congViec = [
  { ten: 'Đọc chương HTML5 cơ bản', done: true },
  { ten: 'Làm bài tập CSS Grid', done: false },
  { ten: 'Quay video OBS nộp bài', done: false }
];

// Tạo một dòng <li> cho một công việc
function taoDong(viec, viTri) {
  const li = document.createElement('li');
  if (viec.done) {
    li.classList.add('done');
  }

  const oKiem = document.createElement('span');
  oKiem.className = 'o-kiem';

  const tenViec = document.createElement('span');
  tenViec.className = 'ten-viec';
  tenViec.textContent = viec.ten;

  const nutXoa = document.createElement('button');
  nutXoa.type = 'button';
  nutXoa.className = 'nut-xoa';
  nutXoa.textContent = 'Xoá';

  // Bấm vào dòng: đổi trạng thái hoàn thành
  li.addEventListener('click', function () {
    viec.done = !viec.done;
    hienThi();
  });

  // Bấm nút Xoá: bỏ công việc khỏi mảng
  nutXoa.addEventListener('click', function (event) {
    event.stopPropagation(); // không để cú bấm lan sang dòng <li>
    congViec.splice(viTri, 1);
    hienThi();
  });

  li.append(oKiem, tenViec, nutXoa);
  return li;
}

// Vẽ lại cả danh sách và bộ đếm theo mảng congViec
function hienThi() {
  danhSach.innerHTML = '';
  congViec.forEach(function (viec, viTri) {
    danhSach.append(taoDong(viec, viTri));
  });

  const conLai = congViec.filter(function (viec) {
    return !viec.done;
  }).length;
  chanTrang.textContent = 'Còn ' + conLai + ' việc chưa hoàn thành';
}

// Bấm Thêm hoặc nhấn Enter: thêm công việc mới
formThem.addEventListener('submit', function (event) {
  event.preventDefault();

  const ten = oNhap.value.trim();
  if (ten === '') {
    return; // không thêm công việc trống
  }

  congViec.push({ ten: ten, done: false });
  oNhap.value = '';
  hienThi();
});

// Vẽ danh sách lần đầu khi mở trang
hienThi();
