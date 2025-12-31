// firebase.js  (FULL FILE)

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

// ✅ Firebase configuration (بتاعك)
const firebaseConfig = {
  apiKey: "AIzaSyCirL5qHGQkKrwRtAP09w99hIRVZs04Us4",
  authDomain: "digital-guard-e67f4.firebaseapp.com",
  projectId: "digital-guard-e67f4",
  storageBucket: "digital-guard-e67f4.firebasestorage.app",
  messagingSenderId: "116451924356",
  appId: "1:116451924356:web:6516e8fee892b52782e5d1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firestore DB
export const db = getFirestore(app);

