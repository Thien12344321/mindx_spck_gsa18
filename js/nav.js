import { auth } from "./fire.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";

const db = getFirestore(auth.app);
const accountMenu = document.getElementById("account-menu");

// File này nằm trong js/ nên "../" là thư mục gốc của project,
// dù trang đang mở ở ngoài cùng hay trong detail/
const trang = (ten) => new URL("../" + ten, import.meta.url).href;

async function layRoleUser(user) {
    try {
        const snap = await getDoc(doc(db, "users", user.uid));
        return snap.exists() ? (snap.data().role || "user") : "user";
    } catch (err) {
        console.error("Lỗi lấy role:", err);
        return "user";
    }
}

onAuthStateChanged(auth, async (user) => {
    if (!accountMenu) return;

    if (user) {
        const role = await layRoleUser(user);

        if (role === "admin") {
            accountMenu.innerHTML = `
                <li><span class="dropdown-item-text fw-bold text-muted small">${user.email} (Admin)</span></li>
                <li><hr class="dropdown-divider"></li>
                <li><a class="dropdown-item fw-semibold" href="${trang("admin.html")}">Trang quản trị</a></li>
                <li><button class="dropdown-item text-danger" id="btn-logout">Đăng xuất</button></li>
            `;
        } else {
            accountMenu.innerHTML = `
                <li><span class="dropdown-item-text fw-bold text-muted small">${user.email}</span></li>
                <li><hr class="dropdown-divider"></li>
                <li><a class="dropdown-item" href="${trang("profile.html")}">Trang cá nhân</a></li>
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
        accountMenu.innerHTML = `
            <li><a class="dropdown-item" href="${trang("login.html")}">Đăng nhập</a></li>
            <li><a class="dropdown-item" href="${trang("sign-up.html")}">Đăng ký</a></li>
        `;
    }
});