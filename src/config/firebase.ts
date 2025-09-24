import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyCZx2B3VtSfVLm6b5iwqLE0Lo8hseNUhq8",
  authDomain: "eco-education-platform.firebaseapp.com",
  projectId: "eco-education-platform",
  storageBucket: "eco-education-platform.firebasestorage.app",
  messagingSenderId: "186750591865",
  appId: "1:186750591865:web:3d54ae4e1273b4dcfc45a8",
  measurementId: "G-TQQG06VGR6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const firestore = getFirestore(app);

// Initialize Cloud Storage and get a reference to the service
export const storage = getStorage(app);

export default app;