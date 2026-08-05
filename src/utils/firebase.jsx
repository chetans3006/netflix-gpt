// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCdWfzgP4yq8m1XLlDDcawMNpF-dJqBLHI",
  authDomain: "netflixgpt-ea50e.firebaseapp.com",
  projectId: "netflixgpt-ea50e",
  storageBucket: "netflixgpt-ea50e.firebasestorage.app",
  messagingSenderId: "15762325326",
  appId: "1:15762325326:web:9392d24dcdaba9e66d281f",
  measurementId: "G-VPRR4C9114",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth();
