const loginForm = document.getElementById("login-form");

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    let email = document.getElementById("log-email").value.trim();
    let password = document.getElementById("log-password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Tìm user ngắn gọn bằng .find()
    let user = users.find(u => u.email === email);

    // Email chưa tồn tại
    if (!user) {
        alert("Email chưa được đăng ký.");
        return;
    }

    // Sai mật khẩu
    if (user.password !== password) {
        alert("Sai mật khẩu.");
        return;
    }

    // Đăng nhập thành công
    localStorage.setItem("currentUser", JSON.stringify(user));
    alert("Đăng nhập thành công!");

    // Sửa đường dẫn ở đây:
    // 1. Nếu login.html và index.html CÙNG thư mục gốc:
    window.location.href = "../index.html"; // hoặc "./index.html"

    // 2. NẾU file login.html nằm trong thư mục con (ví dụ: pages/login.html):
    // Giữ nguyên: window.location.href = "../index.html";
});