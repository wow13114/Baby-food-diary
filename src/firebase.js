import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCL2-ZWbJUJcm9PiGmTwIPUCc5lak_6j3U",
  authDomain: "baby-food-diary-68964.firebaseapp.com",
  projectId: "baby-food-diary-68964",
  storageBucket: "baby-food-diary-68964.firebasestorage.app",
  messagingSenderId: "861738685526",
  appId: "1:861738685526:web:e47208373ac8720b85d7f7",
  measurementId: "G-X430JR8K5S"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
