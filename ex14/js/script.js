// Dữ liệu 6 kỳ quan: mỗi kỳ quan là một đối tượng
const kyQuan = [
  {
    ten: 'Vịnh Hạ Long',
    anh: '1-vinh-ha-long.jpg',
    moTa: 'Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.'
  },
  {
    ten: 'Hang Sơn Đoòng',
    anh: '2-son-doong.jpg',
    moTa: 'Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.'
  },
  {
    ten: 'Thác Bản Giốc',
    anh: '3-thac-ban-gioc.jpg',
    moTa: 'Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.'
  },
  {
    ten: 'Fansipan',
    anh: '4-fansipan.jpg',
    moTa: '“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.'
  },
  {
    ten: 'Đồng bằng sông Cửu Long',
    anh: '5-mekong.jpg',
    moTa: 'Vựa lúa, miệt vườn sông nước trù phú miền Nam.'
  },
  {
    ten: 'Động Phong Nha',
    anh: '6-phong-nha.jpg',
    moTa: 'Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.'
  }
];

// Tạo HTML cho một thẻ. viTri tính từ 0 nên số thứ tự phải cộng 1
function taoThe(muc, viTri) {
  return `
    <article class="the">
      <img src="images/${muc.anh}" alt="${muc.ten}">
      <h2>${viTri + 1}. ${muc.ten}</h2>
      <p>${muc.moTa}</p>
    </article>
  `;
}

// Đổi 6 đối tượng thành 6 thẻ, nối lại rồi đưa vào lưới
document.getElementById('luoi-ky-quan').innerHTML = kyQuan.map(taoThe).join('');
