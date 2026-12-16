
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js";
import { firebaseConfig } from "./firebase-config.js";

import { 
    getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";

import { 
    getFirestore, doc, setDoc, serverTimestamp 
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";     

//getFirestore: giúp kết nối với database
//doc: chỉ , rút ra 1 phần tử của collection
//setDoc: ghi đè lên phần tử đã đc rút ra ở doc trog collection
//serverTimestamp: lấy tgian chính xác của máy chủ

// Khởi tạo Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signupForm = document.getElementById("signup-form");

signupForm.addEventListener("submit", async function (event) { // Thêm từ khóa async vì gọi Firebase phải đợi (await)
    event.preventDefault();

    let username = document.getElementById("signup-name").value.trim();
    let email = document.getElementById("signup-email").value.trim();
    let password = document.getElementById("signup-password").value;
    let confirmPassword = document.getElementById("signup-confirm-password").value;

    let hasUpper = false;
    let hasLower = false;
    let hasNumber = false;
    let hasSpecial = false;

    // --- (GIỮ NGUYÊN TOÀN BỘ CÁC ĐOẠN KIỂM TRA USERNAME & PASSWORD CỦA BẠN Ở ĐÂY) ---
    if (username.length < 3 || username.length > 20) {
        alert("Tên người dùng phải từ 3 đến 20 ký tự.");
        return;
    }

    for (let i = 0; i < password.length; i++) {
        let c = password[i];
        if (c >= 'A' && c <= 'Z')
             hasUpper = true;
        else if(c >= 'a' && c <= 'z')
             hasLower = true;
        else if(c >= '0' && c <= '9')
             hasNumber = true;
        else
             hasSpecial = true;
    }

    if (password.length < 8 || password.length > 20) {
        alert("Mật khẩu phải từ 8 đến 20 ký tự.");
        return;
    }
    if (!hasUpper || !hasLower || !hasNumber || !hasSpecial) {
        alert("Mật khẩu phải chứa chữ hoa, chữ thường, số và ký tự đặc biệt.");
        return;
    }
    if (password !== confirmPassword) {
        alert("Mật khẩu nhập lại không khớp.");
        return;
    }
    // -----------------------------------------------------------------------------

    // Thay vì dùng localStorage kiểm tra email trùng, Firebase Auth sẽ tự lo việc đó!
    try {
        // 1. Tạo tài khoản trong Firebase Authentication (tự động mã hóa mật khẩu)
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // 2. Lưu thêm thông tin phụ (như username, ngày tạo) vào Cloud Firestore
        // Dùng uid của user làm ID của document luôn cho chuẩn
        await setDoc(doc(db, "users", user.uid), {
            uid: user.uid,
            username: username,
            email: email,
            createdAt: serverTimestamp()
        });

        alert("Đăng ký thành công!");
        window.location.href = "login.html"; // Chuyển hướng sang trang đăng nhập

    } catch (error) {
        console.error("Lỗi đăng ký:", error);
        // Bắt lỗi phổ biến từ Firebase (ví dụ: email đã tồn tại)
        if (error.code === 'auth/email-already-in-use') {
            alert("Email này đã được đăng ký tài khoản khác.");
        } else {
            alert("Đăng ký thất bại: " + error.message);
        }
    }
});