// Import the functions you need from the SDKs you need
import AsyncStorage from "@react-native-async-storage/async-storage";

import { initializeApp } from "firebase/app";
import { Auth, getAuth, getReactNativePersistence, initializeAuth } from "firebase/auth";
import { Firestore, getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "",
  authDomain: "mobile-46a77.firebaseapp.com",
  projectId: "mobile-46a77",
  storageBucket: "mobile-46a77.firebasestorage.app",
  messagingSenderId: "88217059336",
  appId: "1:88217059336:web:7632e43c5a2946a8fd11bd",
  measurementId: "G-DY5TLXDLT1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


let auth: Auth;
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch {
  auth = getAuth(app);
}
const db: Firestore = getFirestore(app);
export { app, auth, db };
//const analytics = getAnalytics(app);