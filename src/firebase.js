

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCuVuO_FRCInbznj76AQRA2gnw1-uE2elQ",
  authDomain: "stp-app-6a4d4.firebaseapp.com",
  projectId: "stp-app-6a4d4",
  storageBucket: "stp-app-6a4d4.appspot.com",
  messagingSenderId: "373493899732",
  appId: "1:373493899732:web:b2ddcf91ccc19ad71db641"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);