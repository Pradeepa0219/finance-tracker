// src/firebase.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD7wIsWfs5kk8oteIfWS5-6wVBlnUIW7rY",
  authDomain: "financeflow-e06c1.firebaseapp.com",
  projectId: "financeflow-e06c1",
  storageBucket: "financeflow-e06c1.appspot.com",
  messagingSenderId: "1013782057194",
  appId: "1:1013782057194:web:9c0bd9cdc291bae87d4793"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Export Auth & Firestore
export const auth = getAuth(app);
export const db = getFirestore(app);
