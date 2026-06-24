import { auth, db } from "./firebase.js";

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import {
    doc,
    setDoc
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const registroForm = document.getElementById("registroForm");

if (registroForm) {
    registroForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const nombre = document.getElementById("nombre").value;
        const correo = document.getElementById("correo").value;
        const password = document.getElementById("password").value;

        try {
            const credenciales = await createUserWithEmailAndPassword(
                auth,
                correo,
                password
            );

            await setDoc(
                doc(db, "usuarios", credenciales.user.uid),
                {
                    nombre: nombre,
                    correo: correo,
                    rol: "usuario"
                }
            );

            window.location.href = "login.html";

        } catch (error) {
            console.log("Código:", error.code);
            console.log("Mensaje:", error.message);
            console.log(error);
        }
    });
}


const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const correo = document.getElementById("correoLogin").value;
        const password = document.getElementById("passwordLogin").value;

        try {
            await signInWithEmailAndPassword(
                auth,
                correo,
                password
            );

            window.location.href = "recursos.html";

        } catch (error) {
            console.error(error);
        }
    });
}
