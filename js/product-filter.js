// =====================================================================
//  LỌC SẢN PHẨM THEO DỮ LIỆU FIRESTORE
//  Ý tưởng chính: KHÔNG đoán từ tên máy nữa, mà đọc thẳng các field
//  mình đã thêm vào Firestore:
//      ready: true/false
//      isNew: true/false
//      filterSpecs: { storage: [], ram: [], camera: [], screen: [], refresh: [] }
// =====================================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);


// ---------------------------------------------------------------------
// 1. BIẾN LƯU DỮ LIỆU
// ---------------------------------------------------------------------

// Lưu toàn bộ sản phẩm lấy từ Firestore.
// Tra theo id (vd "17pro-256") hoặc theo tên máy (vd "iphone 17 pro")
let firestoreProductsById = new Map();
let firestoreProductsByTitle = new Map();

// Lưu những gì người dùng đang chọn trên bộ lọc.
// Dùng Set để thêm/xóa giá trị cho dễ và không bị trùng.
const state = {
    readyOnly: false,   // đang bấm "Sẵn hàng" hay không
    newOnly: false,     // đang bấm "Hàng mới về" hay không
    storage: new Set(), // các bộ nhớ đã chọn, vd "256 GB"
    ram: new Set(),     // các RAM đã chọn, vd "8 GB"
    camera: new Set(),  // các tính năng camera đã chọn
    screen: new Set(),  // kiểu màn hình đã chọn
    refresh: new Set()  // tần số quét đã chọn
};


// ---------------------------------------------------------------------
// 2. HÀM HỖ TRỢ (nhỏ, dễ hiểu)
// ---------------------------------------------------------------------

// Bỏ dấu tiếng Việt + chữ thường. Dùng để so sánh TÊN máy.
// "iPhone 17 Pro" -> "iphone 17 pro"
function chuanHoa(text = "") {
    return String(text)
        .toLowerCase()
        .normalize("NFD")                  // tách dấu ra khỏi chữ
        .replace(/[̀-ͯ]/g, "")   // xóa dấu
        .replace(/\s+/g, " ")              // nhiều khoảng trắng -> 1
        .trim();
}

// Chuẩn hóa GIÁ TRỊ bộ lọc: chữ thường + bỏ hết khoảng trắng.
// Nhờ vậy "256 GB", "256GB", "256 gb" đều thành "256gb" -> so sánh không bị lệch.
function chuanHoaGiaTri(value = "") {
    return String(value).toLowerCase().replace(/\s+/g, "");
}

// Lấy 1 danh sách trong filterSpecs của sản phẩm, đã chuẩn hóa.
// Ví dụ layDanhSach(docData, "storage") -> ["256gb", "512gb", "1tb"]
// Nếu sản phẩm chưa có dữ liệu thì trả về mảng rỗng (không bị lỗi).
function layDanhSach(docData, tenNhom) {
    const filterSpecs = docData.filterSpecs;

    // chưa có filterSpecs -> trả mảng rỗng
    if (!filterSpecs) return [];

    const danhSach = filterSpecs[tenNhom];

    // field đó không tồn tại hoặc không phải mảng -> trả mảng rỗng
    if (!Array.isArray(danhSach)) return [];

    // đổi từng phần tử sang dạng đã chuẩn hóa
    const ketQua = [];
    for (const item of danhSach) {
        ketQua.push(chuanHoaGiaTri(item));
    }
    return ketQua;
}

// Kiểm tra: máy có ÍT NHẤT MỘT giá trị người dùng đã chọn không? (logic "HOẶC")
// Ví dụ chọn "256 GB" và "512 GB" -> máy có 1 trong 2 là được.
function coItNhatMot(daChon, duLieuMay) {
    for (const giaTri of daChon) {
        if (duLieuMay.includes(chuanHoaGiaTri(giaTri))) {
            return true;
        }
    }
    return false;
}

// Kiểm tra: máy có ĐỦ TẤT CẢ giá trị người dùng đã chọn không? (logic "VÀ")
// Dùng cho camera: chọn "Chụp macro" + "Chụp đêm" -> máy phải có cả 2.
function coTatCa(daChon, duLieuMay) {
    for (const giaTri of daChon) {
        if (!duLieuMay.includes(chuanHoaGiaTri(giaTri))) {
            return false; // thiếu 1 cái là loại luôn
        }
    }
    return true;
}


// Mỗi card trên trang danh sách là 1 PHIÊN BẢN bộ nhớ riêng (vd 17pro-256 và 17pro-512
// là 2 card khác nhau). Nên khi lọc bộ nhớ phải lấy bộ nhớ của CHÍNH card đó,
// không lấy cả danh sách [256, 512, 1TB] trong Firestore (nếu không chọn "256 GB"
// thì card 512GB cũng hiện ra).
// Cách lấy: trong <div class="card-specs"> có các <span>: 6.3" | 12GB | 512GB
// -> span cuối cùng khớp dạng "số + GB/TB" chính là bộ nhớ (RAM đứng trước nó).
function layBoNhoTuCard(card) {
    const cacSpan = card.querySelectorAll(".card-specs span");
    let boNho = "";

    for (const span of cacSpan) {
        const text = span.textContent.trim();
        // khớp "512GB", "1TB", "256 GB"...
        if (/^\d+\s*(gb|tb)$/i.test(text)) {
            boNho = text; // cứ gặp là ghi đè -> cuối cùng giữ cái cuối (bộ nhớ)
        }
    }
    return boNho; // không tìm thấy thì trả về chuỗi rỗng
}


// ---------------------------------------------------------------------
// 3. TẢI DỮ LIỆU TỪ FIRESTORE
// ---------------------------------------------------------------------

async function taiDuLieuFirestore() {
    try {
        const snap = await getDocs(collection(db, "products"));

        snap.forEach((docSnap) => {
            const data = docSnap.data();

            // lưu theo id của document
            firestoreProductsById.set(docSnap.id, data);

            // lưu thêm theo tên máy (phòng khi card không có data-product-id)
            if (data.title) {
                firestoreProductsByTitle.set(chuanHoa(data.title), data);
            }
        });
    } catch (err) {
        console.error("Lỗi đọc products từ Firestore:", err);
    }
}


// ---------------------------------------------------------------------
// 4. KIỂM TRA 1 MÁY CÓ PHÙ HỢP BỘ LỌC KHÔNG
// ---------------------------------------------------------------------
// Trả về true  -> hiện máy này
// Trả về false -> ẩn máy này
// Cách làm: kiểm tra lần lượt từng điều kiện, sai điều kiện nào là return false ngay.
function mayPhuHopBoLoc(docData, card) {

    // --- Nút "Sẵn hàng" ---
    // Đang bật lọc mà máy không phải ready: true -> loại
    if (state.readyOnly && docData.ready !== true) {
        return false;
    }

    // --- Nút "Hàng mới về" ---
    if (state.newOnly && docData.isNew !== true) {
        return false;
    }

    // --- Bộ nhớ trong --- (chọn nhiều -> chỉ cần có 1 cái)
    if (state.storage.size > 0) {
        // ưu tiên bộ nhớ ghi trên card; không có thì mới dùng danh sách trong Firestore
        const boNhoCard = layBoNhoTuCard(card);
        let duLieuMay = [];
        if (boNhoCard) {
            duLieuMay = [chuanHoaGiaTri(boNhoCard)];
        } else {
            duLieuMay = layDanhSach(docData, "storage");
        }
        if (!coItNhatMot(state.storage, duLieuMay)) return false;
    }

    // --- RAM ---
    if (state.ram.size > 0) {
        const duLieuMay = layDanhSach(docData, "ram");
        if (!coItNhatMot(state.ram, duLieuMay)) return false;
    }

    // --- Tính năng camera --- (chọn nhiều -> máy phải có TẤT CẢ)
    // Muốn đổi thành "có 1 cái là được" thì thay coTatCa bằng coItNhatMot
    if (state.camera.size > 0) {
        const duLieuMay = layDanhSach(docData, "camera");
        if (!coTatCa(state.camera, duLieuMay)) return false;
    }

    // --- Kiểu màn hình ---
    if (state.screen.size > 0) {
        const duLieuMay = layDanhSach(docData, "screen");
        if (!coItNhatMot(state.screen, duLieuMay)) return false;
    }

    // --- Tần số quét ---
    if (state.refresh.size > 0) {
        const duLieuMay = layDanhSach(docData, "refresh");
        if (!coItNhatMot(state.refresh, duLieuMay)) return false;
    }

    // Qua hết các điều kiện -> máy phù hợp
    return true;
}


// ---------------------------------------------------------------------
// 5. HỘP "KHÔNG CÓ KẾT QUẢ"
// ---------------------------------------------------------------------

function damBaoEmptyBox(grid) {
    // tìm xem hộp này đã được tạo chưa
    let emptyBox = grid.parentElement?.querySelector("#filter-empty-state");

    // chưa có thì tạo mới
    if (!emptyBox) {
        emptyBox = document.createElement("div");
        emptyBox.id = "filter-empty-state";
        emptyBox.className = "text-center py-5 my-3 w-100";
        emptyBox.style.display = "none";
        emptyBox.innerHTML = `
            <p class="fw-semibold fs-5 text-muted mb-3">Không có kết quả phù hợp</p>
            <button type="button" class="btn btn-outline-dark btn-sm" id="btn-reset-filter-empty">
                Đặt lại bộ lọc
            </button>
        `;
        // chèn ngay sau lưới sản phẩm
        grid.insertAdjacentElement("afterend", emptyBox);

        // bấm "Đặt lại bộ lọc" thì reset
        emptyBox.querySelector("#btn-reset-filter-empty")?.addEventListener("click", () => {
            resetTatCaBoLoc();
        });
    }
    return emptyBox;
}


// ---------------------------------------------------------------------
// 6. ÁP DỤNG BỘ LỌC LÊN DANH SÁCH SẢN PHẨM
// ---------------------------------------------------------------------

function apDungBoLoc() {
    // Chỉ lấy lưới sản phẩm chính (không đụng tới #related-products-grid)
    const grid = document.querySelector(".product-grid");
    if (!grid) return;

    const cards = grid.querySelectorAll(".product-card");
    const emptyBox = damBaoEmptyBox(grid);
    let soHienThi = 0;

    for (const card of cards) {

        // Máy bị admin ẩn (product-visibility.js) thì luôn giữ ẩn
        if (card.dataset.hiddenByAdmin === "true") {
            card.style.display = "none";
            continue; // bỏ qua, sang card tiếp theo
        }

        // Tìm dữ liệu Firestore của card này:
        // ưu tiên theo id, không có thì tìm theo tên máy
        const pid = card.dataset.productId || "";
        const tenMay = chuanHoa(card.querySelector("h3")?.textContent || "");
        const docData = firestoreProductsById.get(pid)
            || firestoreProductsByTitle.get(tenMay)
            || {};

        // Hỏi xem máy này có phù hợp không rồi ẩn/hiện
        if (mayPhuHopBoLoc(docData, card)) {
            card.style.display = "";      // hiện (trả về mặc định)
            soHienThi++;
        } else {
            card.style.display = "none";  // ẩn
        }
    }

    // Không có máy nào -> ẩn lưới, hiện hộp "không có kết quả"
    if (soHienThi === 0) {
        grid.style.display = "none";
        emptyBox.style.display = "block";
    } else {
        grid.style.display = "";
        emptyBox.style.display = "none";
    }
}


// ---------------------------------------------------------------------
// 7. RESET BỘ LỌC
// ---------------------------------------------------------------------

function resetTatCaBoLoc() {
    // xóa hết lựa chọn trong state
    state.readyOnly = false;
    state.newOnly = false;
    state.storage.clear();
    state.ram.clear();
    state.camera.clear();
    state.screen.clear();
    state.refresh.clear();

    // bỏ trạng thái "active" (đang bấm) trên các nút
    const nutDangChon = document.querySelectorAll(".btn-spec-option.active");
    for (const btn of nutDangChon) {
        btn.classList.remove("active");
    }

    const nutNhanh = document.querySelectorAll(
        '.btn-criterion-gray[data-criterion="ready"], .btn-criterion-gray[data-criterion="new"]'
    );
    for (const btn of nutNhanh) {
        btn.classList.remove("active");
    }

    apDungBoLoc();
}


// ---------------------------------------------------------------------
// 8. GẮN SỰ KIỆN CLICK CHO CÁC NÚT
// ---------------------------------------------------------------------

function ganSuKienBoLoc() {

    // Nút "Bộ lọc" (reset)
    document.querySelector('[data-criterion="reset"]')
        ?.addEventListener("click", resetTatCaBoLoc);

    // Nút "Sẵn hàng": bấm lần 1 bật, bấm lần 2 tắt
    document.querySelector('[data-criterion="ready"]')?.addEventListener("click", (e) => {
        state.readyOnly = !state.readyOnly;                       // đảo true <-> false
        e.currentTarget.classList.toggle("active", state.readyOnly);
        apDungBoLoc();                                            // lọc ngay
    });

    // Nút "Hàng mới về": làm tương tự
    document.querySelector('[data-criterion="new"]')?.addEventListener("click", (e) => {
        state.newOnly = !state.newOnly;
        e.currentTarget.classList.toggle("active", state.newOnly);
        apDungBoLoc();
    });

    // Các nút trong dropdown (Bộ nhớ, RAM, Camera, Màn hình, Tần số quét)
    // Mỗi dropdown là 1 ".spec-buttons-grid" có data-group="storage" / "ram" / ...
    const cacNhom = document.querySelectorAll(".spec-buttons-grid");

    for (const groupEl of cacNhom) {
        const tenNhom = groupEl.dataset.group;   // vd "storage"
        const tapDaChon = state[tenNhom];        // vd state.storage (cái Set)

        // tên nhóm lạ (không có trong state) thì bỏ qua
        if (!tapDaChon) continue;

        const cacNut = groupEl.querySelectorAll(".btn-spec-option");

        for (const btn of cacNut) {
            const giaTri = btn.dataset.value || btn.textContent.trim();

            btn.addEventListener("click", () => {
                if (tapDaChon.has(giaTri)) {
                    // đang chọn -> bấm lại thì bỏ chọn
                    tapDaChon.delete(giaTri);
                    btn.classList.remove("active");
                } else {
                    // chưa chọn -> thêm vào
                    tapDaChon.add(giaTri);
                    btn.classList.add("active");
                }
                // Chưa lọc ngay, đợi người dùng bấm "Xem kết quả"
            });
        }
    }

    // Nút "Xem kết quả" trong từng dropdown
    const cacNutXemKetQua = document.querySelectorAll(".filter-spec-menu .btn-action-submit");

    for (const submitBtn of cacNutXemKetQua) {
        submitBtn.addEventListener("click", (e) => {
            e.preventDefault();
            apDungBoLoc(); // lọc

            // đóng dropdown lại
            const dropdownEl = submitBtn.closest(".dropdown");
            const toggleEl = dropdownEl?.querySelector('[data-bs-toggle="dropdown"]');
            if (toggleEl && window.bootstrap?.Dropdown) {
                window.bootstrap.Dropdown.getOrCreateInstance(toggleEl).hide();
            }
        });
    }
}


// ---------------------------------------------------------------------
// 9. KHỞI CHẠY
// ---------------------------------------------------------------------

async function khoiChay() {
    ganSuKienBoLoc();             // 1. gắn sự kiện click trước
    await taiDuLieuFirestore();   // 2. chờ tải dữ liệu xong
    apDungBoLoc();                // 3. áp dụng bộ lọc lần đầu
}

// Chạy khi trang đã load xong
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", khoiChay);
} else {
    khoiChay();
}