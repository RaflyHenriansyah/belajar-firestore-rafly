// Import the functions you need from the SDKs you need
import { getAnalytics, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { db } from "./firebase";
// TODO: Add SDK  s for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD_e2n0PZ56rs-lKqOksoWyWcbWsx5NIxw",
  authDomain: "firestore-b94ae.firebaseapp.com",
  projectId: "firestore-b94ae",
  storageBucket: "firestore-b94ae.firebasestorage.app",
  messagingSenderId: "626588630179",
  appId: "1:626588630179:web:b4dff87c5f9e97edc69316",
  measurementId: "G-F7KD5PPR5Z",
};

// Initialize Firebase
const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
const auth = getAuth(app);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { app, auth, db };

