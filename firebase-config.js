import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAuth, inMemoryPersistence, setPersistence } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";
export const config = {
  apiKey: "AIzaSyCOT8amvr8IK8SDeI26JlQEQVxhOyUxSC4",
  authDomain: "digital-mind-bca38.firebaseapp.com",
  projectId: "digital-mind-bca38",
  storageBucket: "digital-mind-bca38.firebasestorage.app",
  messagingSenderId: "712908797882",
  appId: "1:712908797882:web:6c8bf47b3037bde6d3cf83"
};
export const ADMIN = "2rCz3FUcJchEGcfjskuDB3DYJ3M2";
export const app = initializeApp(config);
export const auth = getAuth(app);
export const db = getFirestore(app, "default");
export const provisionAuth = getAuth(initializeApp(config,"provision"));
export const provisionReady = setPersistence(provisionAuth,inMemoryPersistence);
