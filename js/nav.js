import { auth } from "./fire.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";

const db = getFirestore(auth.app);
const accountMenu = document.getElementById("account-menu");

async function layRoleUser(user) {
    try {
        const snap = await getDoc(doc(db, "users", user.uid));
        return snap.exists() ? (snap.data().role || "user") : "user";
    } catch (err) {
        console.error("Lỗi lấy role:", err);
        return "user";
    }
}

function setHienThiGioHang(hienThi) {
    // Tìm link hoặc nút liên quan tới giỏ hàng trên navbar
    const elements = document.querySelectorAll(
        'a[href*="../cart.html"], [data-cart-btn], #cart-btn, #btn-cart'
    );

    elements.forEach((el) => {
        const target = el.closest("li.nav-item") || el;
        if (hienThi) {
            target.classList.remove("d-none");
            target.style.removeProperty("display");
        } else {
            target.classList.add("d-none");
            target.style.setProperty("display", "none", "important");
        }
    });
}

onAuthStateChanged(auth, async (user) => {
    if (!accountMenu) return;

    if (user) {
        const role = await layRoleUser(user);

        if (role === "admin") {
            // Admin trên trang chủ/trang user: ẩn giỏ hàng, bỏ trang cá nhân, giữ trang quản trị + đăng nhập + đăng xuất
            setHienThiGioHang(false);

            accountMenu.innerHTML = `
                <li><span class="dropdown-item-text fw-bold text-muted small">${user.email} (Admin)</span></li>
                <li><hr class="dropdown-divider"></li>
                <li><a class="dropdown-item fw-semibold" href="../admin.html">Trang quản trị</a></li>
                <li><button class="dropdown-item text-danger" id="btn-logout">Đăng xuất</button></li>
            `;
        } else {
            // User thường: hiện giỏ hàng đầy đủ
            setHienThiGioHang(true);

            accountMenu.innerHTML = `
                <li><span class="dropdown-item-text fw-bold text-muted small">${user.email}</span></li>
                <li><hr class="dropdown-divider"></li>
                <li><a class="dropdown-item" href="../profile.html">Trang cá nhân</a></li>
                <li><button class="dropdown-item text-danger" id="btn-logout">Đăng xuất</button></li>
            `;
        }

        document.getElementById("btn-logout")?.addEventListener("click", async () => {
            try {
                await signOut(auth);
                alert("Đăng xuất thành công!");
                window.location.reload();
            } catch (error) {
                console.error("Lỗi đăng xuất:", error);
            }
        });
    } else {
        // Chưa đăng nhập: hiện giỏ hàng bình thường
        setHienThiGioHang(true);

        accountMenu.innerHTML = `
            <li><a class="dropdown-item" href="../login.html">Đăng nhập</a></li>
            <li><a class="dropdown-item" href="../sign-up.html">Đăng ký</a></li>
        `;
    }
});