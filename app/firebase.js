import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAhokGxs_Kst6x4VuMaokdNZMUPHdq4epo",
  authDomain: "fir-app-dcfbe.firebaseapp.com",
  projectId: "fir-app-dcfbe",
  storageBucket: "fir-app-dcfbe.firebasestorage.app",
  messagingSenderId: "23559212396",
  appId: "1:23559212396:web:b43d168f122ad29ba53749"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();
