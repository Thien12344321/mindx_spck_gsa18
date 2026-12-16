import { initializeApp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js";
import {
    getFirestore,
    collection,
    getDocs,
    doc,
    updateDoc
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

let danhSachSanPham = [];

function dinhDangGia(gia) {
    if (gia === undefined || gia === null || gia === "") return "Đang cập nhật";
    if (typeof gia === "number") return gia.toLocaleString("vi-VN") + "đ";
    return String(gia);
}

function taoDongSanPham(sp) {
    const dangHien = sp.hienThi !== false;
    const anhDaiDien = sp.image || sp.thumbnails?.[0] || "./img/ip17-thg-purple.webp";
    const tenSp = sp.title || sp.id;
    const dongMay = sp.category || sp.series || "iPhone";
    const giaThamKhao = dinhDangGia(sp.price || sp.storages?.[0]?.price);

    return `
        <tr>
            <td>
                <img src="${anhDaiDien}" alt="${tenSp}" class="admin-product-thumb">
            </td>
            <td class="fw-semibold">${tenSp}</td>
            <td>${dongMay}</td>
            <td>${giaThamKhao}</td>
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

function renderBangSanPham() {
    const tbody = document.getElementById("admin-products-tbody");
    if (!tbody) return;

    const tuKhoa = (document.getElementById("filter-product-search")?.value || "").trim().toLowerCase();
    const dongMay = document.getElementById("filter-product-series")?.value || "ALL";
    const trangThai = document.getElementById("filter-product-visibility")?.value || "ALL";

    const ketQua = danhSachSanPham.filter((sp) => {
        const ten = String(sp.title || sp.id || "").toLowerCase();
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

    tbody.innerHTML = ketQua.map(taoDongSanPham).join("");

    tbody.querySelectorAll(".toggle-product-visibility").forEach((switchEl) => {
        switchEl.addEventListener("change", async (e) => {
            const id = e.target.dataset.id;
            const giaTriMoi = e.target.checked;
            const spGoc = danhSachSanPham.find((x) => x.id === id);

            try {
                // Cập nhật cho sản phẩm được chọn và các bản cùng tên (nếu có)
                const cacSpCungTen = danhSachSanPham.filter(
                    (x) => x.id === id || (spGoc?.title && x.title === spGoc.title)
                );

                await Promise.all(
                    cacSpCungTen.map((item) =>
                        updateDoc(doc(db, "products", item.id), { hienThi: giaTriMoi })
                    )
                );

                cacSpCungTen.forEach((item) => {
                    item.hienThi = giaTriMoi;
                });

                renderBangSanPham();
            } catch (err) {
                console.error("Lỗi cập nhật hienThi:", err);
                e.target.checked = !giaTriMoi;
                alert("Không cập nhật được trạng thái hiển thị: " + err.message);
            }
        });
    });
}

async function taiSanPhamAdmin() {
    const tbody = document.getElementById("admin-products-tbody");
    if (!tbody) return;

    try {
        const snap = await getDocs(collection(db, "products"));
        danhSachSanPham = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        renderBangSanPham();
    } catch (err) {
        console.error("Lỗi tải sản phẩm từ Firestore:", err);
        tbody.innerHTML = `
            <tr>
                <td colspan="5" class="text-center text-danger py-4">Lỗi tải sản phẩm: ${err.message}</td>
            </tr>
        `;
    }
}

function khoiTaoSuKien() {
    document.getElementById("filter-product-search")?.addEventListener("input", renderBangSanPham);
    document.getElementById("filter-product-series")?.addEventListener("change", renderBangSanPham);
    document.getElementById("filter-product-visibility")?.addEventListener("change", renderBangSanPham);
    document.getElementById("products-tab")?.addEventListener("shown.bs.tab", taiSanPhamAdmin);

    taiSanPhamAdmin();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", khoiTaoSuKien);
} else {
    khoiTaoSuKien();
}