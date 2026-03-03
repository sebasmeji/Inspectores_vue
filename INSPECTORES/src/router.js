import { createRouter, createWebHistory } from 'vue-router'
import Login from './components/Login.vue'
import Preoperacional from './components/Preoperacional.vue'
import Solicitud_visita from './components/Solicitud_visita.vue'
import Toma_medida from './components/Toma_medida.vue'

const routes = [
  { path: '/', name:'Login', component: Login },
  { path: '/Preoperacional', name:'Preoperacional', component: Preoperacional },  
  { path: '/Solicitud_visita', name:'Solicitud_visita' , component: Solicitud_visita },  
  { path: '/Toma_medida', name:'Toma_medida' , component: Toma_medida },  
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router