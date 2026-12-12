import axios from 'axios'

/**
 * Pre-configured Axios instance for connecting to Slider backend.
 * Uses environment variable VITE_API_URL if configured, otherwise defaults to local FastAPI port 8000.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 120000, // 120s timeout for LLM generation workloads
})

// Request interceptor to log request errors
api.interceptors.request.use(
  (config) => config,
  (error) => {
    console.error('[Slider API Request Error]', error)
    return Promise.reject(error)
  }
)

// Response interceptor to standardize errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('[Slider API Response Error]', error.response || error.message)
    const message =
      error.response?.data?.detail ||
      error.response?.data?.message ||
      error.message ||
      'An unexpected error occurred during presentation generation.'
    return Promise.reject(new Error(message))
  }
)

export default api
