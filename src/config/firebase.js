import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth'
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getDatabase } from 'firebase/database'

// Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyDpMqeU-zdOAYGnQSJ9HTCBuZ8cTDUaNOA",
//   authDomain: "yogasanas-99e8e.firebaseapp.com",
//   projectId: "yogasanas-99e8e",
//   storageBucket: "yogasanas-99e8e.appspot.com",
//   messagingSenderId: "942267391149",
//   appId: "1:942267391149:web:6cda0cb7b60024a39efa24",
//   databaseURL:"https://yogasanas-99e8e-default-rtdb.firebaseio.com/"
// };

const firebaseConfig = {
  apiKey: "AIzaSyACjFi9r1i-icpVPaxhWXB5wW5G_IXRwKA",
  authDomain: "yogasan-9703e.firebaseapp.com",
  projectId: "yogasan-9703e",
  storageBucket: "yogasan-9703e.firebasestorage.app",
  messagingSenderId: "525951185037",
  appId: "1:525951185037:web:2ed1cfa2f328905b9672c4",
  measurementId: "G-6DLYQT0K8K",
 databaseURL: "https://yogasan-9703e-default-rtdb.firebaseio.com/"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);
const rtdb = getDatabase(app);

// Export services
export { auth, db, storage, rtdb };
export default app;