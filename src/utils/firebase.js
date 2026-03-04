
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  // authDomain: "interviewiq-ba6ba.firebaseapp.com",
  // projectId: "interviewiq-ba6ba",
  // storageBucket: "interviewiq-ba6ba.firebasestorage.app",
  // messagingSenderId: "862159592601",
  // appId: "1:862159592601:web:7308d702cd708076ddec08"
  authDomain: "interviewiq-93fdd.firebaseapp.com",
  projectId: "interviewiq-93fdd",
  storageBucket: "interviewiq-93fdd.firebasestorage.app",
  messagingSenderId: "403958475015",
  appId: "1:403958475015:web:d70552c72178d9f20e3da2",
  measurementId: "G-T2DZJB1THF"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth , provider}