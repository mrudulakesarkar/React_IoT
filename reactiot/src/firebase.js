// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase,ref,onValue } from "firebase/database";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC0Vibq11Raa3ptA11paGsPsuSkbfO11Jg",
  authDomain: "project1-faa10.firebaseapp.com",
  databaseURL: "https://project1-faa10-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "project1-faa10",
  storageBucket: "project1-faa10.firebasestorage.app",
  messagingSenderId: "114526895235",
  appId: "1:114526895235:web:81f1b7ecdcada9e1bbafb6",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database=getDatabase(app);

export { database,ref,onValue };