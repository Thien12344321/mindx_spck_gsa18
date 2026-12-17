import { initializeApp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

let dbProducts = [];
let hiddenIds = new Set();
let daTaiXong = false;

const ANH_MAC_DINH = "img/ip17-thg-purple.webp";

// File này nằm trong js/ nên "../" là thư mục gốc của project
const trang = (ten) => new URL("../" + ten, import.meta.url).href;

// Bỏ dấu, chữ thường, "đ" -> "d", "256 GB" -> "256gb"
function chuanHoa(str = "") {
    return String(str)
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/(\d+)\s*(gb|tb)\b/g, "$1$2")
        .replace(/\s+/g, " ")
        .trim();
}

// Khớp khi có đủ tất cả các từ, không cần đúng thứ tự
function khopTuKhoa(text, key) {
    return key.split(" ").every((tu) => text.includes(tu));
}

// Chặn ký tự đặc biệt trước khi đưa vào innerHTML
function antoan(str = "") {
    return String(str).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

function layDuongDanChiTiet(id) {
    return trang(`detail/product-detail.html?id=${encodeURIComponent(id)}`);
}

function layDuongDanAnh(src = "") {
    if (!src) return trang(ANH_MAC_DINH);
    if (src.startsWith("http") || src.startsWith("data:")) return src;
    return trang(String(src).replace(/^(\.\.\/|\.\/|\/)+/, ""));
}

async function taiDuLieuTimKiem() {
    try {
        const snap = await getDocs(collection(db, "products"));
        dbProducts = [];
        hiddenIds = new Set();

        snap.forEach((docSnap) => {
            const data = docSnap.data() || {};
            if (data.hienThi === false) {
                hiddenIds.add(docSnap.id);
                return;
            }
            dbProducts.push({
                id: docSnap.id,
                title: data.title || docSnap.id,
                price: data.price || "",
                image: data.image || data.thumbnails?.[0] || ""
            });
        });
    } catch (err) {
        console.warn("Lỗi tải products cho search:", err);
    }
}

function layUngVienTuDom() {
    const cards = Array.from(document.querySelectorAll(".product-grid .product-card"));
    return cards
        .filter((card) => {
            const pid = (card.dataset.productId || "").trim();
            return card.dataset.hiddenByAdmin !== "true" && !(pid && hiddenIds.has(pid));
        })
        .map((card) => {
            const href = card.getAttribute("href") || "";
            const matchId = href.match(/[?&]id=([^&]+)/);
            const id = (card.dataset.productId || (matchId ? decodeURIComponent(matchId[1]) : "")).trim();
            const title = (card.querySelector("h3")?.textContent || id).trim();
            const price = (card.querySelector(".price-current")?.textContent || "").trim();
            const imgEl = card.querySelector("img");
            const image = imgEl?.src || trang(ANH_MAC_DINH);
            return {
                id,
                title,
                price,
                image,
                href: href || layDuongDanChiTiet(id),
                searchText: chuanHoa(`${id} ${title} ${card.textContent || ""}`)
            };
        });
}

function locCardTrenTrang(key) {
    const grid = document.querySelector(".product-grid");
    const cards = Array.from(document.querySelectorAll(".product-grid .product-card"));
    if (!grid || !cards.length) return;

    let count = 0;
    cards.forEach((card) => {
        const pid = (card.dataset.productId || "").trim();
        if (card.dataset.hiddenByAdmin === "true" || (pid && hiddenIds.has(pid))) {
            card.style.display = "none";
            return;
        }
        const match = !key || khopTuKhoa(chuanHoa(`${pid} ${card.textContent || ""}`), key);
        card.style.display = match ? "" : "none";
        if (match) count++;
    });

    let emptyBox = document.getElementById("search-empty-box");
    if (!emptyBox) {
        emptyBox = document.createElement("div");
        emptyBox.id = "search-empty-box";
        emptyBox.className = "text-center py-5 text-muted fw-semibold";
        emptyBox.style.display = "none";
        emptyBox.textContent = "Không tìm thấy sản phẩm phù hợp.";
        grid.insertAdjacentElement("afterend", emptyBox);
    }

    if (key && count === 0) {
        grid.style.display = "none";
        emptyBox.style.display = "block";
    } else {
        grid.style.display = "";
        emptyBox.style.display = "none";
    }
}

function renderDropdown(tuKhoa) {
    const dropdown = document.getElementById("search-dropdown");
    if (!dropdown) return;

    const key = chuanHoa(tuKhoa);
    if (!key) {
        dropdown.style.display = "none";
        dropdown.innerHTML = "";
        return;
    }

    const domItems = layUngVienTuDom();
    const mergedMap = new Map();

    domItems.forEach((item) => {
        if (item.id) mergedMap.set(item.id, item);
    });

    dbProducts.forEach((p) => {
        if (!mergedMap.has(p.id)) {
            mergedMap.set(p.id, {
                id: p.id,
                title: p.title,
                price: typeof p.price === "number" ? p.price.toLocaleString("vi-VN") + "đ" : (p.price || ""),
                image: layDuongDanAnh(p.image),
                href: layDuongDanChiTiet(p.id),
                searchText: chuanHoa(`${p.id} ${p.title}`)
            });
        }
    });

    // Sản phẩm có tên bắt đầu bằng từ khóa được xếp lên trước
    const diem = (item) => (chuanHoa(item.title).startsWith(key) ? 0 : chuanHoa(item.title).includes(key) ? 1 : 2);

    const matches = Array.from(mergedMap.values())
        .filter((item) => khopTuKhoa(item.searchText, key))
        .sort((a, b) => diem(a) - diem(b))
        .slice(0, 6);

    if (!matches.length) {
        const thongBao = daTaiXong ? "Không tìm thấy sản phẩm nào" : "Đang tìm...";
        dropdown.innerHTML = `<div class="p-3 text-muted small text-center">${thongBao}</div>`;
        dropdown.style.display = "block";
        return;
    }

    dropdown.innerHTML = matches
        .map(
            (item) => `
            <a href="${antoan(item.href)}" class="search-item d-flex align-items-center gap-3 p-2 px-3 text-decoration-none text-dark border-bottom">
                <img src="${antoan(item.image)}" alt="${antoan(item.title)}" style="width:42px;height:42px;object-fit:contain;flex-shrink:0;">
                <div class="flex-grow-1 min-w-0">
                    <div class="fw-semibold small text-truncate">${antoan(item.title)}</div>
                    ${item.price ? `<div class="text-danger small fw-bold">${antoan(item.price)}</div>` : ""}
                </div>
            </a>
        `
        )
        .join("");
    dropdown.style.display = "block";
}

function initSearch() {
    const form = document.getElementById("search-form");
    const input = document.getElementById("search-input");
    const dropdown = document.getElementById("search-dropdown");
    if (!input) return;

    let viTri = -1; // kết quả đang chọn bằng phím mũi tên
    let hen;

    const xuLy = () => {
        const raw = input.value.trim();
        viTri = -1;
        locCardTrenTrang(chuanHoa(raw));
        renderDropdown(raw);
    };

    const dong = () => {
        if (dropdown) dropdown.style.display = "none";
    };

    // Chờ ngừng gõ một chút rồi mới tìm
    input.addEventListener("input", () => {
        clearTimeout(hen);
        hen = setTimeout(xuLy, 150);
    });

    input.addEventListener("focus", () => {
        if (input.value.trim()) renderDropdown(input.value.trim());
    });

    input.addEventListener("keydown", (e) => {
        if (e.key === "Escape") return dong();
        if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;

        const items = dropdown?.querySelectorAll(".search-item");
        if (!items?.length) return;
        e.preventDefault();

        const buoc = e.key === "ArrowDown" ? 1 : -1;
        viTri = viTri < 0 && buoc < 0 ? items.length - 1 : (viTri + buoc + items.length) % items.length;
        items.forEach((el, i) => el.classList.toggle("bg-light", i === viTri));
        items[viTri].scrollIntoView({ block: "nearest" });
    });

    // Enter: mở kết quả đang chọn; trang không có lưới sản phẩm thì mở kết quả đầu
    form?.addEventListener("submit", (e) => {
        e.preventDefault();
        clearTimeout(hen);
        const items = dropdown?.querySelectorAll(".search-item") || [];
        const chon = items[viTri] || (document.querySelector(".product-grid") ? null : items[0]);
        if (chon) {
            window.location.href = chon.href;
            return;
        }
        xuLy();
    });

    document.addEventListener("click", (e) => {
        if (!form?.contains(e.target)) dong();
    });

    taiDuLieuTimKiem().then(() => {
        daTaiXong = true;
        if (input.value.trim()) xuLy();
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSearch);
} else {
    initSearch();
}