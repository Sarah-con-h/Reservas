import { db } from "./firebase.js";

import {
collection,
addDoc,
getDocs,
deleteDoc,
doc
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const recursoForm = document.getElementById("recursoForm");
const tablaRecursos = document.getElementById("tablaRecursos");

/* ==========================
CREAR RECURSO
========================== */

if (recursoForm) {

    recursoForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const nombre = document.getElementById("nombreRecurso").value;
        const tipo = document.getElementById("tipoRecurso").value;
        const capacidad = document.getElementById("capacidad").value;

        try {
            await addDoc(
                collection(db, "recursos"),
                {
                    nombre: nombre,
                    tipo: tipo,
                    capacidad: capacidad
                }
            );

            recursoForm.reset();
            cargarRecursos();

        } catch (error) {
            console.error(error);
        }
    });
}

/* ==========================
LISTAR RECURSOS
========================== */

async function cargarRecursos() {
    if (!tablaRecursos) return;

    tablaRecursos.innerHTML = "";

    try {
        const querySnapshot = await getDocs(collection(db, "recursos"));

        querySnapshot.forEach((documento) => {
            const recurso = documento.data();

            tablaRecursos.innerHTML += `
                <tr>
                    <td>${recurso.nombre}</td>
                    <td>${recurso.tipo}</td>
                    <td>${recurso.capacidad}</td>
                    <td>
                        <button class="btn btn-danger btn-sm eliminar" data-id="${documento.id}">
                            Eliminar
                        </button>
                    </td>
                </tr>
            `;
        });

        agregarEventosEliminar();
    } catch (error) {
        console.error(error);
    }
}
function agregarEventosEliminar() {
    const botones = document.querySelectorAll(".eliminar");

    botones.forEach((boton) => {
        boton.addEventListener("click", async () => {
            const id = boton.dataset.id;
            const confirmar = confirm("¿Desea eliminar este recurso?");
            if (!confirmar) return;

            try {
                await deleteDoc(doc(db, "recursos", id));
                cargarRecursos();
            } catch (error) {
                console.error(error);
            }
        });
    });
}

cargarRecursos();
