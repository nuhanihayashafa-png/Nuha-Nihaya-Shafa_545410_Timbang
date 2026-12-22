import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyBnd-fJWZahwfXZTJeksc3zw5AP0kAFlAY",
  authDomain: "panganpeta.firebaseapp.com",
  databaseURL: "https://panganpeta-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "panganpeta",
  storageBucket: "panganpeta.firebasestorage.app",
  messagingSenderId: "535626005675",
  appId: "1:535626005675:web:5d1115e6356bfe86b54bee"
};

const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);
