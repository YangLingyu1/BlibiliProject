import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { User } from '@/mock/users'
import { users, currentUser } from '@/mock/users'

export const useUserStore = defineStore('user', () => {
  const user = ref<User>(currentUser)
  const isLoggedIn = ref(false)
  const token = ref('')

  const login = (username: string, password: string): boolean => {
    const foundUser = users.find(u => u.username === username)
    if (foundUser && password === '123456') {
      user.value = foundUser
      isLoggedIn.value = true
      token.value = `token_${Date.now()}`
      localStorage.setItem('token', token.value)
      localStorage.setItem('userId', foundUser.id)
      return true
    }
    return false
  }

  const logout = () => {
    user.value = currentUser
    isLoggedIn.value = false
    token.value = ''
    localStorage.removeItem('token')
    localStorage.removeItem('userId')
  }

  const register = (username: string, password: string): boolean => {
    const exists = users.some(u => u.username === username)
    if (!exists) {
      const newUser: User = {
        id: String(users.length + 1),
        username,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`,
        signature: '',
        followers: 0,
        following: 0,
        likes: 0,
      }
      users.push(newUser)
      user.value = newUser
      isLoggedIn.value = true
      token.value = `token_${Date.now()}`
      localStorage.setItem('token', token.value)
      localStorage.setItem('userId', newUser.id)
      return true
    }
    return false
  }

  const getUserById = (id: string): User | undefined => {
    return users.find(u => u.id === id)
  }

  const initFromStorage = () => {
    const savedToken = localStorage.getItem('token')
    const savedUserId = localStorage.getItem('userId')
    if (savedToken && savedUserId) {
      const foundUser = users.find(u => u.id === savedUserId)
      if (foundUser) {
        user.value = foundUser
        isLoggedIn.value = true
        token.value = savedToken
      }
    }
  }

  return {
    user,
    isLoggedIn,
    token,
    login,
    logout,
    register,
    getUserById,
    initFromStorage,
  }
})
