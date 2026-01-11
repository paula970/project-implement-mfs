// src/stores/userStore.ts
import { defineStore } from 'pinia'

interface User {
  id: string
  name: string
  email: string
}

interface UserState {
  currentUser: User | null
  token: string | null
  isLoading: boolean
}

export const useUserStore = defineStore('user', {
  state: (): UserState => ({
    currentUser: null,
    token: null,
    isLoading: false,
  }),
  getters: {
    isLoggedIn: (state) => !!state.token && !!state.currentUser,
    userName: (state) => state.currentUser?.name ?? 'Guest',
  },
  actions: {
    async login(credentials: { email: string; password: string }) {
      this.isLoading = true
      try {
        // Simular una llamada a la API
        await new Promise((resolve) => setTimeout(resolve, 1500))
        const fakeToken = 'fake-jwt-token'
        const fakeUser: User = { id: '123', name: 'John Doe', email: credentials.email }

        this.token = fakeToken
        this.currentUser = fakeUser
      } catch (error) {
        console.error('Login failed:', error)
        this.logout() // Limpiar en caso de error
      } finally {
        this.isLoading = false
      }
    },
    logout() {
      this.currentUser = null
      this.token = null
    },
  },
})
