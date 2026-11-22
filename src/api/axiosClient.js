import axios from 'axios'

// Create Axios client with Base URL from environment or default API URL
const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://api.pinakintech.com/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
})

// Request interceptor: automatically attaches JWT token to Authorization header
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('pinakin_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor: handles common status codes & error formats
axiosClient.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    // Session expiration or unauthorized
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('pinakin_token')
      localStorage.removeItem('pinakin_user')
      if (window.location.pathname !== '/login') {
        window.location.href = '/login?session_expired=true'
      }
    }

    // Standardize error message extraction
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      'An unexpected error occurred. Please try again.'

    return Promise.reject({ ...error, message })
  }
)

export default axiosClient
