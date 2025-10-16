// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDuH3uPOPlY6kYVrQBNkvh-6Hf9boNtjq8",
  authDomain: "login-auth-16f8a.firebaseapp.com",
  projectId: "login-auth-16f8a",
  storageBucket: "login-auth-16f8a.firebasestorage.app",
  messagingSenderId: "236589607801",
  appId: "1:236589607801:web:835f6c2126b74033e61da8"
};


const app = initializeApp(firebaseConfig);
export const FIREBASE_AUTH = getAuth(app);