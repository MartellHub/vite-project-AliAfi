// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { collection, addDoc } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA2i_TgwpiBtumyLkINdsgcNGFt17E5JSA",
  authDomain: "ali-smart-finds.firebaseapp.com",
  projectId: "ali-smart-finds",
  storageBucket: "ali-smart-finds.firebasestorage.app",
  messagingSenderId: "762652967306",
  appId: "1:762652967306:web:f8494d6d728972d5c8c873",
  measurementId: "G-2QGR9VMWKB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);
export { collection, addDoc } from "firebase/firestore";