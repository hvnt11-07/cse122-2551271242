const dongHo = document.getElementById('dong-ho');
const loiChao = document.getElementById('loi-chao');

function taoAnhSo(n) {
  const chuc = Math.floor(n / 10);
  const donVi = n % 10;

  return '<img src="images/0' + chuc + '.gif" alt="' + chuc + '">' +
         '<img src="images/0' + donVi + '.gif" alt="' + donVi + '">';
}

function layLoiChao(gio) {
  if (gio < 12) {
    return 'Chào buổi sáng!';
  } else if (gio < 18) {
    return 'Chào buổi chiều!';
  } else {
    return 'Chào buổi tối!';
  }
}

function capNhat() {
  const bayGio = new Date();
  const gio = bayGio.getHours();
  const phut = bayGio.getMinutes();
  const giay = bayGio.getSeconds();
  const haiCham = '<img src="images/haicham.gif" alt=":">';

  dongHo.innerHTML = taoAnhSo(gio) + haiCham +
                     taoAnhSo(phut) + haiCham +
                     taoAnhSo(giay);

  loiChao.textContent = layLoiChao(gio);
}

capNhat();
setInterval(capNhat, 1000);
