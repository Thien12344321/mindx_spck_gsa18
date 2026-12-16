import {
    signInWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";
import { auth, layThongTinVaRole } from "./auth-role.js";

// File này nằm trong js/ nên "../" là thư mục gốc của project.
// Cách này chạy đúng cả trên máy lẫn GitHub Pages.
const trang = (ten) => new URL("../" + ten, import.meta.url).href;

async function chuyenHuongTheoRole(user) {
    const info = await layThongTinVaRole(user);
    const role = info && info.role ? info.role : "user";

    let redirectUrl = sessionStorage.getItem("redirectAfterLogin");
    sessionStorage.removeItem("redirectAfterLogin");

    let dich = trang("index.html");

    if (role === "admin") {
        dich = trang("admin.html");
    } else if (redirectUrl) {
        // Bỏ "/" hoặc "../" thừa ở đầu (trừ khi đã là đường dẫn đầy đủ)
        const goc = new URL("../", import.meta.url);
        if (redirectUrl.startsWith("http") || redirectUrl.startsWith(goc.pathname) && goc.pathname !== "/") {
            dich = new URL(redirectUrl, goc).href;
        } else {
            dich = trang(redirectUrl.replace(/^(\.\.\/|\.\/|\/)+/, ""));
        }
    }

    console.log("Chuyển tới:", dich, "| đã lưu trước đó:", redirectUrl);
    window.location.href = dich;
}

// --- XỬ LÝ ĐĂNG NHẬP BẰNG EMAIL & MẬT KHẨU ---
const loginForm = document.getElementById("login-form");

if (!loginForm) {
    console.error("LỖI: Không tìm thấy thẻ form có id là 'login-form'!");
} else {
    loginForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const emailInput = document.getElementById("log-email");
        const passwordInput = document.getElementById("log-password");

        if (!emailInput || !passwordInput) {
            alert("Lỗi code: Không tìm thấy ô nhập email hoặc mật khẩu!");
            return;
        }

        const email = emailInput.value.trim();
        const password = passwordInput.value;

        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            alert("Đăng nhập thành công!");
            await chuyenHuongTheoRole(userCredential.user);
        } catch (error) {
            console.error("Lỗi đăng nhập từ Firebase:", error);
            alert("Đăng nhập thất bại. Vui lòng kiểm tra lại email hoặc mật khẩu!");
        }
    });
}

// --- XỬ LÝ ĐĂNG NHẬP BẰNG GOOGLE ---
const googleButton = document.getElementById("btn-google");

if (googleButton) {
    googleButton.addEventListener("click", async function (event) {
        event.preventDefault();

        const provider = new GoogleAuthProvider();
        try {
            const result = await signInWithPopup(auth, provider);
            alert("Đăng nhập thành công, chào mừng: " + result.user.email);
            await chuyenHuongTheoRole(result.user);
        } catch (error) {
            console.error("Lỗi đăng nhập Google:", error);
            if (error.code === "auth/popup-closed-by-user") {
                alert("Bạn đã đóng cửa sổ đăng nhập Google trước khi hoàn tất.");
            } else {
                alert("Đăng nhập Google thất bại: " + error.message);
            }
        }
    });
}