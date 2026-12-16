const SECRET_KEY = "IZONE_SECRET_2026"; 

export function maHoaMatKhau(matKhauGoc) {
    if (!matKhauGoc) return "";
    const encoder = new TextEncoder();
    const keyBytes = encoder.encode(SECRET_KEY);
    const passBytes = encoder.encode(matKhauGoc);

    const xorBytes = new Uint8Array(passBytes.length);
    for (let i = 0; i < passBytes.length; i++) {
        xorBytes[i] = passBytes[i] ^ keyBytes[i % keyBytes.length];
    }

    let binary = "";
    for (let i = 0; i < xorBytes.length; i++) {
        binary += String.fromCharCode(xorBytes[i]);
    }
    return btoa(binary);
}

export function giaiMaMatKhau(chuoiMaHoa) {
    if (!chuoiMaHoa) return "";
    try {
        const binary = atob(chuoiMaHoa);
        const xorBytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
            xorBytes[i] = binary.charCodeAt(i);
        }

        const encoder = new TextEncoder();
        const keyBytes = encoder.encode(SECRET_KEY);
        const decoder = new TextDecoder();

        const passBytes = new Uint8Array(xorBytes.length);
        for (let i = 0; i < xorBytes.length; i++) {
            passBytes[i] = xorBytes[i] ^ keyBytes[i % keyBytes.length];
        }

        return decoder.decode(passBytes);
    } catch (err) {
        console.error("Lỗi giải mã mật khẩu:", err);
        return "";
    }
}