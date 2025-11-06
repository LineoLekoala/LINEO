// firebase.js
// Import Firebase SDK functions
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { 
  createUserWithEmailAndPassword, 
  getAuth, 
  signInWithEmailAndPassword, 
  signOut, 
  updateProfile,
  connectAuthEmulator
} from "firebase/auth";
import { 
  addDoc, 
  setDoc, 
  doc, 
  collection, 
  getFirestore, 
  connectFirestoreEmulator 
} from "firebase/firestore";

// 🔹 Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBla3J-JWQhQ7aRc70G_0yMgcYgmt_2Rzs",
  authDomain: "lineo-48b50.firebaseapp.com",
  projectId: "lineo-48b50",
  storageBucket: "lineo-48b50.appspot.com",
  messagingSenderId: "910588817305",
  appId: "1:910588817305:web:c98e71d63e545d1ae4ad08",
  measurementId: "G-02N9QTYESL"
};

// 🔹 Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = window.location.hostname === "localhost" ? null : getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);

// 🔹 Connect to emulators if running locally
if (window.location.hostname === "localhost") {
  console.log("Connecting to Firebase emulators...");
  connectAuthEmulator(auth, "http://localhost:9099");
  connectFirestoreEmulator(db, "localhost", 8080);
}

// 🔹 Signup function
const signup = async (name, email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;

    // Set display name
    await updateProfile(user, { displayName: name });

    // Save user info in Firestore with UID as document ID
    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      name,
      authProvider: "local",
      email
    });

    console.log("User signed up successfully:", user.uid);
    return user;
  } catch (error) {
    console.error("Signup error:", error.message);
    throw new Error(error.message);
  }
};

// 🔹 Login function
const login = async (email, password) => {
  try {
    const res = await signInWithEmailAndPassword(auth, email, password);
    console.log("User logged in successfully:", res.user.uid);
    return res.user;
  } catch (error) {
    console.error("Login error:", error.message);
    throw new Error(error.message);
  }
};

// 🔹 Logout function
const logout = async () => {
  try {
    await signOut(auth);
    console.log("User logged out successfully");
  } catch (error) {
    console.error("Logout error:", error.message);
    throw new Error(error.message);
  }
};

// 🔹 Export all Firebase services and auth functions
export { app, analytics, auth, db, signup, login, logout };
