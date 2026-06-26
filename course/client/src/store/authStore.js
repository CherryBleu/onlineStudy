import { create } from 'zustand'
import { authAPI } from '../services/api'

export const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('token'),
  isLoading: false,
  error: null,

  login: async (username, password) => {
    set({ isLoading: true, error: null })
    try {
      const response = await authAPI.login(username, password)
      const { token, user } = response.data
      localStorage.setItem('token', token)
      set({ token, user, error: null })
      return true
    } catch (error) {
      set({ error: error.response?.data?.msg || '登录失败' })
      return false
    } finally {
      set({ isLoading: false })
    }
  },

  logout: () => {
    localStorage.removeItem('token')
    set({ user: null, token: null })
  },

  getMe: async () => {
    try {
      const response = await authAPI.getMe()
      set({ user: response.data })
    } catch (error) {
      console.error('获取用户信息失败:', error)
    }
  },

  isLoggedIn: () => !!localStorage.getItem('token'),
}))
