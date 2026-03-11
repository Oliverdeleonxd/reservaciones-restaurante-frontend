<template>
  <div style="min-height:100vh; background:#f5f5f5; padding:2rem;">
    <div style="max-width:900px; margin:0 auto;">

      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:2rem;">
        <h1 style="color:#1a1a2e;">⚙️ Panel Administrador</h1>
        <button @click="cerrarSesion"
          style="padding:0.5rem 1rem; background:#e74c3c; color:white; border:none; border-radius:8px; cursor:pointer;">
          Cerrar sesión
        </button>
      </div>

      <!-- Métricas -->
      <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:1rem; margin-bottom:2rem;">
        <div style="background:white; padding:1.5rem; border-radius:12px; text-align:center; box-shadow:0 2px 10px rgba(0,0,0,0.08);">
          <div style="font-size:2rem; font-weight:bold; color:#1a1a2e;">{{ metricas.total_mesas }}</div>
          <div style="color:#666;">Mesas activas</div>
        </div>
        <div style="background:white; padding:1.5rem; border-radius:12px; text-align:center; box-shadow:0 2px 10px rgba(0,0,0,0.08);">
          <div style="font-size:2rem; font-weight:bold; color:#27ae60;">{{ metricas.reservas_confirmadas }}</div>
          <div style="color:#666;">Reservas hoy</div>
        </div>
        <div style="background:white; padding:1.5rem; border-radius:12px; text-align:center; box-shadow:0 2px 10px rgba(0,0,0,0.08);">
          <div style="font-size:2rem; font-weight:bold; color:#e67e22;">{{ metricas.ocupacion_porcentaje }}%</div>
          <div style="color:#666;">Ocupación hoy</div>
        </div>
      </div>

      <!-- Tabs -->
      <div style="display:flex; gap:1rem; margin-bottom:1.5rem;">
        <button @click="tab = 'reservaciones'" :style="tabStyle(tab === 'reservaciones')">Reservaciones</button>
        <button @click="tab = 'mesas'" :style="tabStyle(tab === 'mesas')">Mesas</button>
      </div>

      <!-- Tab Reservaciones -->
      <div v-if="tab === 'reservaciones'" style="background:white; padding:1.5rem; border-radius:12px; box-shadow:0 2px 10px rgba(0,0,0,0.08);">
        <div style="display:flex; gap:1rem; margin-bottom:1rem;">
          <input v-model="filtroFecha" type="date"
            style="padding:0.6rem; border:1px solid #ddd; border-radius:8px;" />
          <select v-model="filtroEstado"
            style="padding:0.6rem; border:1px solid #ddd; border-radius:8px;">
            <option value="">Todos los estados</option>
            <option value="confirmada">Confirmada</option>
            <option value="cancelada">Cancelada</option>
          </select>
          <button @click="cargarReservaciones"
            style="padding:0.6rem 1rem; background:#1a1a2e; color:white; border:none; border-radius:8px; cursor:pointer;">
            Filtrar
          </button>
        </div>

        <table style="width:100%; border-collapse:collapse;">
          <thead>
            <tr style="background:#f8f9fa;">
              <th style="padding:0.7rem; text-align:left; border-bottom:2px solid #ddd;">Nombre</th>
              <th style="padding:0.7rem; text-align:left; border-bottom:2px solid #ddd;">Fecha</th>
              <th style="padding:0.7rem; text-align:left; border-bottom:2px solid #ddd;">Hora</th>
              <th style="padding:0.7rem; text-align:left; border-bottom:2px solid #ddd;">Mesa</th>
              <th style="padding:0.7rem; text-align:left; border-bottom:2px solid #ddd;">Estado</th>
              <th style="padding:0.7rem; text-align:left; border-bottom:2px solid #ddd;">Acción</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="r in reservaciones" :key="r.id" style="border-bottom:1px solid #eee;">
              <td style="padding:0.7rem;">{{ r.nombre }}</td>
              <td style="padding:0.7rem;">{{ r.fecha }}</td>
              <td style="padding:0.7rem;">{{ r.hora }}</td>
              <td style="padding:0.7rem;">Mesa {{ r.mesa }}</td>
              <td style="padding:0.7rem;">
                <span :style="estadoStyle(r.estado)">{{ r.estado }}</span>
              </td>
              <td style="padding:0.7rem;">
                <button v-if="r.estado === 'confirmada'" @click="cancelarReservacion(r.id)"
                  style="padding:0.3rem 0.7rem; background:#e74c3c; color:white; border:none; border-radius:6px; cursor:pointer; font-size:0.85rem;">
                  Cancelar
                </button>
              </td>
            </tr>
            <tr v-if="reservaciones.length === 0">
              <td colspan="6" style="text-align:center; padding:2rem; color:#666;">No hay reservaciones.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Tab Mesas -->
      <div v-if="tab === 'mesas'" style="background:white; padding:1.5rem; border-radius:12px; box-shadow:0 2px 10px rgba(0,0,0,0.08);">
        <h3 style="margin-bottom:1rem;">Agregar Mesa</h3>
        <div style="display:flex; gap:1rem; margin-bottom:1.5rem;">
          <input v-model="nuevaMesa.numero" placeholder="Número (ej: M4)"
            style="padding:0.6rem; border:1px solid #ddd; border-radius:8px; flex:1;" />
          <input v-model="nuevaMesa.capacidad" type="number" placeholder="Capacidad"
            style="padding:0.6rem; border:1px solid #ddd; border-radius:8px; width:120px;" />
          <button @click="agregarMesa"
            style="padding:0.6rem 1rem; background:#27ae60; color:white; border:none; border-radius:8px; cursor:pointer;">
            + Agregar
          </button>
        </div>

        <table style="width:100%; border-collapse:collapse;">
          <thead>
            <tr style="background:#f8f9fa;">
              <th style="padding:0.7rem; text-align:left; border-bottom:2px solid #ddd;">Número</th>
              <th style="padding:0.7rem; text-align:left; border-bottom:2px solid #ddd;">Capacidad</th>
              <th style="padding:0.7rem; text-align:left; border-bottom:2px solid #ddd;">Estado</th>
              <th style="padding:0.7rem; text-align:left; border-bottom:2px solid #ddd;">Acción</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="m in mesas" :key="m.id" style="border-bottom:1px solid #eee;">
              <td style="padding:0.7rem;">{{ m.numero }}</td>
              <td style="padding:0.7rem;">{{ m.capacidad }} personas</td>
              <td style="padding:0.7rem;">
                <span :style="m.activa ? 'color:green' : 'color:red'">
                  {{ m.activa ? 'Activa' : 'Inactiva' }}
                </span>
              </td>
              <td style="padding:0.7rem;">
                <button @click="eliminarMesa(m.id)"
                  style="padding:0.3rem 0.7rem; background:#e74c3c; color:white; border:none; border-radius:6px; cursor:pointer; font-size:0.85rem;">
                  Eliminar
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import api from '../services/api'

const router = useRouter()
const authStore = useAuthStore()

const tab = ref('reservaciones')
const reservaciones = ref([])
const mesas = ref([])
const filtroFecha = ref('')
const filtroEstado = ref('')
const metricas = ref({ total_mesas: 0, reservas_confirmadas: 0, ocupacion_porcentaje: 0 })
const nuevaMesa = ref({ numero: '', capacidad: 2 })

function tabStyle(activo) {
  return activo
    ? 'padding:0.6rem 1.2rem; background:#1a1a2e; color:white; border:none; border-radius:8px; cursor:pointer;'
    : 'padding:0.6rem 1.2rem; background:white; color:#1a1a2e; border:1px solid #ddd; border-radius:8px; cursor:pointer;'
}

function estadoStyle(estado) {
  return estado === 'confirmada'
    ? 'background:#d4edda; color:#155724; padding:0.2rem 0.6rem; border-radius:12px; font-size:0.85rem;'
    : 'background:#f8d7da; color:#721c24; padding:0.2rem 0.6rem; border-radius:12px; font-size:0.85rem;'
}

async function cargarReservaciones() {
  let url = '/reservaciones/?'
  if (filtroFecha.value) url += `fecha=${filtroFecha.value}&`
  if (filtroEstado.value) url += `estado=${filtroEstado.value}`
  const res = await api.get(url)
  reservaciones.value = res.data
}

async function cargarMesas() {
  const res = await api.get('/mesas/')
  mesas.value = res.data
}

async function cargarMetricas() {
  const res = await api.get('/admin-panel/metrics/')
  metricas.value = res.data
}

async function cancelarReservacion(id) {
  if (!confirm('¿Cancelar esta reservación?')) return
  await api.post(`/admin-panel/reservations/${id}/cancel/`)
  cargarReservaciones()
  cargarMetricas()
}

async function agregarMesa() {
  if (!nuevaMesa.value.numero || !nuevaMesa.value.capacidad) return
  await api.post('/mesas/', nuevaMesa.value)
  nuevaMesa.value = { numero: '', capacidad: 2 }
  cargarMesas()
}

async function eliminarMesa(id) {
  if (!confirm('¿Eliminar esta mesa?')) return
  try {
    await api.delete(`/mesas/${id}/`)
    cargarMesas()
  } catch (e) {
    alert(e.response?.data?.error || 'No se puede eliminar esta mesa.')
  }
}

function cerrarSesion() {
  authStore.logout()
  router.push('/login')
}

onMounted(() => {
  cargarReservaciones()
  cargarMesas()
  cargarMetricas()
})
</script>