// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD_etSrcf-ZpmHJ7Cqh4HhMhNtQIy9M_UM",
  authDomain: "vue-3-2025-b7f9f.firebaseapp.com",
  projectId: "vue-3-2025-b7f9f",
  storageBucket: "vue-3-2025-b7f9f.firebasestorage.app",
  messagingSenderId: "413894565300",
  appId: "1:413894565300:web:6b2c236ae7072553fe26e1",
};

// Initialize Firebase
// const app = initializeApp(firebaseConfig);
initializeApp(firebaseConfig);

const auth = getAuth();

export { auth };
