import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
    apiKey: "AIzaSyA708DVEjnch6TV3rROnGaDIcYkLYk1Ah0",
    authDomain: "learnovac-35f43.firebaseapp.com",
    projectId: "learnovac-35f43",
    storageBucket: "learnovac-35f43.firebasestorage.app",
    messagingSenderId: "263627743404",
    appId: "1:263627743404:web:ff0c974a85a93f4796ff09",
    measurementId: "G-1T0ZCJWB61"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

export default app;
