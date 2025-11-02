import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCxiW-EFA2zGgHvsCm88s6wpDg_Fcxnelk",
  authDomain: "crackcds-ee317.firebaseapp.com",
  projectId: "crackcds-ee317",
  storageBucket: "crackcds-ee317.firebasestorage.app",
  messagingSenderId: "912938842265",
  appId: "1:912938842265:web:483a04d2e75e0cca382008",
  measurementId: "G-KFLFKBPC3K"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);