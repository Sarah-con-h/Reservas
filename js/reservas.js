import { db } from "./firebase.js";

import {
collection,
getDocs,
addDoc,
deleteDoc,
doc
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const reservaForm = document.getElementById("reservaForm");
const recursoSelect = document.getElementById("recursoSelect");
const tablaReservas = document.getElementById("tablaReservas");

/* ==========================
CARGAR RECURSOS
========================== */

async function cargarRecursos() {
    if (!recursoSelect) return;

    const querySnapshot = await getDocs(collection(db, "recursos"));

    querySnapshot.forEach((documento) => {
        const recurso = documento.data();
        recursoSelect.innerHTML += `
            <option value="${documento.id}">
                ${recurso.nombre}
            </option>
        `;
    });
}

/* ==========================
CREAR RESERVA
========================== */

if (reservaForm) {
    reservaForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const recursoId = recursoSelect.value;
        const recursoNombre = recursoSelect.options[recursoSelect.selectedIndex].text;
        const fecha = document.getElementById("fecha").value;
        const horaInicio = document.getElementById("horaInicio").value;
        const horaFin = document.getElementById("horaFin").value;

        try {
            await addDoc(
                collection(db, "reservas"),
                {
                    recursoId,
                    recursoNombre,
                    fecha,
                    horaInicio,
                    horaFin
                }
            );

            reservaForm.reset();
            cargarReservas();

        } catch (error) {
            console.error(error);
        }
    });
}

/* ==========================
LISTAR RESERVAS
========================== */

async function cargarReservas() {
    if (!tablaReservas) return;

    tablaReservas.innerHTML = "";

    const querySnapshot = await getDocs(collection(db, "reservas"));

    querySnapshot.forEach((documento) => {
        const reserva = documento.data();

        tablaReservas.innerHTML += `
            <tr>
                <td>${reserva.recursoNombre}</td>
                <td>${reserva.fecha}</td>
                <td>${reserva.horaInicio}</td>
                <td>${reserva.horaFin}</td>
                <td>
                    <button class="btn btn-danger btn-sm eliminar" data-id="${documento.id}">
                        Eliminar
                    </button>
                </td>
            </tr>
        `;
    });

    agregarEventosEliminar();
}

/* ==========================
ELIMINAR RESERVA
========================== */

function agregarEventosEliminar() {
    const botones = document.querySelectorAll(".eliminar");

    botones.forEach((boton) => {
        boton.addEventListener("click", async () => {
            const id = boton.dataset.id;
            const confirmar = confirm("¿Eliminar reserva?");
            if (!confirmar) return;

            await deleteDoc(doc(db, "reservas", id));
            cargarReservas();
        });
    });
}

cargarRecursos();
cargarReservas();
