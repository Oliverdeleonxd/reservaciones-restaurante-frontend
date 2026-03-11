import { defineStore } from 'pinia'
import api from '../services/api'

export const useAuthStore = defineStore('auth', {
    state: () => ({
        token: localStorage.getItem('access_token') || null,
        isAuthenticated: !!localStorage.getItem('access_token')
    }),

    actions: {
        async login(username, password) {
            const response = await api.post('/auth/login/', { username, password })
            this.token = response.data.access
            this.isAuthenticated = true
            localStorage.setItem('access_token', response.data.access)
        },

        logout() {
            this.token = null
            this.isAuthenticated = false
            localStorage.removeItem('access_token')
        }
    }
})