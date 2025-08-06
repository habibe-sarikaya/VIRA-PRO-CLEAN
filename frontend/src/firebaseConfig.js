// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBhsfbCcKc_UWPN1LZGwrBwwNnTv9HZX9g",
  authDomain: "smartshopai-4e8fd.firebaseapp.com",
  projectId: "smartshopai-4e8fd",
  storageBucket: "smartshopai-4e8fd.appspot.com",
  messagingSenderId: "17436272779",
  appId: "1:17436272779:web:02cabea42e4e81036d0c8e"
};

// Firebase başlat
const app = initializeApp(firebaseConfig);

// Authentication ve Firestore’u dışa aktar
export const auth = getAuth(app);
export const db = getFirestore(app);
