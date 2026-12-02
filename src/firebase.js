import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA8jSkAQiNta_lZMcL6-89AVVNIroiqr4U",
  authDomain: "edumindai-2026.firebaseapp.com",
  projectId: "edumindai-2026",
  storageBucket: "edumindai-2026.firebasestorage.app",
  messagingSenderId: "537388522883",
  appId: "1:537388522883:web:03a915a7c1f4dac778eab6",
  measurementId: "G-9V7P93Z6DB"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export let analytics = null;
isSupported()
  .then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  })
  .catch(() => {});

export default app;
