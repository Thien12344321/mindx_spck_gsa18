import { initializeApp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js";
import { firebaseConfig } from "./firebase-config.js";
import { maHoaMatKhau } from "./secret.js";

import {
    getAuth,
    createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";

import {
    getFirestore,
    doc,
    setDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signupForm = document.getElementById("signup-form");

signupForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const username = document.getElementById("signup-name").value.trim();
    const email = document.getElementById("signup-email").value.trim();
    const phone = document.getElementById("signup-phone")?.value.trim() || "";
    const password = document.getElementById("signup-password").value;
    const confirmPassword = document.getElementById("signup-confirm-password").value;

    let hasUpper = false;
    let hasLower = false;
    let hasNumber = false;
    let hasSpecial = false;

    if (username.length < 3 || username.length > 20) {
        alert("Tên người dùng phải từ 3 đến 20 ký tự.");
        return;
    }

    if (phone && !/^[0-9]{9,11}$/.test(phone)) {
        alert("Số điện thoại không hợp lệ (nhập 9 - 11 chữ số).");
        return;
    }

    for (let i = 0; i < password.length; i++) {
        const c = password[i];
        if (c >= "A" && c <= "Z") hasUpper = true;
        else if (c >= "a" && c <= "z") hasLower = true;
        else if (c >= "0" && c <= "9") hasNumber = true;
        else hasSpecial = true;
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

    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        await setDoc(doc(db, "users", user.uid), {
            uid: user.uid,
            username: username,
            email: email,
            phone: phone,
            encryptedPassword: maHoaMatKhau(password),
            role: "user",
            createdAt: serverTimestamp()
        });

        alert("Đăng ký thành công!");
        window.location.href = "login.html";
    } catch (error) {
        console.error("Lỗi đăng ký:", error);
        if (error.code === "auth/email-already-in-use") {
            alert("Email này đã được đăng ký tài khoản khác.");
        } else {
            alert("Đăng ký thất bại: " + error.message);
        }
    }
});