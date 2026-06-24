import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyCxuUdkFTi3orNjYAszqRyayV3twqMV_z4",
    authDomain: "crud-reservas-d643d.firebaseapp.com",
    projectId: "crud-reservas-d643d",
    storageBucket: "crud-reservas-d643d.firebasestorage.app",
    messagingSenderId: "422384973169",
    appId: "1:422384973169:web:723b955699a7547ffab2d0"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);