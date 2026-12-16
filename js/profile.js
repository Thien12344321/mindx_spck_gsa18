import { initializeApp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";
import {
    getFirestore,
    doc,
    getDoc,
    setDoc,
    collection,
    query,
    where,
    getDocs
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

function kiemTraSdtHopLe(sdt) {
    const clean = String(sdt || "").replace(/[\s.-]/g, "").trim();
    return /^0\d{8,10}$/.test(clean) ? clean : null;
}

function nenAnhThanhBase64(file, maxSize = 400, quality = 0.75) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (ev) => {
            const img = new Image();
            img.onload = () => {
                let width = img.width;
                let height = img.height;

                if (width > height && width > maxSize) {
                    height = Math.round((height * maxSize) / width);
                    width = maxSize;
                } else if (height >= width && height > maxSize) {
                    width = Math.round((width * maxSize) / height);
                    height = maxSize;
                }

                const canvas = document.createElement("canvas");
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext("2d");
                ctx.drawImage(img, 0, 0, width, height);

                resolve(canvas.toDataURL("image/jpeg", quality));
            };
            img.onerror = reject;
            img.src = ev.target.result;
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

function dinhDangTien(soTien) {
    return (Number(soTien) || 0).toLocaleString("vi-VN") + "đ";
}

async function taiThongTinCaNhan(user) {
    try {
        const nameEl = document.getElementById("user-name");
        const passEl = document.getElementById("user-password-display");
        const toggleBtn = document.getElementById("btn-toggle-password");
        const editBtn = document.querySelector(".btn-edit-profile");
        const metaItems = document.querySelectorAll(".profile-meta-list .meta-item");

        const userRef = doc(db, "users", user.uid);
        const snap = await getDoc(userRef);
        const data = snap.exists() ? snap.data() : {};

        const tenHienThi = data.username || user.displayName || "Người dùng iZone";
        const sdtHienThi = data.phone || "Chưa cập nhật";
        const emailHienThi = data.email || user.email || "";
        const diaChiHienThi = data.address || "Chưa cập nhật";

        if (nameEl) nameEl.textContent = tenHienThi;

        metaItems.forEach((item) => {
            const spans = item.querySelectorAll("span");
            if (spans.length < 2) return;
            const labelText = spans[1].textContent || "";

            if (labelText.includes("Điện thoại")) {
                spans[1].textContent = `Điện thoại: ${sdtHienThi}`;
            } else if (labelText.includes("Email")) {
                spans[1].textContent = `Email: ${emailHienThi}`;
            } else if (labelText.includes("Địa chỉ")) {
                spans[1].textContent = `Địa chỉ: ${diaChiHienThi}`;
            }
        });

        // Chỉ giữ dấu chấm tượng trưng, không cho xem mật khẩu thật
        if (passEl) passEl.textContent = "••••••••";
        if (toggleBtn) toggleBtn.remove();

        if (editBtn) {
            editBtn.onclick = async () => {
                const sdtNhap = prompt("Nhập số điện thoại mới (10 số, vd: 0912345678):", data.phone || "");
                if (sdtNhap === null) return;

                const sdtChuan = kiemTraSdtHopLe(sdtNhap);
                if (!sdtChuan) {
                    alert("Số điện thoại không hợp lệ! Vui lòng nhập 9 - 11 chữ số (ví dụ: 0912345678).");
                    return;
                }

                const diaChiMoi = prompt("Nhập địa chỉ nhận hàng:", data.address || "");
                if (diaChiMoi === null) return;

                const diaChiChuan = diaChiMoi.trim();
                if (!diaChiChuan) {
                    alert("Địa chỉ nhận hàng không được để trống!");
                    return;
                }

                try {
                    await setDoc(
                        userRef,
                        {
                            uid: user.uid,
                            email: emailHienThi,
                            username: tenHienThi,
                            phone: sdtChuan,
                            address: diaChiChuan
                        },
                        { merge: true }
                    );
                    alert("Đã cập nhật thông tin!");
                    await taiThongTinCaNhan(user);
                } catch (err) {
                    console.error("Lỗi cập nhật:", err);
                    alert("Cập nhật lỗi: " + err.message);
                }
            };
        }

        const avatarImg = document.getElementById("user-avatar");
        const changeAvatarBtn = document.getElementById("btn-change-avatar");
        const avatarInput = document.getElementById("input-avatar-file");

        if (avatarImg && data.avatar) {
            avatarImg.src = data.avatar;
        }

        if (changeAvatarBtn && avatarInput) {
            changeAvatarBtn.onclick = () => {
                avatarInput.click();
            };

            avatarInput.onchange = async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;

                if (!file.type.startsWith("image/")) {
                    alert("Vui lòng chọn đúng file ảnh!");
                    return;
                }

                try {
                    const avatarBase64 = await nenAnhThanhBase64(file, 400, 0.75);
                    await setDoc(
                        userRef,
                        {
                            uid: user.uid,
                            avatar: avatarBase64
                        },
                        { merge: true }
                    );

                    if (avatarImg) avatarImg.src = avatarBase64;
                    alert("Đã cập nhật ảnh đại diện!");
                } catch (err) {
                    console.error("Lỗi đổi ảnh đại diện:", err);
                    alert("Đổi ảnh lỗi: " + err.message);
                } finally {
                    avatarInput.value = "";
                }
            };
        }
    } catch (err) {
        console.error("Lỗi trong taiThongTinCaNhan:", err);
    }
}

async function taiLichSuDonHang(user) {
    const billsContainer = document.getElementById("bills-container");
    if (!billsContainer) return;

    try {
        const q = query(collection(db, "orders"), where("userId", "==", user.uid));
        const snapshot = await getDocs(q);

        if (snapshot.empty) {
            billsContainer.innerHTML = `
                <div class="bill-empty-card text-center py-5 bg-white rounded-4 shadow-sm">
                    <p class="text-muted mb-2">Chưa có hóa đơn nào được ghi nhận.</p>
                    <a href="index.html" class="btn btn-sm btn-dark rounded-pill px-4">Mua sắm ngay</a>
                </div>
            `;
            return;
        }

        let html = "";
        snapshot.forEach((docSnap) => {
            const order = docSnap.data();
            const danhSachMon = (order.items || [])
                .map((sp) => `<li>${sp.ten} (${sp.mau || "Mặc định"}) x${sp.soLuong} — ${dinhDangTien((Number(sp.gia) || 0) * sp.soLuong)}</li>`)
                .join("");

            html += `
                <div class="card border-0 shadow-sm rounded-4 p-4 mb-3 bg-white">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <strong>Mã đơn: #${docSnap.id.slice(0, 8).toUpperCase()}</strong>
                        <span class="badge bg-dark">${order.status || "Đã đặt hàng"}</span>
                    </div>
                    <p class="mb-1"><strong>Người nhận:</strong> ${order.customerName} — ${order.phone}</p>
                    <p class="mb-2"><strong>Địa chỉ:</strong> ${order.address}${order.city ? ", " + order.city : ""}</p>
                    <ul class="mb-2 ps-3">${danhSachMon}</ul>
                    <div class="fw-bold text-end">Tổng tiền: ${dinhDangTien(order.totalAmount)}</div>
                </div>
            `;
        });

        billsContainer.innerHTML = html;
    } catch (err) {
        console.error("Lỗi tải lịch sử đơn hàng:", err);
        billsContainer.innerHTML = `<p class="text-danger">Không tải được lịch sử đơn hàng.</p>`;
    }
}

onAuthStateChanged(auth, async (user) => {
    if (!user) {
        alert("Vui lòng đăng nhập để xem trang cá nhân!");
        window.location.href = "login.html";
        return;
    }

    await taiThongTinCaNhan(user);
    await taiLichSuDonHang(user);
});