<template>
  <div style="min-height:100vh; background:#f0f2f5; display:flex; align-items:center; justify-content:center; padding:2rem;">
    <div style="background:white; padding:2rem; border-radius:16px; max-width:480px; width:100%; box-shadow:0 4px 24px rgba(0,0,0,0.08);">

      <div style="text-align:center; margin-bottom:2rem;">
        <div style="font-size:3rem; margin-bottom:0.5rem;">❌</div>
        <h2 style="color:#1a1a2e; margin-bottom:0.3rem;">Cancelar Reserva</h2>
        <p style="color:#888; font-size:0.9rem;">Ingresa tu código de cancelación</p>
      </div>

      <div style="margin-bottom:1.5rem;">
        <label style="display:block; margin-bottom:0.4rem; font-weight:600; font-size:0.9rem; color:#333;">
          Código de cancelación *
        </label>
        <input v-model="codigo" type="text"
          placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
          style="width:100%; padding:0.75rem; border:1.5px solid #e0e0e0; border-radius:10px; box-sizing:border-box; font-size:0.9rem; font-family:monospace;" />
      </div>

      <button @click="cancelar" :disabled="loading || !codigo"
        :style="(!codigo || loading)
          ? 'width:100%; padding:0.9rem; background:#e74c3c; color:white; border:none; border-radius:10px; font-size:1rem; font-weight:600; opacity:0.6; cursor:not-allowed;'
          : 'width:100%; padding:0.9rem; background:#e74c3c; color:white; border:none; border-radius:10px; font-size:1rem; font-weight:600; cursor:pointer;'">
        {{ loading ? '⏳ Cancelando...' : 'Cancelar mi Reserva' }}
      </button>

      <!-- Error -->
      <div v-if="error"
        style="margin-top:1rem; padding:0.75rem; background:#fff3cd; border-radius:10px; color:#856404; text-align:center; font-size:0.9rem;">
        ⚠️ {{ error }}
      </div>

      <!-- Éxito -->
      <div v-if="cancelado"
        style="margin-top:1rem; padding:1rem; background:#d4edda; border-radius:10px; text-align:center;">
        <p style="color:#155724; font-weight:600; margin-bottom:0.5rem;">✅ Reserva cancelada exitosamente</p>
        <router-link to="/"
          style="color:#155724; font-size:0.9rem;">
          ← Hacer una nueva reserva
        </router-link>
      </div>

      <div style="text-align:center; margin-top:1.5rem;">
        <router-link to="/" style="color:#888; font-size:0.85rem; text-decoration:none;">
          ← Volver al inicio
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import api from '../services/api'

const codigo = ref('')
const loading = ref(false)
const error = ref('')
const cancelado = ref(false)

async function cancelar() {
  error.value = ''
  cancelado.value = false
  loading.value = true
  try {
    await api.post(`/reservations/cancel/${codigo.value}/`)
    cancelado.value = true
    codigo.value = ''
  } catch (e) {
    error.value = e.response?.data?.error || 'Código inválido o reserva ya cancelada.'
  } finally {
    loading.value = false
  }
}
</script>