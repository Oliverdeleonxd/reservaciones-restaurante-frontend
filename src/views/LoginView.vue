<template>
  <div style="min-height:100vh; display:flex; align-items:center; justify-content:center; background:#f5f5f5;">
    <div style="background:white; padding:2rem; border-radius:12px; width:100%; max-width:400px; box-shadow:0 4px 20px rgba(0,0,0,0.1);">
      <h2 style="text-align:center; margin-bottom:1.5rem; color:#1a1a2e;">🔐 Admin Login</h2>

      <div style="margin-bottom:1rem;">
        <label style="display:block; margin-bottom:0.3rem; font-weight:500;">Usuario</label>
        <input v-model="username" type="text" placeholder="admin"
          style="width:100%; padding:0.7rem; border:1px solid #ddd; border-radius:8px; box-sizing:border-box;" />
      </div>

      <div style="margin-bottom:1.5rem;">
        <label style="display:block; margin-bottom:0.3rem; font-weight:500;">Contraseña</label>
        <input v-model="password" type="password" placeholder="••••••••"
          style="width:100%; padding:0.7rem; border:1px solid #ddd; border-radius:8px; box-sizing:border-box;" />
      </div>

      <button @click="handleLogin" :disabled="loading"
        style="width:100%; padding:0.8rem; background:#1a1a2e; color:white; border:none; border-radius:8px; cursor:pointer; font-size:1rem;">
        {{ loading ? 'Entrando...' : 'Entrar' }}
      </button>

      <p v-if="error" style="color:red; text-align:center; margin-top:1rem;">{{ error }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const username = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

async function handleLogin() {
  loading.value = true
  error.value = ''
  try {
    await authStore.login(username.value, password.value)
    router.push('/admin')
  } catch (e) {
    error.value = 'Usuario o contraseña incorrectos.'
  } finally {
    loading.value = false
  }
}
</script>