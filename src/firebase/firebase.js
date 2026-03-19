import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBal__CLFvul0yS82MRJciu-SR6dp4svd8",
  authDomain: "movie-app2-803a2.firebaseapp.com",
  projectId: "movie-app2-803a2",
  storageBucket: "movie-app2-803a2.firebasestorage.app",
  messagingSenderId: "308614883754",
  appId: "1:308614883754:web:04bf45e2e673186cef63d3"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);