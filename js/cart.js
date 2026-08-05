const MA_LUU_TRU = 'IZONE_GIO_HANG';

// 1. QUẢN LÝ DỮ LIỆU LOCALSTORAGE
function layGioHang() {
    return JSON.parse(localStorage.getItem(MA_LUU_TRU)) || [];
}

function luuGioHang(gioHang) {
    localStorage.setItem(MA_LUU_TRU, JSON.stringify(gioHang));
    capNhatBadgeBadgeNavbar();
}

// 2. THÊM SẢN PHẨM (ĐÃ SỬA LỖI NaNđ BẰNG CÁCH ÉP KIỂU SỐ)
function themVaoGioHang(sanPham, chuyenHuong = false) {
    let gioHang = layGioHang();

    // Xử lý biến gia: nếu là Chuỗi "33.990.000đ" -> đổi thành Số 33990000
    let giaSo = 0;
    if (typeof sanPham.gia === 'number') {
        giaSo = sanPham.gia;
    } else if (typeof sanPham.gia === 'string') {
        giaSo = parseInt(sanPham.gia.replace(/\D/g, '')) || 0;
    }

    let viTriDaCo = gioHang.findIndex(sp => sp.maSp === sanPham.maSp && sp.mau === sanPham.mau);

    if (viTriDaCo !== -1) {
        gioHang[viTriDaCo].soLuong += sanPham.soLuong || 1;
    } else {
        gioHang.push({
            maSp: sanPham.maSp,
            ten: sanPham.ten,
            gia: giaSo, // Luôn lưu kiểu Số (Number)
            anh: sanPham.anh,
            mau: sanPham.mau || 'Mặc định',
            soLuong: sanPham.soLuong || 1
        });
    }

    luuGioHang(gioHang);

    if (chuyenHuong) {
        window.location.href = '../cart.html';
    } else {
        alert('Đã thêm sản phẩm vào giỏ hàng!');
    }
}

// 3. ĐỊNH DẠNG TIỀN TỆ
function dinhDangTien(soTien) {
    let giaFormat = Number(soTien) || 0;
    return giaFormat.toLocaleString('vi-VN') + 'đ';
}

// 4. HIỂN THỊ DANH SÁCH BẰNG TEMPLATE
function hienThiGioHang() {
    const khungChuaList = document.getElementById('danhSachSanPham');
    const khungTrong = document.getElementById('khungGioHangTrong');
    const khungSanPham = document.getElementById('khungSanPham');
    const khungNut = document.getElementById('khungNutThaoTac');
    const khungTongTien = document.getElementById('khungTongTien');
    const khungThongTin = document.getElementById('khungThongTin');
    const template = document.getElementById('mauSanPhamCart');

    if (!khungChuaList || !template) return;

    let gioHang = layGioHang();

    // Xóa danh sách cũ
    khungChuaList.innerHTML = '';

    if (gioHang.length === 0) {
        if (khungTrong) khungTrong.style.display = 'block';
        if (khungSanPham) khungSanPham.style.display = 'none';
        if (khungNut) khungNut.style.display = 'none';
        if (khungTongTien) khungTongTien.style.display = 'none';
        if (khungThongTin) khungThongTin.style.display = 'none';
        return;
    }

    if (khungTrong) khungTrong.style.display = 'none';
    if (khungSanPham) khungSanPham.style.display = 'block';
    if (khungNut) khungNut.style.display = 'flex';
    if (khungTongTien) khungTongTien.style.display = 'block';
    if (khungThongTin) khungThongTin.style.display = 'block';

    let tongTienDonHang = 0;

    gioHang.forEach((sanPham, viTri) => {
        // Ép kiểu đảm bảo luôn là Số
        let giaChuan = Number(sanPham.gia) || 0;
        let thanhTien = giaChuan * sanPham.soLuong;
        tongTienDonHang += thanhTien;

        // Clone phần tử từ <template>
        let clone = template.content.cloneNode(true);

        // Gán dữ liệu trực tiếp vào DOM Element
        clone.querySelector('.anh-sp').src = sanPham.anh;
        clone.querySelector('.anh-sp').alt = sanPham.ten;
        clone.querySelector('.ten-sp').textContent = sanPham.ten;
        clone.querySelector('.mau-sp').textContent = sanPham.mau;
        clone.querySelector('.o-so-luong').value = sanPham.soLuong;
        clone.querySelector('.cot-gia').textContent = dinhDangTien(giaChuan);
        clone.querySelector('.cot-tong').textContent = dinhDangTien(thanhTien);

        // Gắn sự kiện nút
        clone.querySelector('.btn-giam').addEventListener('click', () => thayDoiSoLuong(viTri, -1));
        clone.querySelector('.btn-tang').addEventListener('click', () => thayDoiSoLuong(viTri, 1));
        clone.querySelector('.btn-xoa').addEventListener('click', () => xoaSanPham(viTri));

        khungChuaList.appendChild(clone);
    });

    // Cập nhật tổng tiền
    const oTamTinh = document.getElementById('oTamTinh');
    const oThanhToan = document.getElementById('oThanhToan');
    if (oTamTinh) oTamTinh.textContent = dinhDangTien(tongTienDonHang);
    if (oThanhToan) oThanhToan.textContent = dinhDangTien(tongTienDonHang);
}

// 5. THAO TÁC SỐ LƯỢNG / XÓA
function thayDoiSoLuong(viTri, thayDoi) {
    let gioHang = layGioHang();
    if (gioHang[viTri]) {
        gioHang[viTri].soLuong += thayDoi;
        if (gioHang[viTri].soLuong <= 0) {
            gioHang.splice(viTri, 1);
        }
        luuGioHang(gioHang);
        hienThiGioHang();
    }
}

function xoaSanPham(viTri) {
    let gioHang = layGioHang();
    gioHang.splice(viTri, 1);
    luuGioHang(gioHang);
    hienThiGioHang();
}

function xoaTatCa() {
    if (confirm('Bạn có chắc chắn muốn xóa toàn bộ giỏ hàng?')) {
        localStorage.removeItem(MA_LUU_TRU);
        hienThiGioHang();
        capNhatBadgeBadgeNavbar();
    }
}

// 6. CẬP NHẬT BADGE TRÊN NAVBAR
function capNhatBadgeBadgeNavbar() {
    const gioHang = layGioHang();
    const tongSoLuong = gioHang.reduce((tong, sp) => tong + sp.soLuong, 0);
    const badge = document.querySelector('.so-luong-badge');
    if (badge) {
        badge.textContent = tongSoLuong;
    }
}

// TỰ ĐỘNG CHẠY KHI TRANG LOAD XONG
document.addEventListener('DOMContentLoaded', () => {
    hienThiGioHang();
    capNhatBadgeBadgeNavbar();

    const btnXoaHet = document.getElementById('btnXoaHet');
    if (btnXoaHet) {
        btnXoaHet.addEventListener('click', xoaTatCa);
    }
});