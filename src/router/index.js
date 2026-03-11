import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ConfirmacionView from '../views/ConfirmacionView.vue'
import AdminView from '../views/AdminView.vue'
import LoginView from '../views/LoginView.vue'
import CancelarView from '../views/CancelarView.vue'

const routes = [
    { path: '/', component: HomeView },
    { path: '/confirmacion', component: ConfirmacionView },
    { path: '/cancelar', component: CancelarView },
    { path: '/admin', component: AdminView, meta: { requiresAuth: true } },
    { path: '/login', component: LoginView },
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

router.beforeEach((to, from, next) => {
    const token = localStorage.getItem('access_token')
    if (to.meta.requiresAuth && !token) {
        next('/login')
    } else {
        next()
    }
})

export default router