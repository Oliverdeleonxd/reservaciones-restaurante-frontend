<template>
  <div style="min-height:100vh; background:#f0f2f5; padding:2rem;">
    <div style="max-width:600px; margin:0 auto;">
      <div style="text-align:center; margin-bottom:2rem;">
        <h1 style="color:#1a1a2e; font-size:2rem; margin-bottom:0.3rem;">🍽️ Reserva tu Mesa</h1>
        <p style="color:#888;">Completa el formulario para reservar tu lugar</p>
      </div>

      <div style="background:white; padding:2rem; border-radius:16px; box-shadow:0 4px 24px rgba(0,0,0,0.08);">

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem; margin-bottom:1rem;">
          <div>
            <label style="display:block; margin-bottom:0.4rem; font-weight:600; font-size:0.9rem; color:#333;">Nombre *</label>
            <input v-model="form.nombre" type="text" placeholder="Daniel Pérez"
              style="width:100%; padding:0.75rem; border:1.5px solid #e0e0e0; border-radius:10px; box-sizing:border-box; font-size:0.95rem; outline:none;" />
          </div>
          <div>
            <label style="display:block; margin-bottom:0.4rem; font-weight:600; font-size:0.9rem; color:#333;">Teléfono *</label>
            <input v-model="form.telefono" type="text" placeholder="6000-0000"
              style="width:100%; padding:0.75rem; border:1.5px solid #e0e0e0; border-radius:10px; box-sizing:border-box; font-size:0.95rem;" />
          </div>
        </div>

        <div style="margin-bottom:1rem;">
          <label style="display:block; margin-bottom:0.4rem; font-weight:600; font-size:0.9rem; color:#333;">Email *</label>
          <input v-model="form.email" type="email" placeholder="daniel@correo.com"
            style="width:100%; padding:0.75rem; border:1.5px solid #e0e0e0; border-radius:10px; box-sizing:border-box; font-size:0.95rem;" />
        </div>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem; margin-bottom:1rem;">
          <div>
            <label style="display:block; margin-bottom:0.4rem; font-weight:600; font-size:0.9rem; color:#333;">Fecha *</label>
            <input v-model="form.fecha" @change="verificarDisponibilidad" type="date" :min="hoy"
              style="width:100%; padding:0.75rem; border:1.5px solid #e0e0e0; border-radius:10px; box-sizing:border-box; font-size:0.95rem;" />
          </div>
          <div>
            <label style="display:block; margin-bottom:0.4rem; font-weight:600; font-size:0.9rem; color:#333;">Personas *</label>
            <input v-model="form.personas" @change="verificarDisponibilidad" type="number" min="1" max="20"
              style="width:100%; padding:0.75rem; border:1.5px solid #e0e0e0; border-radius:10px; box-sizing:border-box; font-size:0.95rem;" />
          </div>
        </div>

        <!-- Horarios disponibles -->
        <div style="margin-bottom:1.5rem;">
          <label style="display:block; margin-bottom:0.4rem; font-weight:600; font-size:0.9rem; color:#333;">Hora *</label>

          <div v-if="loadingDisponibilidad" style="text-align:center; padding:1rem; color:#888;">
            ⏳ Verificando disponibilidad...
          </div>

          <div v-else-if="horariosDisponibles.length > 0"
            style="display:flex; flex-wrap:wrap; gap:0.5rem;">
            <button v-for="h in horariosDisponibles" :key="h"
              @click="form.hora = h + ':00'"
              :style="form.hora === h + ':00'
                ? 'padding:0.5rem 1rem; background:#1a1a2e; color:white; border:none; border-radius:8px; cursor:pointer; font-weight:600;'
                : 'padding:0.5rem 1rem; background:#f0f2f5; color:#1a1a2e; border:1.5px solid #e0e0e0; border-radius:8px; cursor:pointer;'">
              {{ h }}
            </button>
          </div>

          <div v-else-if="mensajeDisponibilidad"
            style="padding:0.75rem; background:#fff3cd; border-radius:10px; color:#856404; font-size:0.9rem;">
            ⚠️ {{ mensajeDisponibilidad }}
          </div>

          <div v-else style="padding:0.75rem; background:#f0f2f5; border-radius:10px; color:#888; font-size:0.9rem;">
            Selecciona una fecha y número de personas para ver disponibilidad.
          </div>
        </div>

        <button @click="hacerReserva" :disabled="loading || !form.hora"
          style="width:100%; padding:1rem; background:#1a1a2e; color:white; border:none; border-radius:10px; cursor:pointer; font-size:1rem; font-weight:600; opacity: 1;"
          :style="(!form.hora || loading) ? 'opacity:0.6; cursor:not-allowed;' : 'opacity:1; cursor:pointer;'">
          {{ loading ? '⏳ Reservando...' : '✅ Confirmar Reserva' }}
        </button>

        <p v-if="error" style="color:#e74c3c; text-align:center; margin-top:1rem; font-size:0.9rem;">⚠️ {{ error }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import api from '../services/api'

const router = useRouter()
const hoy = new Date().toISOString().split('T')[0]

const form = reactive({
  nombre: '', email: '', telefono: '',
  fecha: '', hora: '', personas: 2
})

const horariosDisponibles = ref([])
const loadingDisponibilidad = ref(false)
const mensajeDisponibilidad = ref('')
const loading = ref(false)
const error = ref('')

async function verificarDisponibilidad() {
  if (!form.fecha || !form.personas) return
  loadingDisponibilidad.value = true
  mensajeDisponibilidad.value = ''
  horariosDisponibles.value = []
  form.hora = ''
  try {
    const res = await api.get(`/availability/?date=${form.fecha}&personas=${form.personas}`)
    horariosDisponibles.value = res.data.horarios_disponibles
    if (horariosDisponibles.value.length === 0) {
      mensajeDisponibilidad.value = 'No hay disponibilidad para la fecha y personas seleccionadas.'
    }
  } catch {
    mensajeDisponibilidad.value = 'Error al verificar disponibilidad.'
  } finally {
    loadingDisponibilidad.value = false
  }
}

function validarFormulario() {
  if (!form.nombre || !form.email || !form.telefono || !form.fecha || !form.hora || !form.personas) {
    error.value = 'Todos los campos son obligatorios.'
    return false
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(form.email)) {
    error.value = 'El email no es válido.'
    return false
  }
  return true
}

async function hacerReserva() {
  error.value = ''
  if (!validarFormulario()) return
  loading.value = true
  try {
    const res = await api.post('/reservations/', {
      nombre: form.nombre, email: form.email, telefono: form.telefono,
      fecha: form.fecha, hora: form.hora, personas: form.personas
    })
    router.push({
      path: '/confirmacion',
      query: {
        codigo: res.data.codigo_cancelacion,
        mesa: res.data.mesa,
        fecha: res.data.fecha,
        hora: res.data.hora,
        nombre: form.nombre
      }
    })
  } catch (e) {
    error.value = e.response?.data?.error || 'Error al crear la reserva.'
  } finally {
    loading.value = false
  }
}
</script>