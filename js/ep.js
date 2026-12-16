import { initializeApp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js";
import { getFirestore, collection, getDocs, doc, setDoc } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function themTruongHienThiChoProducts() {
    try {
        const snap = await getDocs(collection(db, "products"));
        let count = 0;

        for (const docSnap of snap.docs) {
            const data = docSnap.data();
            // Nếu chưa có hienThi hoặc không phải boolean thì đặt mặc định là true
            const giaTriHienThi = typeof data.hienThi === "boolean" ? data.hienThi : true;

            await setDoc(
                doc(db, "products", docSnap.id),
                { hienThi: giaTriHienThi },
                { merge: true }
            );
            count++;
            console.log(`OK [${docSnap.id}] -> hienThi: ${giaTriHienThi}`);
        }

        console.log(`XONG! Đã cập nhật hienThi cho ${count} sản phẩm.`);
    } catch (err) {
        console.error("Lỗi cập nhật hienThi:", err);
    }
}

themTruongHienThiChoProducts();