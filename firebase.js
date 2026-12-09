
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCA4hzl_xTi4wuQDreS-4uJuRUCAdu2dqU",
  authDomain: "archive-supermarket.firebaseapp.com",
  projectId: "archive-supermarket",
  storageBucket: "archive-supermarket.firebasestorage.app",
  messagingSenderId: "118713803248",
  appId: "1:118713803248:web:da980963208b064beabd35",
  measurementId: "G-P7HLH7BS07"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
