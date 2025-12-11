// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBElDGLjhBlsmp_WkErShugNsgGdWENVZQ",
  authDomain: "auth-email-password-89b95.firebaseapp.com",
  projectId: "auth-email-password-89b95",
  storageBucket: "auth-email-password-89b95.firebasestorage.app",
  messagingSenderId: "349196483920",
  appId: "1:349196483920:web:3ea5abf8d2c0f37d68c055",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
