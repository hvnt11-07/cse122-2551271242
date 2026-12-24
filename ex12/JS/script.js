const form = document.getElementById('form-lich');
const oNgay = document.getElementById('o-ngay');
const oThang = document.getElementById('o-thang');
const oNam = document.getElementById('o-nam');
const toLich = document.getElementById('ket-qua');
const loiChao = document.getElementById('loi-chao');

const dinhDangThu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

function inLich() {
  const ngay = Number(oNgay.value);
  const thang = Number(oThang.value);
  const nam = Number(oNam.value);

  const date = new Date(nam, thang - 1, ngay);

  if (date.getDate() !== ngay || date.getMonth() !== thang - 1) {
    alert('Ngày ' + ngay + '/' + thang + '/' + nam + ' không tồn tại!');
    return;
  }

  toLich.querySelector('.nam').textContent = nam;
  toLich.querySelector('.thang').textContent = 'Tháng ' + thang;
  toLich.querySelector('.ngay').textContent = ngay;
  toLich.querySelector('.thu').textContent = dinhDangThu.format(date);
}

function hienLoiChao() {
  const gio = new Date().getHours();

  if (gio < 12) {
    loiChao.textContent = 'Chào buổi sáng!';
  } else if (gio < 18) {
    loiChao.textContent = 'Chào buổi chiều!';
  } else {
    loiChao.textContent = 'Chào buổi tối!';
  }
}

form.addEventListener('submit', function (event) {
  event.preventDefault();
  inLich();
  hienLoiChao();
});

inLich();
hienLoiChao();
