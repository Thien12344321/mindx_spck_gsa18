import { initializeApp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";
import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig)
const auth = getAuth(app)
window.auth = auth;

export function kiemTraDangNhap() {
    return new Promise((resolve) => {
        onAuthStateChanged(auth,(user) =>
        {
            if (user){
                resolve(user)
            }else{
                resolve(null)
            }
        })
    })
}