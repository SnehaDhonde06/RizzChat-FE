// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAvXtTzwZjJ3bvDA5RJNjKmaizyuN6dqh4",
  authDomain: "auth0612.firebaseapp.com",
  projectId: "auth0612",
  storageBucket: "auth0612.firebasestorage.app",
  messagingSenderId: "972074937739",
  appId: "1:972074937739:web:dfa136bbcef1cdb5f2938e",
  measurementId: "G-N1F0LDHB35"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);


export default app;