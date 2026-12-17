import { initializeApp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";
import {
    getFirestore,
    collection,
    doc,
    getDoc,
    getDocs,
    updateDoc
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

let giaiMaMatKhau = (val) => String(val || "");
try {
    const secretMod = await import("./secret.js");
    if (typeof secretMod.giaiMaMatKhau === "function") {
        giaiMaMatKhau = secretMod.giaiMaMatKhau;
    }
} catch (err) {
    console.warn("Không tải được ./secret.js, dùng hiển thị gốc:", err);
}

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

let tatCaDonHang = [];
let tatCaNguoiDung = [];
let danhSachSanPhamAdmin = [];
let currentAdminUid = null;
let daGanSuKien = false;

// File này nằm trong js/ nên "../" là thư mục gốc của project (chuẩn cho cả local lẫn GitHub Pages)
const trang = (ten) => new URL("../" + ten, import.meta.url).href;

// Sửa đường dẫn ảnh lưu kiểu "../img/...", "./img/..." hoặc "/img/..."
const anh = (p = "") => {
    if (!p) return trang("img/ip17-thg-purple.webp");
    if (p.startsWith("http") || p.startsWith("data:")) return p;
    return trang(String(p).replace(/^(\.\.\/|\.\/|\/)+/, ""));
};

function dinhDangTien(soTien) {
    if (soTien === undefined || soTien === null || soTien === "") return "Đang cập nhật";
    if (typeof soTien === "string" && soTien.includes("đ")) return soTien;
    const num = Number(String(soTien).replace(/[^\d.-]/g, ""));
    return Number.isNaN(num) ? String(soTien) : num.toLocaleString("vi-VN") + "đ";
}

function layDungLuong(sp = {}) {
    const rawField = sp.storage || sp.dungLuong || sp.capacity || sp.rom || "";
    if (rawField) return String(rawField).trim();

    const text = `${sp.title || ""} ${sp.id || ""}`;
    const match = text.match(/\b(64|128|256|512)\s*GB\b|\b(1|2)\s*TB\b/i);
    return match ? match[0].replace(/\s+/g, "").toUpperCase() : "";
}

function layDongMay(sp = {}) {
    if (sp.category || sp.series) return sp.category || sp.series;
    const text = `${sp.title || ""} ${sp.id || ""}`;
    const match = text.match(/iPhone\s+(1[3-7](?:\s*e)?|Air)/i);
    return match ? `iPhone ${match[1].replace(/\s+/g, " ")} Series` : "iPhone";
}

function getTuKhoaTimKiem() {
    return (document.getElementById("search-input")?.value || "").trim().toLowerCase();
}

// 1. Tải & hiển thị đơn hàng
async function taiDanhSachDonHang() {
    const tbody = document.getElementById("admin-orders-tbody");
    if (!tbody) return;

    try {
        const snapshot = await getDocs(collection(db, "orders"));
        tatCaDonHang = snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
        tatCaDonHang.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));

        capNhatThongKeDonHang();
        renderBangDonHang();
    } catch (err) {
        console.error("Lỗi tải đơn hàng:", err);
        tbody.innerHTML = `<tr><td colspan="5" class="text-danger text-center py-4">Lỗi tải đơn hàng: ${err.message}</td></tr>`;
    }
}

function capNhatThongKeDonHang() {
    const tongDon = tatCaDonHang.length;
    const choXacNhan = tatCaDonHang.filter((d) => (d.status || "Chờ xác nhận") === "Chờ xác nhận").length;
    const doanhThu = tatCaDonHang
        .filter((d) => d.status !== "Đã hủy")
        .reduce((sum, d) => sum + (Number(String(d.totalAmount || 0).replace(/[^\d.-]/g, "")) || 0), 0);

    const elTong = document.getElementById("stat-total-orders");
    const elCho = document.getElementById("stat-pending-orders");
    const elDoanhThu = document.getElementById("stat-revenue");

    if (elTong) elTong.textContent = tongDon;
    if (elCho) elCho.textContent = choXacNhan;
    if (elDoanhThu) elDoanhThu.textContent = dinhDangTien(doanhThu);
}

function renderBangDonHang() {
    const tbody = document.getElementById("admin-orders-tbody");
    if (!tbody) return;

    const filterStatus = document.getElementById("filter-order-status")?.value || "ALL";
    const tuKhoa = getTuKhoaTimKiem();

    const danhSachLoc = tatCaDonHang.filter((d) => {
        const dungTrangThai = filterStatus === "ALL" || (d.status || "Chờ xác nhận") === filterStatus;
        if (!dungTrangThai) return false;
        if (!tuKhoa) return true;

        const maDon = d.id.toLowerCase();
        const tenKhach = (d.customerName || "").toLowerCase();
        const sdt = (d.phone || "").toLowerCase();
        const diaChi = `${d.address || ""} ${d.city || ""}`.toLowerCase();
        const tenMon = (d.items || []).map((sp) => sp.ten || "").join(" ").toLowerCase();

        return (
            maDon.includes(tuKhoa) ||
            tenKhach.includes(tuKhoa) ||
            sdt.includes(tuKhoa) ||
            diaChi.includes(tuKhoa) ||
            tenMon.includes(tuKhoa)
        );
    });

    if (danhSachLoc.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="text-center text-muted py-4">Không có đơn hàng phù hợp.</td></tr>`;
        return;
    }

    tbody.innerHTML = danhSachLoc.map((order) => {
        const dsMon = (order.items || [])
            .map((sp) => `<div>• ${sp.ten} (${sp.mau || "Mặc định"}) <strong>x${sp.soLuong}</strong></div>`)
            .join("");

        const trangThaiHienTai = order.status || "Chờ xác nhận";
        const cacTrangThai = ["Chờ xác nhận", "Đang giao", "Đã giao", "Đã hủy"];
        const optionsHtml = cacTrangThai
            .map((st) => `<option value="${st}" ${st === trangThaiHienTai ? "selected" : ""}>${st}</option>`)
            .join("");

        return `
            <tr>
                <td><strong>#${order.id.slice(0, 8).toUpperCase()}</strong></td>
                <td>
                    <div class="fw-semibold">${order.customerName || "Khách hàng"}</div>
                    <div class="small text-muted">${order.phone || ""}</div>
                    <div class="small text-muted">${order.address || ""}${order.city ? ", " + order.city : ""}</div>
                </td>
                <td>${dsMon}</td>
                <td class="fw-bold text-primary">${dinhDangTien(order.totalAmount)}</td>
                <td>
                    <select class="form-select form-select-sm select-order-status" data-order-id="${order.id}" style="min-width: 145px;">
                        ${optionsHtml}
                    </select>
                </td>
            </tr>
        `;
    }).join("");

    tbody.querySelectorAll(".select-order-status").forEach((selectEl) => {
        selectEl.onchange = async () => {
            const orderId = selectEl.dataset.orderId;
            const trangThaiMoi = selectEl.value;
            const trangThaiCu = tatCaDonHang.find((d) => d.id === orderId)?.status || "Chờ xác nhận";
            selectEl.disabled = true;
            try {
                await updateDoc(doc(db, "orders", orderId), { status: trangThaiMoi });
                const item = tatCaDonHang.find((d) => d.id === orderId);
                if (item) item.status = trangThaiMoi;
                capNhatThongKeDonHang();
                renderBangDonHang();
            } catch (err) {
                console.error("Lỗi đổi trạng thái:", err);
                selectEl.value = trangThaiCu;
                selectEl.disabled = false;
                alert("Không đổi được trạng thái: " + err.message);
            }
        };
    });
}

// 2. Tải & hiển thị danh sách tài khoản
async function taiDanhSachNguoiDung() {
    const tbody = document.getElementById("admin-users-tbody");
    if (!tbody) return;

    try {
        const snapshot = await getDocs(collection(db, "users"));
        tatCaNguoiDung = snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));

        const elUsers = document.getElementById("stat-total-users");
        if (elUsers) elUsers.textContent = tatCaNguoiDung.length;

        renderBangNguoiDung();
    } catch (err) {
        console.error("Lỗi tải danh sách user:", err);
        tbody.innerHTML = `<tr><td colspan="6" class="text-danger text-center py-4">Lỗi tải tài khoản: ${err.message}</td></tr>`;
    }
}

function renderBangNguoiDung() {
    const tbody = document.getElementById("admin-users-tbody");
    if (!tbody) return;

    const tuKhoa = getTuKhoaTimKiem();
    const dsUser = !tuKhoa
        ? tatCaNguoiDung
        : tatCaNguoiDung.filter((u) => {
            const ten = (u.username || "").toLowerCase();
            const email = (u.email || "").toLowerCase();
            const sdt = (u.phone || "").toLowerCase();
            const role = (u.role || "user").toLowerCase();
            return ten.includes(tuKhoa) || email.includes(tuKhoa) || sdt.includes(tuKhoa) || role.includes(tuKhoa);
        });

    if (dsUser.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="text-center text-muted py-4">Không có tài khoản phù hợp.</td></tr>`;
        return;
    }

    tbody.innerHTML = dsUser.map((u) => {
        const matKhauGoc = u.encryptedPassword ? giaiMaMatKhau(u.encryptedPassword) : "(Chưa lưu)";
        const role = u.role || "user";
        const badgeClass = role === "admin" ? "bg-danger" : "bg-secondary";
        const nutDoiQuyen = u.id === currentAdminUid
            ? `<span class="text-muted small">(Bạn)</span>`
            : `<button type="button" class="btn btn-sm btn-outline-dark btn-toggle-role" data-uid="${u.id}" data-role="${role}">
                    ${role === "admin" ? "Hạ xuống User" : "Cấp Admin"}
               </button>`;

        return `
            <tr>
                <td class="fw-semibold">${u.username || "Chưa đặt tên"}</td>
                <td>${u.email || ""}</td>
                <td>${u.phone || "—"}</td>
                <td>
                    <code class="user-pass-text me-2" data-real-pass="${String(matKhauGoc).replace(/"/g, "&quot;")}">••••••••</code>
                    <button type="button" class="btn btn-sm btn-outline-secondary py-0 px-2 btn-show-user-pass">Hiện</button>
                </td>
                <td><span class="badge ${badgeClass}">${role.toUpperCase()}</span></td>
                <td>${nutDoiQuyen}</td>
            </tr>
        `;
    }).join("");

    tbody.querySelectorAll(".btn-show-user-pass").forEach((btn) => {
        let dangHien = false;
        btn.onclick = () => {
            const codeEl = btn.previousElementSibling;
            dangHien = !dangHien;
            codeEl.textContent = dangHien ? codeEl.dataset.realPass : "••••••••";
            btn.textContent = dangHien ? "Ẩn" : "Hiện";
        };
    });

    tbody.querySelectorAll(".btn-toggle-role").forEach((btn) => {
        btn.onclick = async () => {
            const uid = btn.dataset.uid;
            const roleCu = btn.dataset.role;
            const roleMoi = roleCu === "admin" ? "user" : "admin";

            if (!confirm(`Đổi quyền tài khoản này thành "${roleMoi.toUpperCase()}"?`)) return;

            btn.disabled = true;
            try {
                await updateDoc(doc(db, "users", uid), { role: roleMoi });
                await taiDanhSachNguoiDung();
            } catch (err) {
                console.error("Lỗi đổi quyền:", err);
                btn.disabled = false;
                alert("Lỗi đổi quyền: " + err.message);
            }
        };
    });
}

// 3. Hiển thị sản phẩm kèm (dung lượng) & bật/tắt hiển thị (true / false)
function taoDongSanPhamAdmin(sp) {
    const dangHien = sp.hienThi !== false;
    const anhDaiDien = sp.image || sp.thumbnails?.[0] || "./img/ip17-thg-purple.webp";
    const tenGoc = sp.title || sp.id;
    const dungLuong = layDungLuong(sp);
    const tenCoDungLuong = dungLuong && !new RegExp(`\\b${dungLuong}\\b`, "i").test(tenGoc)
        ? `${tenGoc} (${dungLuong})`
        : tenGoc;

    return `
        <tr>
            <td>
                <img src="${anh(anhDaiDien)}" alt="${tenCoDungLuong}" class="admin-product-thumb">
            </td>
            <td>
                <div class="fw-semibold">${tenCoDungLuong}</div>
                <div class="small text-muted">ID: ${sp.id}</div>
            </td>
            <td>${layDongMay(sp)}</td>
            <td>${dinhDangTien(sp.price)}</td>
            <td>
                <div class="d-flex align-items-center gap-2">
                    <div class="form-check form-switch m-0">
                        <input
                            class="form-check-input toggle-product-visibility"
                            type="checkbox"
                            role="switch"
                            data-id="${sp.id}"
                            ${dangHien ? "checked" : ""}
                        >
                    </div>
                    <span class="badge ${dangHien ? "bg-success-subtle text-success border border-success-subtle" : "bg-secondary-subtle text-secondary border"}">
                        ${dangHien ? "Đang hiện (true)" : "Đang ẩn (false)"}
                    </span>
                </div>
            </td>
        </tr>
    `;
}

function renderDanhSachSanPhamAdmin() {
    const tbody = document.getElementById("admin-products-tbody");
    if (!tbody) return;

    const tuKhoa = (document.getElementById("filter-product-search")?.value || "").trim().toLowerCase();
    const dongMay = document.getElementById("filter-product-series")?.value || "ALL";
    const trangThai = document.getElementById("filter-product-visibility")?.value || "ALL";

    const ketQua = danhSachSanPhamAdmin.filter((sp) => {
        const dungLuong = layDungLuong(sp).toLowerCase();
        const ten = `${sp.title || sp.id || ""} ${dungLuong} ${layDongMay(sp)}`.toLowerCase();
        const dangHien = sp.hienThi !== false;

        const khopTen = !tuKhoa || ten.includes(tuKhoa);
        const khopDong = dongMay === "ALL" || ten.includes(dongMay.toLowerCase());
        const khopTrangThai =
            trangThai === "ALL" ||
            (trangThai === "true" && dangHien) ||
            (trangThai === "false" && !dangHien);

        return khopTen && khopDong && khopTrangThai;
    });

    if (ketQua.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" class="text-center text-muted py-4">Không có sản phẩm nào khớp bộ lọc.</td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = ketQua.map(taoDongSanPhamAdmin).join("");

    tbody.querySelectorAll(".toggle-product-visibility").forEach((switchEl) => {
        switchEl.addEventListener("change", async (e) => {
            const id = e.target.dataset.id;
            const giaTriMoi = e.target.checked;
            e.target.disabled = true;

            try {
                await updateDoc(doc(db, "products", id), { hienThi: giaTriMoi });
                const item = danhSachSanPhamAdmin.find((x) => x.id === id);
                if (item) item.hienThi = giaTriMoi;
                renderDanhSachSanPhamAdmin();
            } catch (err) {
                console.error("Lỗi cập nhật trạng thái hiển thị:", err);
                alert("Không cập nhật được trạng thái hiển thị: " + err.message);
                e.target.checked = !giaTriMoi;
                e.target.disabled = false;
            }
        });
    });
}

async function taiDanhSachSanPhamAdmin() {
    const tbody = document.getElementById("admin-products-tbody");
    if (!tbody) return;

    try {
        const snap = await getDocs(collection(db, "products"));
        danhSachSanPhamAdmin = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        renderDanhSachSanPhamAdmin();
    } catch (err) {
        console.error("Lỗi tải sản phẩm:", err);
        tbody.innerHTML = `
            <tr>
                <td colspan="5" class="text-center text-danger py-4">Lỗi tải danh sách sản phẩm: ${err.message}</td>
            </tr>
        `;
    }
}

function ganSuKienAdmin() {
    if (daGanSuKien) return;
    daGanSuKien = true;

    document.getElementById("filter-order-status")?.addEventListener("change", renderBangDonHang);
    document.getElementById("search-input")?.addEventListener("input", () => {
        renderBangDonHang();
        renderBangNguoiDung();
    });
    document.getElementById("search-form")?.addEventListener("submit", (e) => e.preventDefault());

    document.getElementById("filter-product-search")?.addEventListener("input", renderDanhSachSanPhamAdmin);
    document.getElementById("filter-product-series")?.addEventListener("change", renderDanhSachSanPhamAdmin);
    document.getElementById("filter-product-visibility")?.addEventListener("change", renderDanhSachSanPhamAdmin);

    document.getElementById("btn-admin-logout")?.addEventListener("click", async () => {
        await signOut(auth);
        window.location.href = trang("login.html");
    });
}

// 4. Kiểm tra quyền Admin ngay khi mở trang
onAuthStateChanged(auth, async (user) => {
    ganSuKienAdmin();

    if (!user) {
        alert("Vui lòng đăng nhập bằng tài khoản Admin!");
        window.location.href = trang("login.html");
        return;
    }

    try {
        const snap = await getDoc(doc(db, "users", user.uid));
        const data = snap.exists() ? snap.data() : {};

        if (data.role !== "admin") {
            alert("Tài khoản của bạn không có quyền truy cập trang Quản trị!");
            window.location.href = trang("index.html");
            return;
        }

        currentAdminUid = user.uid;
        const greetingEl = document.getElementById("admin-greeting");
        if (greetingEl) greetingEl.textContent = `Xin chào, ${data.username || user.email}`;

        await Promise.all([
            taiDanhSachDonHang(),
            taiDanhSachNguoiDung(),
            taiDanhSachSanPhamAdmin()
        ]);
    } catch (err) {
        console.error("Lỗi xác thực admin:", err);
        alert("Không kiểm tra được quyền Admin: " + err.message);
    }
});