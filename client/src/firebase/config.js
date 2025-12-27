// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB8EpmQNC6rmsX0QcWD_Wbg7y8C99Tk7UM",
  authDomain: "gearguard-3d712.firebaseapp.com",
  projectId: "gearguard-3d712",
  storageBucket: "gearguard-3d712.firebasestorage.app",
  messagingSenderId: "650125107436",
  appId: "1:650125107436:web:ffbf589d7c9cdef10805c9",
  measurementId: "G-RNTD2DMSH6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Google Auth Provider
export const googleProvider = new GoogleAuthProvider();

// Initialize Firestore Database
export const db = getFirestore(app);

// Initialize Analytics (only in browser environment)
let analytics = null;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

export { analytics };
export default app;

