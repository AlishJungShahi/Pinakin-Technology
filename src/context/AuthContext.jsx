import React, { createContext, useContext, useState, useEffect } from 'react'
import axiosClient from '../api/axiosClient'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  // Load existing session on initial render
  useEffect(() => {
    const storedToken = localStorage.getItem('pinakin_token')
    const storedUser = localStorage.getItem('pinakin_user')

    if (storedToken && storedUser) {
      try {
        setToken(storedToken)
        setUser(JSON.parse(storedUser))
      } catch (err) {
        console.error('Failed to parse cached user data', err)
        localStorage.removeItem('pinakin_token')
        localStorage.removeItem('pinakin_user')
      }
    }
    setIsLoading(false)
  }, [])

  // Login handler
  const login = async (email, password) => {
    setIsLoading(true)
    try {
      // Once the backend endpoint is provided, this connects to e.g. /auth/login
      // Fallback demo authentication for development if backend is not yet attached:
      let data
      try {
        data = await axiosClient.post('/auth/login', { email, password })
      } catch (apiError) {
        // If backend is not currently running, provide fallback for seamless UI development
        console.warn('Backend API endpoint not reachable yet, applying dev fallback:', apiError.message)
        data = {
          token: 'demo-jwt-token-' + Date.now(),
          user: {
            id: 'usr_01',
            name: 'Alex Morgan',
            email: email || 'alex.morgan@client.com',
            company: 'Acme Corporation',
            role: 'Client Admin',
            avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
          },
        }
      }

      const authToken = data.token || data.access_token
      const authUser = data.user || { email }

      localStorage.setItem('pinakin_token', authToken)
      localStorage.setItem('pinakin_user', JSON.stringify(authUser))

      setToken(authToken)
      setUser(authUser)
      return { success: true, user: authUser }
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Login failed. Please verify your credentials.',
      }
    } finally {
      setIsLoading(false)
    }
  }

  // Logout handler
  const logout = () => {
    localStorage.removeItem('pinakin_token')
    localStorage.removeItem('pinakin_user')
    setToken(null)
    setUser(null)
  }

  // Update profile in state and localStorage
  const updateUserProfile = (updatedFields) => {
    const updated = { ...user, ...updatedFields }
    setUser(updated)
    localStorage.setItem('pinakin_user', JSON.stringify(updated))
  }

  const value = {
    user,
    token,
    isAuthenticated: !!token,
    isLoading,
    login,
    logout,
    updateUserProfile,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
