import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { 
  getAuth,
  RecaptchaVerifier, 
  signInWithPhoneNumber, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signInAnonymously, 
  linkWithCredential, 
  signOut,
  PhoneAuthProvider,
  updateProfile,
  linkWithPopup
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { 
  getFirestore,
  collection, 
  getDocs, 
  getDoc, 
  setDoc, 
  doc, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  serverTimestamp, 
  orderBy 
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAnalytics, logEvent } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "AIzaSyCqtufCt1-QtGM44JkaztUHM8gieDPknhY",
  authDomain: "sheikh-mart.firebaseapp.com",
  projectId: "sheikh-mart",
  storageBucket: "sheikh-mart.firebasestorage.app",
  messagingSenderId: "706633636617",
  appId: "1:706633636617:web:737944560973eb11f991d8",
  measurementId: "G-EWGRZTWDRK"
};

try {
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);
  let analytics = null;
  try {
    analytics = getAnalytics(app);
  } catch (analyticsError) {
    console.warn("Analytics blocked or failed to load:", analyticsError);
  }

  window.firebaseApp = app;
  window.auth = auth;
  window.db = db;
  window.analytics = analytics;
  window.logEvent = logEvent || function() {};

  window.fs = {
    collection, getDocs, getDoc, setDoc, doc, onSnapshot, addDoc, updateDoc, deleteDoc, query, where, serverTimestamp, orderBy
  };

  window.fbAuth = {
    RecaptchaVerifier, 
    signInWithPhoneNumber, 
    GoogleAuthProvider, 
    signInWithPopup, 
    signInAnonymously, 
    linkWithCredential, 
    signOut,
    PhoneAuthProvider,
    updateProfile,
    linkWithPopup
  };

  console.log("Firebase initialized successfully");
  // Dispatch event so deferred scripts know Firebase is ready
  window.dispatchEvent(new Event('firebaseReady'));
} catch (error) {
  console.error("Firebase failed to initialize:", error);
  window.dispatchEvent(new CustomEvent('firebaseError', { detail: error }));
}
