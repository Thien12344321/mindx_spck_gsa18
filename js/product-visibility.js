import { initializeApp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

function chuanHoaTen(str = "") {
    return String(str)
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/\s+/g, " ")
        .trim();
}

function layIdTuHref(href = "") {
    try {
        const url = new URL(href, window.location.origin);
        return url.searchParams.get("id") || "";
    } catch {
        const match = String(href).match(/[?&]id=([^&]+)/);
        return match ? decodeURIComponent(match[1]) : "";
    }
}

async function apDungTrangThaiHienThi() {
    const cards = document.querySelectorAll(".product-card");
    if (!cards.length) return;

    try {
        const snap = await getDocs(collection(db, "products"));
        const hiddenIds = new Set();
        const hiddenTitles = new Set();

        snap.forEach((docSnap) => {
            const data = docSnap.data();
            if (data.hienThi === false) {
                hiddenIds.add(docSnap.id);
                if (data.id) hiddenIds.add(String(data.id));
                if (data.title) hiddenTitles.add(chuanHoaTen(data.title));
            }
        });

        cards.forEach((card) => {
            const pid =
                card.dataset.productId ||
                layIdTuHref(card.getAttribute("href") || "");
            const cardTitle = chuanHoaTen(card.querySelector("h3")?.textContent || "");

            const biAn =
                (pid && hiddenIds.has(pid)) ||
                (cardTitle && hiddenTitles.has(cardTitle));

            card.style.display = biAn ? "none" : "";
        });
    } catch (err) {
        console.error("Lỗi áp dụng trạng thái hiển thị sản phẩm:", err);
    }
}

apDungTrangThaiHienThi();