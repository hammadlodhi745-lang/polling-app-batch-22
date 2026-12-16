import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAcEBwrWc7Oj_gQReRvW6b5bQ1UuV8QiN4",
  authDomain: "smit-batch-22.firebaseapp.com",
  projectId: "smit-batch-22",
  storageBucket: "smit-batch-22.firebasestorage.app",
  messagingSenderId: "998985140080",
  appId: "1:998985140080:web:4ae171d109eb375768b1b5",
  measurementId: "G-3S2G82ZTQV",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
