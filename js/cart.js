import { initializeApp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";
import {
    getFirestore,
    doc,
    getDoc,
    setDoc,
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

let currentUser = null;

function getKey() {
    return currentUser ? `IZONE_GIO_HANG_${currentUser.uid}` : "IZONE_GIO_HANG_GUEST";
}

function layGioHang() {
    return JSON.parse(localStorage.getItem(getKey())) || [];
}

function luuGioHang(gioHang) {
    localStorage.setItem(getKey(), JSON.stringify(gioHang));
    capNhatBadgeNavbar();
}

function layUserHienTai() {
    return new Promise((resolve) => {
        const unsub = onAuthStateChanged(auth, (user) => {
            unsub();
            resolve(user || null);
        });
    });
}

export async function themVaoGioHang(sanPham, chuyenHuong = false) {
    currentUser = await layUserHienTai();
    if (!currentUser) {
        alert("Vui lòng đăng nhập để thực hiện thanh toán!");
        return;
    }

    let gioHang = layGioHang();
    let giaSo = typeof sanPham.gia === "number"
        ? sanPham.gia
        : parseInt(String(sanPham.gia || "0").replace(/\D/g, ""), 10) || 0;

    let idx = gioHang.findIndex(sp => sp.maSp === sanPham.maSp && sp.mau === sanPham.mau);
    if (idx !== -1) {
        gioHang[idx].soLuong += sanPham.soLuong || 1;
    } else {
        gioHang.push({
            maSp: sanPham.maSp,
            ten: sanPham.ten,
            gia: giaSo,
            anh: sanPham.anh,
            mau: sanPham.mau || "Mặc định",
            soLuong: sanPham.soLuong || 1
        });
    }

    luuGioHang(gioHang);

    if (chuyenHuong) {
        window.location.href = "../cart.html";
    } else {
        alert("Đã thêm sản phẩm vào giỏ hàng!");
    }
}

function dinhDangTien(soTien) {
    return (Number(soTien) || 0).toLocaleString("vi-VN") + "đ";
}

async function dienThongTinUserVaoForm(user) {
    if (!user) return;

    const inputTen = document.getElementById("tenKhachHang");
    const inputSdt = document.getElementById("sdtKhachHang");
    const inputEmail = document.getElementById("emailKhachHang");
    const inputDiaChi = document.getElementById("diaChiKhachHang");

    if (inputEmail && !inputEmail.value) {
        inputEmail.value = user.email || "";
    }

    try {
        const snap = await getDoc(doc(db, "users", user.uid));
        if (snap.exists()) {
            const data = snap.data();
            if (inputTen && !inputTen.value) inputTen.value = data.username || user.displayName || "";
            if (inputSdt && !inputSdt.value) inputSdt.value = data.phone || "";
            if (inputEmail && !inputEmail.value) inputEmail.value = data.email || user.email || "";
            if (inputDiaChi && !inputDiaChi.value) inputDiaChi.value = data.address || "";
        } else if (inputTen && !inputTen.value) {
            inputTen.value = user.displayName || "";
        }
    } catch (err) {
        console.error("Lỗi lấy hồ sơ user:", err);
    }
}

function hienThiGioHang() {
    const khungChuaList = document.getElementById("danhSachSanPham");
    const khungTrong = document.getElementById("khungGioHangTrong");
    const khungSanPham = document.getElementById("khungSanPham");
    const khungNut = document.getElementById("khungNutThaoTac");
    const khungTongTien = document.getElementById("khungTongTien");
    const khungThongTin = document.getElementById("khungThongTin");
    const template = document.getElementById("mauSanPhamCart");

    if (!khungChuaList || !template) return;

    let gioHang = layGioHang();
    khungChuaList.innerHTML = "";

    if (gioHang.length === 0) {
        if (khungTrong) khungTrong.style.display = "block";
        if (khungSanPham) khungSanPham.style.display = "none";
        if (khungNut) khungNut.style.display = "none";
        if (khungTongTien) khungTongTien.style.display = "none";
        if (khungThongTin) khungThongTin.style.display = "none";
        return;
    }

    if (khungTrong) khungTrong.style.display = "none";
    if (khungSanPham) khungSanPham.style.display = "block";
    if (khungNut) khungNut.style.display = "flex";
    if (khungTongTien) khungTongTien.style.display = "block";
    if (khungThongTin) khungThongTin.style.display = "block";

    let canLoginBox = document.getElementById("can-login-msg");
    if (!currentUser && khungThongTin) {
        if (!canLoginBox) {
            canLoginBox = document.createElement("p");
            canLoginBox.id = "can-login-msg";
            canLoginBox.style.color = "#d9534f";
            canLoginBox.style.fontWeight = "600";
            canLoginBox.textContent = "Vui lòng đăng nhập để thực hiện thanh toán";
            khungThongTin.prepend(canLoginBox);
        }
        canLoginBox.style.display = "block";
    } else if (canLoginBox) {
        canLoginBox.style.display = "none";
    }

    let tongTien = 0;
    gioHang.forEach((sp, i) => {
        let thanhTien = (Number(sp.gia) || 0) * sp.soLuong;
        tongTien += thanhTien;

        let clone = template.content.cloneNode(true);
        clone.querySelector(".anh-sp").src = sp.anh;
        clone.querySelector(".anh-sp").alt = sp.ten;
        clone.querySelector(".ten-sp").textContent = sp.ten;
        clone.querySelector(".mau-sp").textContent = sp.mau;
        clone.querySelector(".o-so-luong").value = sp.soLuong;
        clone.querySelector(".cot-gia").textContent = dinhDangTien(sp.gia);
        clone.querySelector(".cot-tong").textContent = dinhDangTien(thanhTien);

        clone.querySelector(".btn-giam").onclick = () => {
            gioHang[i].soLuong--;
            if (gioHang[i].soLuong <= 0) gioHang.splice(i, 1);
            luuGioHang(gioHang);
            hienThiGioHang();
        };
        clone.querySelector(".btn-tang").onclick = () => {
            gioHang[i].soLuong++;
            luuGioHang(gioHang);
            hienThiGioHang();
        };
        clone.querySelector(".btn-xoa").onclick = () => {
            gioHang.splice(i, 1);
            luuGioHang(gioHang);
            hienThiGioHang();
        };

        khungChuaList.appendChild(clone);
    });

    const oTamTinh = document.getElementById("oTamTinh");
    const oThanhToan = document.getElementById("oThanhToan");
    if (oTamTinh) oTamTinh.textContent = dinhDangTien(tongTien);
    if (oThanhToan) oThanhToan.textContent = dinhDangTien(tongTien);
}

function capNhatBadgeNavbar() {
    const gioHang = layGioHang();
    const badge = document.querySelector(".so-luong-badge");
    if (badge) badge.textContent = gioHang.reduce((t, sp) => t + sp.soLuong, 0);
}

document.addEventListener("DOMContentLoaded", async () => {
    currentUser = await layUserHienTai();
    hienThiGioHang();
    capNhatBadgeNavbar();
    await dienThongTinUserVaoForm(currentUser);

    const btnXoaHet = document.getElementById("btnXoaHet");
    if (btnXoaHet) {
        btnXoaHet.onclick = () => {
            if (confirm("Bạn có chắc chắn muốn xóa toàn bộ giỏ hàng?")) {
                localStorage.removeItem(getKey());
                hienThiGioHang();
                capNhatBadgeNavbar();
            }
        };
    }

    const formDatHang = document.getElementById("formDatHang");
    if (formDatHang) {
        formDatHang.onsubmit = async (e) => {
            e.preventDefault();

            if (!currentUser) {
                alert("Vui lòng đăng nhập để thực hiện thanh toán!");
                return;
            }

            const gioHang = layGioHang();
            if (gioHang.length === 0) {
                alert("Giỏ hàng của bạn đang trống!");
                return;
            }

            const tenNhan = document.getElementById("tenKhachHang")?.value.trim() || "";
            const sdtNhan = document.getElementById("sdtKhachHang")?.value.trim() || "";
            const emailNhan = document.getElementById("emailKhachHang")?.value.trim() || currentUser.email || "";
            const maGiamGia = document.getElementById("maGiamGia")?.value.trim() || "";
            const tinhTp = document.getElementById("tinhThanhPho")?.value.trim() || "";
            const diaChi = document.getElementById("diaChiKhachHang")?.value.trim() || "";
            const ghiChu = document.getElementById("ghiChuDonHang")?.value.trim() || "";
            const phuongThucTT = document.querySelector('input[name="thanhtoan"]:checked')?.value || "cod";

            if (!tenNhan || !sdtNhan || !tinhTp || !diaChi) {
                alert("Vui lòng điền đầy đủ Họ tên, Số điện thoại, Tỉnh/Thành phố và Địa chỉ nhận hàng!");
                return;
            }

            const tongTien = gioHang.reduce((sum, sp) => sum + (Number(sp.gia) || 0) * sp.soLuong, 0);

            try {
                await addDoc(collection(db, "orders"), {
                    userId: currentUser.uid,
                    customerName: tenNhan,
                    phone: sdtNhan,
                    email: emailNhan,
                    voucher: maGiamGia,
                    city: tinhTp,
                    address: diaChi,
                    note: ghiChu,
                    paymentMethod: phuongThucTT,
                    items: gioHang,
                    totalAmount: tongTien,
                    status: "Chờ xác nhận",
                    createdAt: serverTimestamp()
                });

                await setDoc(
                    doc(db, "users", currentUser.uid),
                    {
                        uid: currentUser.uid,
                        email: emailNhan,
                        username: tenNhan,
                        phone: sdtNhan,
                        address: diaChi
                    },
                    { merge: true }
                );

                localStorage.removeItem(getKey());
                hienThiGioHang();
                capNhatBadgeNavbar();
                formDatHang.reset();
                await dienThongTinUserVaoForm(currentUser);

                alert("Đặt hàng thành công! Bạn có thể xem lại hóa đơn tại Trang cá nhân.");
            } catch (err) {
                console.error("Lỗi lưu đơn hàng:", err);
                alert("Lỗi khi lưu đơn hàng: " + err.message);
            }
        };
    }
});