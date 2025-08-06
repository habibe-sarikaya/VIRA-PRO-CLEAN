import axios from "axios";
import { initializeApp } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  getAuth,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile, // ✅ displayName güncellemek için eklendi
} from "firebase/auth";

// ✅ Backend API bağlantısı
const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

export const sendMessage = async (message) => {
  const response = await API.post("/ask", { message });
  return response.data;
};

// ✅ Firebase yapılandırması
const firebaseConfig = {
  apiKey: "AIzaSyBhsfbCcKc_UWPN1LZGwrBwwNnTv9HZX9g",
  authDomain: "smartshopai-4e8fd.firebaseapp.com",
  projectId: "smartshopai-4e8fd",
  storageBucket: "smartshopai-4e8fd.appspot.com",
  messagingSenderId: "17436272779",
  appId: "1:17436272779:web:02cabea42e4e81036d0c8e",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// ✅ Firebase Authentication Fonksiyonları

// 📌 E-posta & Şifre ile giriş
export const loginUser = (email, password) =>
  signInWithEmailAndPassword(auth, email, password);

// 📌 E-posta & Şifre ile kayıt (isim dahil)
export const registerUser = async (email, password, name) => {
  const result = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(result.user, { displayName: name }); // ✅ Kullanıcı adına ekleme
};

// 📌 Google ile giriş
export const signInWithGoogle = () => signInWithPopup(auth, provider);

// 📌 Çıkış
export const logoutUser = () => signOut(auth);
