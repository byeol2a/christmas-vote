import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDbhjLEwupaoxAEN0X9javAOmz56VSVmFg",
  authDomain: "chrismas-vote.firebaseapp.com",
  databaseURL: "https://chrismas-vote-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "chrismas-vote",
  storageBucket: "chrismas-vote.firebasestorage.app",
  messagingSenderId: "341926773998",
  appId: "1:341926773998:web:5c7974d127325014549fff",
  measurementId: "G-3555KJFT7K"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// 배점 설정 (O: 최고에요 5점 / TRI: 좋아요 3점 / X: 귀여워요 1점)
export const POINTS = {
  O: 5,
  TRI: 3,
  X: 1
};
