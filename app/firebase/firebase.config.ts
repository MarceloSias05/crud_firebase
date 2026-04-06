// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional


const firebaseConfig = {
    apiKey: "AIzaSyBOSLktYEYV26WdjIwHIrLC95UvRuALMcg",
    authDomain: "crud-firebase-marcelos.firebaseapp.com",
    projectId: "crud-firebase-marcelos",
    storageBucket: "crud-firebase-marcelos.firebasestorage.app",
    messagingSenderId: "384342850461",
    appId: "1:384342850461:web:1b57764428123cc3e9cd74",
    measurementId: "G-RNLDRED409"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
let analytics;
if (typeof window !== "undefined") {
    analytics = getAnalytics(app);
}

const db = getFirestore(app);
export { db };
