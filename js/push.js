import { initializeApp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js";
import { getFirestore, doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";
import { databaseProducts } from "./product-detail.js";

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function uploadAllProducts() {
    try {
        const entries = Object.entries(databaseProducts);

        for (const [key, item] of entries) {
            const docRef = doc(db, "products", key);
            const existingSnap = await getDoc(docRef);
            const existingData = existingSnap.exists() ? existingSnap.data() : {};

            // Giữ trạng thái hienThi cũ nếu đã có trên Firestore, mặc định là true
            const hienThiMacDinh =
                typeof existingData.hienThi === "boolean"
                    ? existingData.hienThi
                    : (typeof item.hienThi === "boolean" ? item.hienThi : true);

            await setDoc(docRef, {
                ...item,
                id: key,
                title: item.title,
                price: item.storages && item.storages[0] ? item.storages[0].price : "Đang cập nhật",
                image: item.thumbnails && item.thumbnails[0] ? item.thumbnails[0] : "",
                hienThi: hienThiMacDinh
            });
            console.log(`Đẩy thành công: ${item.title} (hienThi: ${hienThiMacDinh})`);
        }
        console.log("ĐẨY XONG TOÀN BỘ SẢN PHẨM LÊN FIREBASE");
    } catch (error) {
        console.error("Lỗi:", error);
    }
}

uploadAllProducts();