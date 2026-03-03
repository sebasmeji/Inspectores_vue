<!--ejecuciones para el inicio de secion-->
<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"

//asignacion de varialbles
const router = useRouter()
const usuario = ref("")
const contrasena = ref("")


const fondo = new URL('../assets/imagenes/fondo.jpg', import.meta.url).href

//variables con asignacion espesificas
function iniciarSesion() {
  const usuarioCorrecto = "admin"
  const contrasenaCorrecta = "1234"

  /*condicionales, si el nombre de usuario y la contraseña coinciden puede ingresar, sino muestra 
  suario y/o contraseña incorrecta*/
  if (usuario.value === usuarioCorrecto && contrasena.value === contrasenaCorrecta) {
    router.push("/Preoperacional")
  } else {
    alert("Usuario o contraseña incorrectos")
  }
}
</script>

<!--contenedor del inicio de secion-->
<template>
  <form class="login-container" @submit.prevent="iniciarSesion" novalidate
    :style="{ backgroundImage: `url(${fondo})`, backgroundSize: 'cover', backgroundPosition: 'center' }">
    <div class="card">
      <h2>BIENVENIDO INSPECTOR</h2>
      <input v-model="usuario" placeholder="Usuario" type="text" autofocus aria-label="Usuario" />
      <input v-model="contrasena" placeholder="Contraseña" type="password" aria-label="Contraseña" />
      <button type="submit" class="btn-primary">ENTRAR</button>
      <a class="forgot" href="#">Olvidé mi contraseña</a>
    </div>
  </form>
</template>

<!--estilo y diseño-->
<style scoped>
.login-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 97vh;
  font-family: "Roboto", sans-serif;
}

h2 {
  margin-bottom: 10px;
  color: #333;
}

input[type="text"],
input[type="password"] {
  display: block;
  margin: 10px auto;
  padding: 10px;
  width: 200px;
  border: 1px solid #37373b;
  border-radius: 20px;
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
  background-color: #55525256;
}

a {
  display: block;
  margin-top: 10px;
  font-size: 13px;
  color: #111111;
  text-decoration: underline;
}

.login-container {
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: "Roboto", sans-serif;
  padding: 0px;
}

h2 {
  margin-bottom: 20px;
  color: #0c0000;
  font-size: 20px;
  letter-spacing: 0.98px;
}


.card {
  background: linear-gradient(20deg, #ffffffa2 10%, #0311d373 100%);
  padding: 15px 35px;
  border-radius: 25px;
  width: 340px;
  box-shadow: 0 12px 40px rgb(0, 0, 0);
  text-align: center;
}

.card input[type="text"],
.card input[type="password"] {
  display: block;
  width: 100%;
  margin: 8px 0 14px 0;
  padding: 10px 24px;
  border: 1px solid #212122;
  border-radius: 10px;
  box-sizing: border-box;
  transition: box-shadow 0.18s ease, border-color 0.18s ease;
}

.card input:focus {
  outline: none;
  border-color: #575353;
  box-shadow: 0 4px 18px rgba(10, 15, 92, 0.16);
}

.btn-primary {
  background: rgba(65, 62, 62, 0.747);
  color: rgb(5, 5, 5);
  border: none;
  padding: 10px 20px;
  border-radius: 20px;
  cursor: pointer;
  display: inline-block;
  width: auto;
  min-width: 140px;
  font-weight: 600;
  margin: 12px auto 0;
}

.forgot {
  display: block;
  margin-top: 22px;
  font-size: 14px;
  color: #000094;
  text-decoration: none;
}

.forgot:hover {
  text-decoration: underline
}
</style>