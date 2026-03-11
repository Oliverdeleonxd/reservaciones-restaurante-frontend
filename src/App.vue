<template>
  <div>
    <nav style="background:linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); padding:0 2rem; height:64px; display:flex; justify-content:space-between; align-items:center; box-shadow:0 2px 12px rgba(0,0,0,0.15);">
      <router-link to="/" style="text-decoration:none; display:flex; align-items:center; gap:0.5rem;">
        <span style="font-size:1.5rem;">🍽️</span>
        <span style="color:white; font-weight:700; font-size:1.1rem; letter-spacing:0.5px;">Restaurante</span>
      </router-link>

      <div style="display:flex; gap:0.5rem; align-items:center;">
        <router-link to="/" style="text-decoration:none;">
          <span :style="isActive('/') ? navActivStyle : navLinkStyle">Reservar</span>
        </router-link>
        <router-link to="/cancelar" style="text-decoration:none;">
          <span :style="isActive('/cancelar') ? navActivStyle : navLinkStyle">Cancelar Reserva</span>
        </router-link>
        <router-link to="/login" style="text-decoration:none;">
          <span style="padding:0.4rem 1rem; background:rgba(255,255,255,0.15); color:white; border-radius:8px; font-size:0.9rem; font-weight:500; border:1px solid rgba(255,255,255,0.2);">
            Admin
          </span>
        </router-link>
      </div>
    </nav>
    <router-view />
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()

const navLinkStyle = 'padding:0.4rem 1rem; color:rgba(255,255,255,0.75); border-radius:8px; font-size:0.9rem; font-weight:500; transition:all 0.2s;'
const navActivStyle = 'padding:0.4rem 1rem; color:white; background:rgba(255,255,255,0.15); border-radius:8px; font-size:0.9rem; font-weight:600;'

function isActive(path) {
  return route.path === path
}
</script>