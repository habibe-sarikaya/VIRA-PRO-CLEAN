// import {
//   addDoc,
//   collection,
//   getDocs,
//   onSnapshot,
//   orderBy,
//   query,
//   serverTimestamp,
//   where
// } from "firebase/firestore";
// import { auth, db } from "../firebaseConfig";

// // 🔹 Kullanıcının sohbetlerini getir
// export const getConversations = async () => {
//   const uid = auth.currentUser?.uid;
//   if (!uid) return [];

//   const q = query(
//     collection(db, "conversations"),
//     where("uid", "==", uid),
//     orderBy("createdAt", "desc")
//   );

//   const snapshot = await getDocs(q);
//   return snapshot.docs.map((doc) => ({
//     id: doc.id,
//     ...doc.data(),
//   }));
// };

// // 🔹 Yeni sohbet oluştur
// export const createConversation = async () => {
//   const uid = auth.currentUser?.uid;
//   if (!uid) return null;

//   const newConvRef = await addDoc(collection(db, "conversations"), {
//     uid,
//     createdAt: serverTimestamp(),
//   });

//   return newConvRef.id;
// };

// // 🔹 Mesaj kaydet (conversationId içine)
// export const saveMessage = async (conversationId, text, sender) => {
//   const uid = auth.currentUser?.uid;
//   if (!uid || !conversationId) return;

//   const msgRef = collection(db, "conversations", conversationId, "messages");
//   await addDoc(msgRef, {
//     text,
//     sender,
//     createdAt: serverTimestamp(),
//   });
// };

// // 🔹 Mesajları dinle (conversationId içinden)
// export const listenToMessages = (conversationId, callback) => {
//   if (!conversationId) return () => {};

//   const q = query(
//     collection(db, "conversations", conversationId, "messages"),
//     orderBy("createdAt", "asc")
//   );

//   return onSnapshot(q, (snapshot) => {
//     const messages = snapshot.docs.map((doc) => ({
//       id: doc.id,
//       ...doc.data(),
//     }));
//     callback(messages);
//   });
// };

// // 🔹 Backend'e ürün arama isteği gönder
// export const searchProduct = async (query) => {
//   try {
//     const res = await fetch("http://localhost:8000/search", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({ message: query }),
//     });
//     const data = await res.json();
//     return data.products || [];
//   } catch (err) {
//     console.error("Ürün arama hatası:", err);
//     return [];
//   }
// };

import {
  addDoc,
  collection,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  where
} from "firebase/firestore";
import { auth, db } from "../firebaseConfig";

// 🔹 Kullanıcının sohbetlerini getir
export const getConversations = async () => {
  const uid = auth.currentUser?.uid;
  if (!uid) return [];

  const q = query(
    collection(db, "conversations"),
    where("uid", "==", uid),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

// 🔹 Yeni sohbet oluştur
export const createConversation = async () => {
  const uid = auth.currentUser?.uid;
  if (!uid) return null;

  const newConvRef = await addDoc(collection(db, "conversations"), {
    uid,
    createdAt: serverTimestamp(),
  });

  return newConvRef.id;
};

// 🔹 Mesaj kaydet (conversationId içine)
export const saveMessage = async (conversationId, text, sender) => {
  const uid = auth.currentUser?.uid;
  if (!uid || !conversationId) return;

  const msgRef = collection(db, "conversations", conversationId, "messages");
  await addDoc(msgRef, {
    text,
    sender,
    createdAt: serverTimestamp(),
  });
};

// 🔹 Mesajları dinle (conversationId içinden)
export const listenToMessages = (conversationId, callback) => {
  if (!conversationId) return () => {};

  const q = query(
    collection(db, "conversations", conversationId, "messages"),
    orderBy("createdAt", "asc")
  );

  return onSnapshot(q, (snapshot) => {
    const messages = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    callback(messages);
  });
};

// 🔹 Backend'e ürün arama isteği gönder
export const searchProduct = async (query) => {
  try {
    const res = await fetch("http://localhost:8000/search", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: query }),
    });
    const data = await res.json();
    return data.products || [];
  } catch (err) {
    console.error("Ürün arama hatası:", err);
    return [];
  }
};

// 🔍 Görselden ürün adını tahmin et (simülasyon)
export const analyzeImageAndDetectProduct = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Nike Air Jordan"); // 🔁 Demo ürün adı
    }, 1500);
  });
};
