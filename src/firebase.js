import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAYHlkwlVWzutejfAq1fJN3F_2doA4T4sU",
  authDomain: "esp32-smart-light-1148e.firebaseapp.com",
  databaseURL: "https://esp32-smart-light-1148e-default-rtdb.firebaseio.com",
  projectId: "esp32-smart-light-1148e",
  storageBucket: "esp32-smart-light-1148e.firebasestorage.app",
  messagingSenderId: "555963336114",
  appId: "1:555963336114:web:cc70a9c234c15bbe7ed0ab"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);