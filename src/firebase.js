import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAcEBwrWc7Oj_gQReRvW6b5bQ1UuV8QiN4",
  authDomain: "smit-batch-22.firebaseapp.com",
  databaseURL: "https://smit-batch-22-default-rtdb.firebaseio.com",
  projectId: "smit-batch-22",
  storageBucket: "smit-batch-22.firebasestorage.app",
  messagingSenderId: "998985140080",
  appId: "1:998985140080:web:a8c004eaeb6c9d7a68b1b5",
  measurementId: "G-YCD11HXKNM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);