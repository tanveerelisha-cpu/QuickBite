import { initializeApp, getApp, getApps } from "firebase/app";
import { initializeAuth } from "firebase/auth";
// @ts-ignore - getReactNativePersistence is available at runtime but missing from type definitions
import { getReactNativePersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyCRcxHdWTrAeoZAZWvenRZON8ECvHzEoLs",
  authDomain: "quickbite-app-4efe8.firebaseapp.com",
  projectId: "quickbite-app-4efe8",
  storageBucket: "quickbite-app-4efe8.firebasestorage.app",
  messagingSenderId: "248413088968",
  appId: "1:248413088968:web:63ce72d609e2deacf8c9fd",
  measurementId: "G-8CEG2B0TZC"
};

// Initialize Firebase only once
let app;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

import { getAuth } from "firebase/auth";

// Initialize Auth with AsyncStorage persistence
let auth;
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage)
  });
} catch (error: any) {
  if (error.code === 'auth/already-initialized') {
    auth = getAuth(app);
  } else {
    throw error;
  }
}

const db = getFirestore(app);

export { app, auth, db };
