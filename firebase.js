// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCLwYjO2r7VAixraRuJURsHXmmUpm_O00A",
  authDomain: "calendar-e36da.firebaseapp.com",
  projectId: "calendar-e36da",
  storageBucket: "calendar-e36da.firebasestorage.app",
  messagingSenderId: "478255438876",
  appId: "1:478255438876:web:2eb5cef19e2a7735ead3d9",
  measurementId: "G-JYJT4S2HHX",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
