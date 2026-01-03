// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { 
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword 
} from "firebase/auth";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration (NewsMonkey project)
const firebaseConfig = {
  apiKey: "AIzaSyBWhN7gTzk8BQInKX2w0YWRGvByQ3Au4Ao",
  authDomain: "newsmonkey-e77e4.firebaseapp.com",
  projectId: "newsmonkey-e77e4",
  storageBucket: "newsmonkey-e77e4.firebasestorage.app",
  messagingSenderId: "596450209584",
  appId: "1:596450209584:web:87a700345872c77d65e2f5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Firebase services
export const auth = getAuth(app);
export const storage = getStorage(app);
export { createUserWithEmailAndPassword, signInWithEmailAndPassword };
