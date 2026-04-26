// src/config/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// הגדרות הפיירבייס שלך בדיוק כפי שהועתקו מהמסך
const firebaseConfig = {
  apiKey: "AIzaSyB2DrpNHyNQR0NEAJ5gfiT1s2kEg2JH6Jo",
  authDomain: "virtual-assistant-api-649bb.firebaseapp.com",
  projectId: "virtual-assistant-api-649bb",
  storageBucket: "virtual-assistant-api-649bb.firebasestorage.app",
  messagingSenderId: "410328816330",
  appId: "1:410328816330:web:bd04949f20726b680c3233"
};

// אתחול החיבור לפיירבייס
const app = initializeApp(firebaseConfig);

// ייצוא שירות ההתחברות כדי שנוכל להשתמש בו בעמודי ההרשמה והלוגין
export const auth = getAuth(app);