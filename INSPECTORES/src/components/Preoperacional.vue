<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router";

// Enrutador para movernos a la siguiente pantalla cuando se pulse "siguiente".
const router = useRouter()

// ----- Campos que guarda el formulario -----
// Los pongo como "reactivos" para poder enlazarlos con los inputs.
// Explicación rápida: cada uno guarda lo que escribe el usuario.
const cedula = ref("")   // aquí queda la cédula del inspector (solo números)
const placa = ref("")    // la placa del vehículo (se fuerza a mayúsculas)
const modelo = ref("")   // año/modelo del vehículo (4 dígitos)
const comentario = ref("")// observaciones libres, campo de texto


// ----- Funciones que limpian/normalizan lo que escribe el usuario -----
// Las siguientes funciones se llaman en cada pulsación y mantienen
// el valor en el formato que queremos (sin letras en la cédula, etc.).
function onCedulaInput(e) {
    // Me quedo sólo con los dígitos y corto a 10 caracteres por seguridad.
    const cleaned = e.target.value.replace(/\D+/g, '').slice(0, 10)
    cedula.value = cleaned
}

function onPlacaInput(e) {
    // Paso a mayúsculas, quito espacios y cualquier carácter raro,
    // luego limito a 6 para que no se pase de longitud.
    const cleaned = e.target.value.toUpperCase().replace(/\s+/g, '').replace(/[^A-Z0-9]/g, '').slice(0, 6)
    placa.value = cleaned
}

function onModeloInput(e) {
    // Sólo dígitos y máximo 4 caracteres (ej. 2020)
    const cleaned = e.target.value.replace(/\D+/g, '').slice(0, 4)
    modelo.value = cleaned
}
</script>

<template>
    <div class="Preoperacional">
        <!-- Título de la página -->
        <h1>PREOPERACIONAL</h1>
        <h3>ESPUMAS PLASTICAS S.A.S</h3>

        <!-- Datos del inspector: cédula, placa y modelo del vehículo -->
        <section class="datos">
            <div class="vehiculo">
                <h4>DATOS DEL INSPECTOR.</h4>
                <!-- cédula: sólo números. Si escribe otra cosa, la función la limpia al vuelo -->
                <input id="cedula" v-model="cedula" placeholder="Cédula Ciudadanía" type="text" inputmode="numeric"
                    pattern="\d{8,10}" maxlength="10" minlength="8" @input="onCedulaInput"
                    title="Sólo números. Mínimo 8, máximo 10 dígitos" />

                <!-- placas: se ven en mayúsculas y se limita a 6 caracteres -->
                <input id="placa" v-model="placa" placeholder="Placas" type="text" maxlength="6"
                    pattern="[A-Za-z0-9]{6}" title="6 caracteres alfanuméricos" @input="onPlacaInput"
                    style="text-transform:uppercase" />

                <!-- modelo: año o número de modelo con 4 dígitos -->
                <input id="modelo" v-model="modelo" placeholder="Modelo" type="text" inputmode="numeric" maxlength="4"
                    @input="onModeloInput" title="Sólo 4 dígitos numéricos" />
            </div>
        </section>

        <!-- A continuación vienen las comprobaciones mecánicas del vehículo.
           Cada bloque es una pregunta sencilla con casillas para marcar. -->
        <h2>ESTADO MECANICO DEL VEHICULO</h2>
        <section class="bloque">
            <h4>* FUNCIONAMINTO DEL PITO.</h4>
            <div class="vehiculo">
                <label><input type="checkbox" />Cumple</label>
                <label><input type="checkbox" />No cumple</label>
            </div>
        </section>

        <section class="bloque">
            <h4>* NIVEL DE CONBUSTIBLE.</h4>
            <div class="vehiculo">
                <label><input type="checkbox" />lleno</label>
                <label><input type="checkbox" />Medio</label>
                <label><input type="checkbox" />Reserva</label>
            </div>
        </section>

        <section class="bloque">
            <h4>* ESTADO DE LOS ESPEJOS RETROVISORES.</h4>
            <div class="vehiculo">
                <label><input type="checkbox" />Cumple</label>
                <label><input type="checkbox" />No cumple</label>
            </div>
        </section>

        <section class="bloque">
            <h4>* LUZ TRACERA (STOP).</h4>
            <div class="vehiculo">
                <label><input type="checkbox" />Cumple</label>
                <label><input type="checkbox" />No cumple</label>
            </div>
        </section>

        <section class="bloque">
            <h4>* ESTADO DE LOS ESCALA-PIES.</h4>
            <div class="vehiculo">
                <label><input type="checkbox" />Cumple</label>
                <label><input type="checkbox" />No cumple</label>
            </div>
        </section>

        <section class="bloque">
            <h4>* ESTADO DE LLANTAS.</h4>
            <div class="vehiculo">
                <label><input type="checkbox" />Cumple</label>
                <label><input type="checkbox" />No cumple</label>
            </div>
        </section>

        <section class="bloque">
            <h4>* NIVEL DE ACEITE.</h4>
            <div class="vehiculo">
                <label><input type="checkbox" />Cumple</label>
                <label><input type="checkbox" />No cumple</label>
            </div>
        </section>

        <section class="bloque">
            <h4>* LUBRICACION Y FUNCIONAMIENTO DEL KIT DE ARRASTRE.</h4>
            <div class="vehiculo">
                <label><input type="checkbox" />Cumple</label>
                <label><input type="checkbox" />No cumple</label>
            </div>
        </section>

        <section class="bloque">
            <h4>* FUGAS DE LIQUIDOS.</h4>
            <div class="vehiculo">
                <label><input type="checkbox" />Tiene</label>
                <label><input type="checkbox" />No tiene</label>
            </div>
        </section>

        <section class="bloque">
            <h4>* FUNCIONAMINTO DE LOS FRENOS (TRACEROS Y DELANTEROS).</h4>
            <div class="vehiculo">
                <label><input type="checkbox" />Cumple</label>
                <label><input type="checkbox" />No cumple</label>
            </div>
        </section>

        <section class="bloque">
            <h4>* LIMPIEZA DEL VEHICULO.</h4>
            <div class="vehiculo">
                <label><input type="checkbox" />Cumple</label>
                <label><input type="checkbox" />No cumple</label>
            </div>
        </section>

        <section class="bloque">
            <h4>* CASCO DE SEGURIDAD.</h4>
            <div class="vehiculo">
                <label><input type="checkbox" />Cumple</label>
                <label><input type="checkbox" />No cumple</label>
            </div>
        </section>

        <section class="bloque">
            <h4>* FUNCIONAMIENTO DE LUCES.</h4>
            <div class="vehiculo">
                <label><input type="checkbox" />Cumple</label>
                <label><input type="checkbox" />No cumple</label>
            </div>
        </section>

        <section class="bloque">
            <h4>* FUNCIONAMINTO DEL TABLERO (VELOCIMETRO).</h4>
            <div class="vehiculo">
                <label><input type="checkbox" />Cumple</label>
                <label><input type="checkbox" />No cumple</label>
            </div>
        </section>

        <!-- Campo libre para que el inspector deje observaciones o notas extras -->
        <section class="comentario">
            <div>
                <h4>* ESTADO DEL VEHICULO.</h4>
                <label>
                    <textarea id="comentario" v-model="comentario" name="comentario" rows="4"
                        placeholder="Si tiene alguna observacion de su vehiculo colocarla, de lo contrario omitir respuesta."></textarea>
                </label>
            </div>
        </section>

        <!-- Botón para ir a la siguiente pantalla. No hace validación avanzada aquí,
             sólo lleva al usuario a la pantalla de solicitud de visita. -->
        <button @click="router.push('/Solicitud_visita')">siguiente</button>

    </div>
</template>

<style scoped>
/* Estilos simples para dejar el formulario legible y con espaciado cómodo.
    Nada muy sofisticado: fuentes, tamaños y controles básicos. */
.Preoperacional {
    font-family: "Roboto", sans-serif;
    color: rgb(48, 11, 11);
    width: auto;
    margin: auto;
}

h2,
h1,
h3 {
    text-align: center;
    margin: 10px;

}

h4 {
    text-align: flex;
    margin: 30px;
}

.datos {
    width: 30%;
    margin-top: 15px;
    border-radius: 50px;
}

input[type="text"],
input[type="number"] {
    display: block;
    margin: 5px;
    padding: 5px;
    width: 200px;
    border: 1px solid black;
    border-radius: 14px;
}

textarea {
    display: block;
    margin: 5px;
    padding: 8px;
    width: 400px;
    border: 1px solid black;
    border-radius: 8px;
    resize: vertical;
}

button {
    background-color: #212225;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 50px;
    cursor: pointer;
    margin-top: 30px;
}

button:hover {
    background-color: #0a0a0a56;
}
</style>
