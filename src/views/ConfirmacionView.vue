<template>
  <div style="min-height:100vh; background:#f5f5f5; display:flex; align-items:center; justify-content:center; padding:2rem;">
    <div style="background:white; padding:2rem; border-radius:12px; max-width:500px; width:100%; box-shadow:0 4px 20px rgba(0,0,0,0.1); text-align:center;">
      <div style="font-size:4rem; margin-bottom:1rem;">✅</div>
      <h2 style="color:#1a1a2e; margin-bottom:0.5rem;">¡Reserva Confirmada!</h2>
      <p style="color:#666; margin-bottom:2rem;">Hola <strong>{{ nombre }}</strong>, tu mesa está reservada.</p>

      <div style="background:#f8f9fa; padding:1.5rem; border-radius:8px; margin-bottom:1.5rem; text-align:left;">
        <p><strong>📅 Fecha:</strong> {{ fecha }}</p>
        <p><strong>⏰ Hora:</strong> {{ hora }}</p>
        <p><strong>🪑 Mesa:</strong> {{ mesa }}</p>
        <p style="margin-top:1rem; padding-top:1rem; border-top:1px solid #ddd;">
          <strong>🔑 Código de cancelación:</strong><br>
          <code style="background:#fff3cd; padding:0.3rem 0.6rem; border-radius:4px; font-size:0.85rem; word-break:break-all;">{{ codigo }}</code>
        </p>
      </div>

      <p style="color:#666; font-size:0.9rem; margin-bottom:1.5rem;">
        Guarda tu código de cancelación. Lo necesitarás si deseas cancelar tu reserva.
      </p>

      <button @click="cancelar" v-if="!cancelado" :disabled="cancelando"
        style="padding:0.7rem 1.5rem; background:#e74c3c; color:white; border:none; border-radius:8px; cursor:pointer; margin-right:1rem;">
        {{ cancelando ? 'Cancelando...' : '❌ Cancelar Reserva' }}
      </button>

      <p v-if="cancelado" style="color:#e74c3c; font-weight:600; margin-bottom:1rem;">Reserva cancelada exitosamente.</p>

      <router-link to="/"
        style="padding:0.7rem 1.5rem; background:#1a1a2e; color:white; border-radius:8px; text-decoration:none; display:inline-block;">
        🏠 Hacer otra reserva
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import api from '../services/api'

const route = useRoute()

const codigo = route.query.codigo
const mesa = route.query.mesa
const fecha = route.query.fecha
const hora = route.query.hora
const nombre = route.query.nombre

const cancelando = ref(false)
const cancelado = ref(false)

async function cancelar() {
  cancelando.value = true
  try {
    await api.post(`/reservations/cancel/${codigo}/`)
    cancelado.value = true
  } catch (e) {
    alert('Error al cancelar la reserva.')
  } finally {
    cancelando.value = false
  }
}
</script>