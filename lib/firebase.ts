import { getApp, getApps, initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBUbtCIklFDC_P0_9aE1abd61XdCASgYWk",
  authDomain: "clone-c0e19.firebaseapp.com",
  projectId: "clone-c0e19",
  storageBucket: "clone-c0e19.firebasestorage.app",
  messagingSenderId: "685394415948",
  appId: "1:685394415948:web:46fe20123ddf18bca1ffe9",
};

// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
